import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Library build (npm run build:lib) → dist-lib/index.js + dist-lib/styles.css
// The app build (vite.config.ts → dist/) is separate and unchanged.
export default defineConfig({
    // Tailwind compiles index.css here, so projects using the library don't need Tailwind
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        },
    },
    publicDir: false, // public/ files belong to the demo app
    build: {
        outDir: 'dist-lib',
        emptyOutDir: true,
        lib: {
            entry: 'src/lib-entry.ts',
            formats: ['es'],
            fileName: 'index',
            cssFileName: 'styles',
        },
        rolldownOptions: {
            // Not bundled: installed automatically as dependencies (or peer React) of @qeasysoftwares/qeasy-ui
            external: [/^react($|\/)/, /^react-dom($|\/)/, 'lucide-react', 'react-hot-toast', 'clsx', 'tailwind-merge'],
        },
    },
})
