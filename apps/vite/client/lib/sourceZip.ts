import JSZip from "jszip"
import { assetPath } from "./assetPath"
import viteConfigRaw from "../../vite.config.ts?raw"
import indexHtmlRaw from "../../index.html?raw"
import handoffRaw from "../../COPILOT_HANDOFF.md?raw"

// Every source file the app uses, read as text at build time.
const SOURCES = import.meta.glob(
  [
    "../**/*.{ts,tsx,css}",
    "!../mercury-*",
    "!../components/ScanScreen.tsx",
    "!../components/SightScreen.tsx",
    "!../components/InsightsScreen.tsx",
    "!../components/BadgesScreen.tsx",
    "!../components/TodayScreen.tsx",
    "!../components/FoodDatabaseSheet.tsx",
  ],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>

const PUBLIC_FILES = [
  "icon.svg",
  "mercury-stock/adobe-stock-1680585102-02fc28fdc9df.jpg",
  "mercury-stock/adobe-stock-134796855-ad740112b37e.jpg",
  "mercury-stock/adobe-stock-512842831-64c50522fe06.jpg",
]

const PACKAGE_JSON = {
  name: "carbonsight",
  private: true,
  version: "1.0.0",
  type: "module",
  scripts: { dev: "vite", build: "vite build", preview: "vite preview" },
  dependencies: {
    "@supabase/supabase-js": "^2.120.0",
    "@tensorflow-models/mobilenet": "^2.1.1",
    "@tensorflow/tfjs": "^4.22.0",
    "@zxing/browser": "^0.2.1",
    "@zxing/library": "^0.23.0",
    "framer-motion": "^12.0.0",
    jszip: "^3.10.2",
    "lucide-react": "^0.460.0",
    "next-themes": "^0.4.0",
    react: "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.30.0",
    sonner: "^1.7.0",
    "tw-animate-css": "^1.0.0",
  },
  devDependencies: {
    "@tailwindcss/vite": "^4.1.0",
    "@types/node": "^22.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    tailwindcss: "^4.1.0",
    typescript: "^5.6.0",
    vite: "^6.0.0",
    "vite-plugin-pwa": "^2.0.0",
  },
}

const TSCONFIG = {
  compilerOptions: {
    target: "ES2022",
    lib: ["ES2022", "DOM", "DOM.Iterable"],
    module: "ESNext",
    moduleResolution: "bundler",
    jsx: "react-jsx",
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    isolatedModules: true,
    resolveJsonModule: true,
    types: ["vite/client"],
    baseUrl: ".",
    paths: { "@/*": ["./client/*"] },
  },
  include: ["client"],
}

const README = `# CarbonSight

Know the carbon of anything. Scan barcodes or point the AI lens at any product, track a daily carbon "thali",
log Indian meals, complete challenges and climb the leaderboard. Works offline after the first visit.

## Run it

\`\`\`bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
\`\`\`

Camera scanning needs HTTPS (or localhost).

## Optional: accounts + cloud data (Supabase)

Sign up / sign in is paused in this version. To enable it later, create \`.env\` with
\`VITE_SUPABASE_URL\` and \`VITE_SUPABASE_ANON_KEY\` (public values only) and follow COPILOT_HANDOFF.md.
`

/** Strips builder-only instrumentation so the code reads cleanly. */
function clean(text: string) {
  return text.replace(/\s+data-oid[\w-]*(?:="[^"]*")?/g, "")
}

export async function downloadSourceZip() {
  const zip = new JSZip()
  const root = zip.folder("carbonsight")!

  for (const [path, raw] of Object.entries(SOURCES)) {
    const rel = path.replace(/^\.\.\//, "")
    let text = clean(raw)
    if (rel === "main.tsx") text = text.replace(/^import ['"]\.\/mercury-bridge['"]\s*\n/m, "")
    if (rel === "global.css") text = text.replace(/\/\*[^*]*packages\/ui[\s\S]*?\*\/\s*\n@source[^\n]*\n/, "")
    root.file(`client/${rel}`, text)
  }

  root.file(
    "vite.config.ts",
    viteConfigRaw
      .replace(/^import mercuryViewportPlugin[^\n]*\n/m, "")
      .replace(/\s*mercuryViewportPlugin\(\),/, "")
      .replace(/\s*"\.\.\/\.\.\/packages\/ui\/src\/\*\*\/\*\.\{ts,tsx\}",/, ""),
  )
  root.file("index.html", indexHtmlRaw.replace(/\s*<script[^>]*mercury-bridge[^>]*><\/script>/, ""))
  root.file("package.json", JSON.stringify(PACKAGE_JSON, null, 2) + "\n")
  root.file("tsconfig.json", JSON.stringify(TSCONFIG, null, 2) + "\n")
  root.file("README.md", README)
  root.file("COPILOT_HANDOFF.md", handoffRaw)
  root.file(".gitignore", "node_modules\ndist\n.env\n")

  await Promise.all(
    PUBLIC_FILES.map(async (file) => {
      try {
        const res = await fetch(assetPath(file))
        if (res.ok) root.file(`public/${file}`, await res.blob())
      } catch {
        /* skip a missing asset */
      }
    }),
  )

  const blob = await zip.generateAsync({ type: "blob" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "carbonsight-source.zip"
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
