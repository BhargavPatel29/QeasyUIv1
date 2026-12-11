// Last step of `npm run build:lib` (runs after vite + tsc):
// 1. dist-lib/index.js: prepend `import "./styles.css"` so the CSS compiled by
//    Vite + Tailwind loads automatically — projects using the library need no Tailwind setup.
// 2. dist-lib/types/**/*.d.ts: turn "@/..." imports into relative paths,
//    because other projects don't know the "@" alias.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "dist-lib");
const typesDir = path.join(outDir, "types");

// 1. Make dist-lib/index.js load the Tailwind-compiled styles.css on import
const jsFile = path.join(outDir, "index.js");
const js = fs.readFileSync(jsFile, "utf8");
if (!fs.existsSync(path.join(outDir, "styles.css"))) throw new Error("qeasy-ui: dist-lib/styles.css missing — Vite did not emit CSS");
if (!js.startsWith('import "./styles.css";')) fs.writeFileSync(jsFile, `import "./styles.css";\n${js}`);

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

console.log(`qeasy-ui: styles.css import added, "@/" paths fixed in ${fixed} type files`);
