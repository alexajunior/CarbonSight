import { cpSync, existsSync, readdirSync, rmSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const buildDir = path.join(repoRoot, "apps", "vite", "dist")

if (!existsSync(path.join(buildDir, "index.html"))) {
  throw new Error("Build output is missing. Run the Vite production build first.")
}

for (const entry of ["assets", "mercury-stock", "icon.svg", "index.html", "manifest.webmanifest", "registerSW.js", "sw.js"]) {
  rmSync(path.join(repoRoot, entry), { recursive: true, force: true })
}
for (const entry of readdirSync(repoRoot)) {
  if (/^workbox-[\w-]+\.js$/.test(entry)) rmSync(path.join(repoRoot, entry), { force: true })
}

for (const entry of readdirSync(buildDir)) {
  cpSync(path.join(buildDir, entry), path.join(repoRoot, entry), { recursive: true })
}
