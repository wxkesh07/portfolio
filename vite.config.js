import { defineConfig } from "vite"
import { fileURLToPath } from "node:url"

export default defineConfig({
    build: {
        rollupOptions: {
            input: ["index.html", "privacy/index.html", "404.html"].map(
                (path) => fileURLToPath(new URL(path, import.meta.url))
            ),
        },
    },
})
