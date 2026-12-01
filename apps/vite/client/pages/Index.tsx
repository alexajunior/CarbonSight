import { useEffect, useState } from "react"
import { Flame, ScanBarcode, Sprout, WifiOff } from "lucide-react"
import { Toaster, toast } from "sonner"
import { CarbonProvider, formatKg, useCarbon } from "../lib/carbon"
import { PointsProvider } from "../lib/points"
import { AuthProvider } from "../lib/auth"
import type { ScanResult } from "../lib/scan"
import { TabBar, type Tab } from "../components/TabBar"
import { HomeScreen } from "../components/HomeScreen"
import { ProgressScreen } from "../components/ProgressScreen"
import { ChallengesScreen } from "../components/ChallengesScreen"
import { LeaderboardScreen } from "../components/LeaderboardScreen"
import { CelebrationModal } from "../components/CelebrationModal"
import { LogSheet } from "../components/LogSheet"
import { AddMenu } from "../components/AddMenu"
import { ScannerOverlay } from "../components/ScannerOverlay"
import { ProductSheet } from "../components/ProductSheet"
import { IntroSplash } from "../components/IntroSplash"
import { useCloudSync } from "../components/useCloudSync"
import { useOnline } from "../lib/useOnline"
import { loadModel, modelSavedOffline } from "../lib/detect"

function AppHeader({ onScan }: { onScan: () => void }) {
  const { streak } = useCarbon()
  return (
    <header className="mb-5 flex items-center justify-between" data-oid="60a791e1ec" data-oid-component-root="true">
      <div className="flex items-center gap-2" data-oid="a04b9908a6">
        <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-haldi to-saffron text-background shadow-pop-sm" data-oid="337c597c07">
          <Sprout className="size-5" strokeWidth={2.6} data-oid="839eb34112" />
        </span>
        <span className="font-display text-[22px] font-bold tracking-tight" data-oid="7f92051768">
          Carbon<span className="text-saffron" data-oid="22666155dd">Sight</span>
        </span>
      </div>
      <div className="flex items-center gap-2" data-oid="cd78095d0d">
        <span className="flex items-center gap-1 rounded-full bg-card px-3 py-1.5 text-sm font-bold shadow-pop-sm" data-oid="84f864b26b" data-oid-text-editable="false">
          <Flame className="size-4 text-sun" strokeWidth={2.8} data-oid="4d2e8b4a22" />
          {streak}
        </span>
        <button type="button" onClick={onScan} aria-label="Scan anything" className="flex size-9 items-center justify-center rounded-full bg-foreground text-background" data-oid="e45290791d">
          <ScanBarcode className="size-4" strokeWidth={2.6} data-oid="0eb109007c" />
        </button>
      </div>
    </header>
  )
}

function App() {
  const { addEntry } = useCarbon()
  useCloudSync()
  const online = useOnline()
  const [offlineReady, setOfflineReady] = useState(modelSavedOffline)

  // Quietly download the AI once while online, so scanning works with no internet later.
  useEffect(() => {
    if (!online || offlineReady) return
    const t = setTimeout(() => {
      loadModel()
        .then(() => setOfflineReady(modelSavedOffline()))
        .catch(() => undefined)
    }, 6000)
    return () => clearTimeout(t)
  }, [online, offlineReady])
  const [tab, setTab] = useState<Tab>("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const [scanner, setScanner] = useState<{ open: boolean; typing: boolean }>({ open: false, typing: false })
  const [product, setProduct] = useState<ScanResult | null>(null)

  const changeTab = (t: Tab) => {
    setTab(t)
    setMenuOpen(false)
    window.scrollTo({ top: 0 })
  }

  const openScanner = (typing = false) => {
    setMenuOpen(false)
    setProduct(null)
    setScanner({ open: true, typing })
  }

  const logProduct = (p: ScanResult) => {
    addEntry(p.kind && p.kind !== "Food" && p.kind !== "Drinks" ? "scan-stuff" : "scan", p.kg, p.name)
    toast.success(`${p.name} logged · ${formatKg(p.kg)} kg CO₂e`)
    setProduct(null)
    changeTab("home")
  }

  return (
    <main className="relative min-h-screen bg-background" data-oid="1a0b57daed" data-oid-component-root="true">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" data-oid="915d4a45ad">
        <div className="aurora-blob absolute -left-24 -top-28 size-[380px] rounded-full bg-primary/35" data-oid="19bbab1053" />
        <div className="aurora-blob absolute -right-32 top-40 size-[340px] rounded-full bg-haldi/35 [animation-delay:-5s]" data-oid="6bc15546eb" />
        <div className="aurora-blob absolute -bottom-32 left-10 size-[360px] rounded-full bg-sky/25 [animation-delay:-10s]" data-oid="9ee0ff4dff" />
      </div>
      <div className="app-shell relative mx-auto max-w-[430px] px-5 pb-36 pt-14 lg:max-w-7xl lg:px-10 lg:pb-12 lg:pt-8" data-oid="6c4b76cbfc" data-oid-text-editable="false">
        <AppHeader onScan={() => openScanner()} />
        <TabBar tab={tab} onTab={changeTab} onAdd={() => setMenuOpen((o) => !o)} adding={menuOpen} />
        {!online && (
          <div role="status" className="mb-5 flex items-center gap-3 rounded-2xl bg-foreground px-4 py-3 text-background shadow-pop" data-oid="e74cc407c9">
            <WifiOff className="size-5 shrink-0 text-haldi" strokeWidth={2.4} data-oid="7788008486" />
            <p className="text-sm font-semibold" data-oid="f6138ba9f8" data-oid-text-editable="false" data-oid-text-source="text|expression:6649b67fa022|text">
              You're offline. Logging, your thali, Indian foods{offlineReady ? ", the AI lens" : ""} and products you've scanned before still work.
            </p>
          </div>
        )}
        {tab === "home" && <HomeScreen onScan={() => openScanner()} />}
        {tab === "progress" && <ProgressScreen />}
        {tab === "goals" && <ChallengesScreen />}
        {tab === "ranks" && <LeaderboardScreen />}
      </div>
      <AddMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onScan={() => openScanner()}
        onType={() => openScanner(true)}
        onLog={() => {
          setMenuOpen(false)
          setLogOpen(true)
        }}
        onGoal={() => changeTab("goals")}
      />
      <LogSheet open={logOpen} onClose={() => setLogOpen(false)} />
      <ScannerOverlay
        open={scanner.open}
        startTyping={scanner.typing}
        onClose={() => setScanner({ open: false, typing: false })}
        onResult={(r) => {
          setScanner({ open: false, typing: false })
          setProduct(r)
        }}
      />
      <ProductSheet product={product} onClose={() => setProduct(null)} onLog={logProduct} onScanAgain={() => openScanner()} onPick={setProduct} />
      <CelebrationModal />
    </main>
  )
}

// Sign up / sign in is paused for now: everyone goes straight into the app and data stays on the device.
// To bring it back, render <AuthScreen /> when `useAuth().user` is null (see components/AuthScreen.tsx).
function Gate() {
  const [intro, setIntro] = useState(true)

  return (
    <>
      {!intro && (
        <CarbonProvider>
          <PointsProvider>
            <App />
          </PointsProvider>
        </CarbonProvider>
      )}
      {intro && <IntroSplash onDone={() => setIntro(false)} />}
      <Toaster position="top-center" offset={60} />
    </>
  )
}

export default function Index() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  )
}
