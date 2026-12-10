// Last step of `npm run build:lib` (runs after vite + tsc):
// 1. dist-lib/styles.css  = src/index.css without its first two lines
//    (`@import "tailwindcss"` and `@config`) — the project using the library supplies Tailwind itself.
// 2. dist-lib/types/**/*.d.ts: turn "@/..." imports into relative paths,
//    because other projects don't know the "@" alias.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "dist-lib");
const typesDir = path.join(outDir, "types");

// 1. Theme CSS
const css = fs.readFileSync(path.join(root, "src", "index.css"), "utf8");
const libCss = css
    .split(/\r?\n/)
    .filter((line) => !/^@import\s+["']tailwindcss["'];?\s*$/.test(line.trim()) && !/^@config\s/.test(line.trim()))
    .join("\n");
fs.writeFileSync(path.join(outDir, "styles.css"), `/* qeasy-ui theme — import after "tailwindcss" */\n${libCss}`);

// 2. "@/x" → relative path in .d.ts files
const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(full) : full.endsWith(".d.ts") ? [full] : [];
    });

let fixed = 0;
for (const file of walk(typesDir)) {
    const text = fs.readFileSync(file, "utf8");
    const updated = text.replace(/(["'])@\/([^"']+)\1/g, (_, quote, target) => {
        let rel = path.relative(path.dirname(file), path.join(typesDir, target)).split(path.sep).join("/");
        if (!rel.startsWith(".")) rel = `./${rel}`;
        return `${quote}${rel}${quote}`;
    });
    if (updated !== text) {
        fs.writeFileSync(file, updated);
        fixed++;
    }
}

console.log(`qeasy-ui: styles.css written, "@/" paths fixed in ${fixed} type files`);
