import{c as ve,g as Pe,b as Re}from"./index-BN969X_z.js";const Te=`import { ThemeProvider } from "next-themes"
import { BrowserRouter, Route, Routes } from "./lib/router"
import Index from "./pages/Index"
import NotFound from "./pages/NotFound"

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
`,ze=`import {
  Apple, Beef, Bike, Bus, CakeSlice, Car, Coffee, CookingPot, Croissant, Drumstick, EggFried, Flame, Leaf, Milk, Package, Plane,
  Popcorn, Recycle, Salad, ScanBarcode, Shirt, ShowerHead, Smartphone, Soup, TrainFront, Wheat, Zap, type LucideIcon,
} from "lucide-react"
import { ACTIVITY_MAP } from "../lib/carbon"

const ICONS: Record<string, LucideIcon> = {
  car: Car,
  bus: Bus,
  train: TrainFront,
  bike: Bike,
  flight: Plane,
  beef: Beef,
  chicken: Drumstick,
  veggie: Salad,
  vegan: Leaf,
  electricity: Zap,
  heating: Flame,
  shower: ShowerHead,
  clothing: Shirt,
  gadget: Smartphone,
  secondhand: Recycle,
  parcel: Package,
}

const GROUP_ICONS: Record<string, LucideIcon> = {
  "Staples & grains": Wheat,
  "Dals & curries": Soup,
  Breads: Croissant,
  "Rice dishes": CookingPot,
  Breakfast: EggFried,
  "Street food": Popcorn,
  "Non-veg": Drumstick,
  Dairy: Milk,
  Sweets: CakeSlice,
  "Packaged snacks": Package,
  Drinks: Coffee,
  "Fruits & veg": Apple,
}

export function ActivityIcon({ id, className }: { id: string; className?: string }) {
  const group = ACTIVITY_MAP[id]?.group
  const Icon = ICONS[id] ?? (group ? GROUP_ICONS[group] : undefined) ?? (id.startsWith("p-") || id.startsWith("scan") ? ScanBarcode : Leaf)
  return <Icon className={className} strokeWidth={2.4} />
}
`,Oe=`import { Activity, Keyboard, ScanBarcode, Target } from "lucide-react"

export function AddMenu({
  open,
  onClose,
  onScan,
  onType,
  onLog,
  onGoal,
}: {
  open: boolean
  onClose: () => void
  onScan: () => void
  onType: () => void
  onLog: () => void
  onGoal: () => void
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-30 mx-auto max-w-[430px]" data-oid="5a94d7b9be" data-oid-component-root="true">
      <button type="button" aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-background/70 backdrop-blur-sm animate-fade-in" data-oid="fbfb07fe10" />
      <div className="absolute inset-x-5 bottom-32 grid grid-cols-2 gap-3 animate-fade-in" data-oid="88099d0639">
        <button type="button" onClick={onScan} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="8de600e302">
          <ScanBarcode className="size-7" strokeWidth={2.2} data-oid="e6dbbc20e4" />
          <span className="text-sm font-bold" data-oid="e52e628807">Scan anything</span>
        </button>
        <button type="button" onClick={onLog} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="23c6d9beb4">
          <Activity className="size-7" strokeWidth={2.2} data-oid="01cfd30ac8" />
          <span className="text-sm font-bold" data-oid="6513dbe594">Log activity</span>
        </button>
        <button type="button" onClick={onType} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="88106fbd77">
          <Keyboard className="size-7" strokeWidth={2.2} data-oid="8a02af9352" />
          <span className="text-sm font-bold" data-oid="4dc9edfa62">Type a barcode</span>
        </button>
        <button type="button" onClick={onGoal} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="d489ebab3b">
          <Target className="size-7" strokeWidth={2.2} data-oid="49ddf52007" />
          <span className="text-sm font-bold" data-oid="042edafe4e">New challenge</span>
        </button>
      </div>
    </div>
  )
}
`,De=`import { useState, type FormEvent } from "react"
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sprout, User } from "lucide-react"
import { useAuth } from "../lib/auth"

type Mode = "signup" | "signin"

export function AuthScreen() {
  const { signUp, signIn, continueAsGuest, cloud } = useAuth()
  const [mode, setMode] = useState<Mode>("signup")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    setNotice("")
    if (mode === "signup" && name.trim().length < 2) return setError("Tell us your name (at least 2 letters).")
    if (!/^\\S+@\\S+\\.\\S+$/.test(email.trim())) return setError("That email doesn't look right.")
    if (password.length < 8) return setError("Use at least 8 characters for your password.")
    if (cloud && !navigator.onLine) return setError("You're offline. Connect once to sign in, or continue as a guest for now.")
    setBusy(true)
    const res = mode === "signup" ? await signUp(name, email, password) : await signIn(email, password)
    setBusy(false)
    if (!res.ok) return setError(res.error)
    if (res.needsConfirm) {
      setNotice("Almost there! We've emailed you a confirmation link. Tap it, then sign in.")
      setMode("signin")
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background" data-oid="61b02611a9" data-oid-component-root="true">
      <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-haldi/35 blur-3xl" data-oid="43077cdda0" />
      <div className="pointer-events-none absolute -right-28 top-40 size-80 rounded-full bg-saffron/30 blur-3xl" data-oid="6d71e3f72e" />
      <div className="grain pointer-events-none absolute inset-0 opacity-25" data-oid="8e478eb347" />

      <div className="relative mx-auto flex min-h-screen max-w-[430px] flex-col px-6 pb-10 pt-16" data-oid="eca9a694ab">
        <div className="flex items-center gap-2" data-oid="c7c8bf1cfb">
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-haldi to-saffron text-background shadow-pop" data-oid="54e1cad50b">
            <Sprout className="size-5" strokeWidth={2.6} data-oid="e4024fafed" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight" data-oid="4c3c17846b">
            Carbon<span className="text-saffron" data-oid="aa5a881ceb">Sight</span>
          </span>
        </div>

        <h1 className="mt-10 text-[44px] font-extrabold leading-[0.98] tracking-tight" data-oid="43b897de28">
          Know the carbon of <span className="text-saffron" data-oid="c6b97ab81b">anything.</span>
        </h1>
        <p className="mt-3 text-base font-medium text-muted-foreground" data-oid="f4ec02aef5">Scan food, gadgets and clothes, track your daily thali and climb the leaderboard.</p>

        <div className="mt-8 grid grid-cols-2 rounded-full bg-muted p-1" data-oid="deb9f8059f">
          <button
            type="button"
            onClick={() => setMode("signup")}
            aria-pressed={mode === "signup"}
            className="h-11 rounded-full text-sm font-bold text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-pop-sm" data-oid="ff139ea7bb"
          >
            Sign up
          </button>
          <button
            type="button"
            onClick={() => setMode("signin")}
            aria-pressed={mode === "signin"}
            className="h-11 rounded-full text-sm font-bold text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-pop-sm" data-oid="1b63704503"
          >
            Sign in
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3" data-oid="4d6dbe0e9f" data-oid-text-editable="false" data-oid-text-source="expression:f1d6cff71d48|element:div|element:div|expression:194b0b55012d|expression:e5ee50d7bf8c|element:button">
          {mode === "signup" && (
            <div data-oid="667575d8e4">
              <label htmlFor="auth-name" className="mb-1.5 block text-xs font-bold text-muted-foreground" data-oid="c2bec79c3c">Name</label>
              <div className="flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-pop-sm focus-within:border-saffron" data-oid="c383a473dc">
                <User className="size-5 shrink-0 text-muted-foreground" strokeWidth={2.2} data-oid="0ce5731f6b" />
                <input id="auth-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Priya Sharma" className="h-full w-full bg-transparent text-base font-semibold outline-none placeholder:text-muted-foreground/60" data-oid="65791dbe63" />
              </div>
            </div>
          )}
          <div data-oid="304c78a122">
            <label htmlFor="auth-email" className="mb-1.5 block text-xs font-bold text-muted-foreground" data-oid="62e49af8e7">Email</label>
            <div className="flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-pop-sm focus-within:border-saffron" data-oid="a75cfb3650">
              <Mail className="size-5 shrink-0 text-muted-foreground" strokeWidth={2.2} data-oid="147b8de2c1" />
              <input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" className="h-full w-full bg-transparent text-base font-semibold outline-none placeholder:text-muted-foreground/60" data-oid="17167ae85c" />
            </div>
          </div>
          <div data-oid="577379b72b">
            <label htmlFor="auth-password" className="mb-1.5 block text-xs font-bold text-muted-foreground" data-oid="5c7b142e1d">Password</label>
            <div className="flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-pop-sm focus-within:border-saffron" data-oid="83402b2c2f">
              <Lock className="size-5 shrink-0 text-muted-foreground" strokeWidth={2.2} data-oid="70509ae317" />
              <input
                id="auth-password"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                placeholder="At least 8 characters"
                className="h-full w-full bg-transparent text-base font-semibold outline-none placeholder:text-muted-foreground/60" data-oid="7d8a1a5f77"
              />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="text-muted-foreground" data-oid="8d09d6ffe0">
                {show ? <EyeOff className="size-5" strokeWidth={2.2} data-oid="ea5f039473" /> : <Eye className="size-5" strokeWidth={2.2} data-oid="283cdef648" />}
              </button>
            </div>
          </div>

          {error && <p role="alert" className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-semibold text-coral" data-oid="f507357212">{error}</p>}
          {notice && <p className="rounded-2xl bg-mint px-4 py-3 text-sm font-semibold text-saffron" data-oid="ea52b9fc50">{notice}</p>}

          <button
            type="submit"
            disabled={busy}
            className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-foreground text-base font-bold text-background shadow-pop-lg transition-transform active:scale-[0.98] disabled:opacity-60" data-oid="0932bf6927" data-oid-text-editable="false" data-oid-text-source="expression:adacf086320b|expression:c5bf15e63591|expression:b7e73426870d"
          >
            {busy ? <Loader2 className="size-5 animate-spin" data-oid="c6438f5ad4" /> : null}
            {mode === "signup" ? "Create my account" : "Sign in"}
            {!busy && <ArrowRight className="size-5" strokeWidth={2.6} data-oid="419b684af6" />}
          </button>
        </form>

        <button type="button" onClick={continueAsGuest} className="mx-auto mt-5 text-sm font-bold text-muted-foreground underline underline-offset-4" data-oid="b322f65428">
          Continue as guest
        </button>

        <p className="mt-auto pt-8 text-center text-xs font-medium text-muted-foreground" data-oid="9f4ca76ecd">
          {cloud ? "Your logs and points are saved securely to your account." : "Demo mode: accounts are saved on this device until the cloud database is connected."}
        </p>
      </div>
    </main>
  )
}
`,Be=`import { PartyPopper } from "lucide-react"
import { usePoints } from "../lib/points"

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 41) % 100,
  delay: (i % 8) * 0.12,
  color: ["bg-primary", "bg-sun", "bg-coral", "bg-sky", "bg-grape"][i % 5],
  rotate: (i * 37) % 360,
}))

export function CelebrationModal() {
  const { celebration, dismiss } = usePoints()
  if (!celebration) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6" data-oid="8c62c13403" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={dismiss} className="absolute inset-0 bg-foreground/60 animate-fade-in" data-oid="a88fe09927" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" data-oid="c5609ce344">
        {CONFETTI.map((c, index) => (
          <span
            key={index}
            className={\`absolute -top-4 h-3 w-2 rounded-sm animate-[confetti_1.8s_ease-in_forwards] \${c.color}\`}
            style={{ left: \`\${c.left}%\`, animationDelay: \`\${c.delay}s\`, rotate: \`\${c.rotate}deg\` }} data-oid="337a118c37" data-oid-shared="true" data-oid-style-dynamic="left,animationDelay,rotate" data-oid-classname-dynamic="true"
          />
        ))}
      </div>
      <div role="dialog" aria-modal="true" aria-label="Challenge complete" className="relative w-full max-w-[360px] animate-fade-in rounded-[32px] border border-border bg-card p-6 text-center shadow-pop-lg" data-oid="a11b347394">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-border bg-mint shadow-pop-sm" data-oid="95d1ab374e">
          <PartyPopper className="size-8" strokeWidth={2.4} data-oid="a17019b7eb" />
        </div>
        <h2 className="mt-4 font-display text-4xl font-extrabold" data-oid="4e6ea041c3">Good job!</h2>
        <p className="mt-1 text-sm font-semibold" data-oid="f830d0e10b">{celebration.title}</p>
        <p className="mt-3 font-display text-5xl font-extrabold text-foreground" data-oid="00b3923644" data-oid-text-editable="false" data-oid-text-source="text|expression:83d40a0ddf0b|text">+{celebration.points} points</p>
        <button type="button" onClick={dismiss} className="mt-6 h-12 w-full rounded-full border border-border bg-foreground text-sm font-extrabold text-background" data-oid="7357a7d2ab">
          Keep going
        </button>
      </div>
    </div>
  )
}
`,Fe=`import { useState, type FormEvent } from "react"
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from "lucide-react"
import { customPoints, usePoints } from "../lib/points"

export function ChallengesScreen() {
  const { challenges, complete, addCustom, remove, move } = usePoints()
  const [draft, setDraft] = useState("")
  const builtIns = challenges.filter((c) => c.builtIn)
  const custom = challenges.filter((c) => !c.builtIn)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    addCustom(draft)
    setDraft("")
  }

  return (
    <div className="space-y-6" data-oid="dd3f6b4f2c" data-oid-component-root="true">
      <div data-oid="07bad297fd">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="ad1c4f12df">Small goals, real points.</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="c4b7216c1a">Finish a challenge to earn points and climb the leaderboard.</p>
      </div>

      <section className="space-y-3" data-oid="aa0863d6c9">
        <h2 className="font-display text-xl font-extrabold" data-oid="15939734d4">Featured challenges</h2>
        <div className="flex items-center gap-3 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-4 shadow-pop-sm" data-oid="5130367fe1">
          <div className="min-w-0 flex-1" data-oid="6ac9e0d511">
            <h3 className="font-bold" data-oid="94163096a0">{builtIns[0].title}</h3>
            <p className="text-sm font-extrabold text-muted-foreground" data-oid="4ed90139ad" data-oid-text-editable="false" data-oid-text-source="text|expression:494edbb19c5e|text">+{builtIns[0].points} points</p>
          </div>
          <button type="button" onClick={() => complete(builtIns[0].id)} className="h-11 rounded-full border border-border bg-foreground px-4 text-sm font-extrabold text-background" data-oid="4460615160">
            Complete
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-4 shadow-pop-sm" data-oid="5fafebf92f">
          <div className="min-w-0 flex-1" data-oid="5d42b88003">
            <h3 className="font-bold" data-oid="fae9ec0f14">{builtIns[1].title}</h3>
            <p className="text-sm font-extrabold text-muted-foreground" data-oid="eefd979f0e" data-oid-text-editable="false" data-oid-text-source="text|expression:ebad3ce61143|text">+{builtIns[1].points} points</p>
          </div>
          <button type="button" onClick={() => complete(builtIns[1].id)} className="h-11 rounded-full border border-border bg-foreground px-4 text-sm font-extrabold text-background" data-oid="149a5a1178">
            Complete
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-4 shadow-pop-sm" data-oid="7e16da9a98">
          <div className="min-w-0 flex-1" data-oid="e26a6c19a6">
            <h3 className="font-bold" data-oid="1bf4aa6ca3">{builtIns[2].title}</h3>
            <p className="text-sm font-extrabold text-muted-foreground" data-oid="1037c52530" data-oid-text-editable="false" data-oid-text-source="text|expression:0909620135cd|text">+{builtIns[2].points} points</p>
          </div>
          <button type="button" onClick={() => complete(builtIns[2].id)} className="h-11 rounded-full border border-border bg-foreground px-4 text-sm font-extrabold text-background" data-oid="7e0e2e0317">
            Complete
          </button>
        </div>
      </section>

      <section className="space-y-3" data-oid="7d4a142fec">
        <h2 className="font-display text-xl font-extrabold" data-oid="3274d211c6">Your own goals</h2>
        <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-4 shadow-pop" data-oid="0194748e9c">
          <label htmlFor="goal" className="text-xs font-extrabold uppercase tracking-wider" data-oid="2ff7bcc92c">New goal</label>
          <div className="mt-2 flex gap-2" data-oid="4bf1d08775">
            <input
              id="goal"
              value={draft}
              maxLength={100}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="e.g. Walk to class every day this week"
              className="h-12 min-w-0 flex-1 rounded-full border border-border bg-card px-4 text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="8c59523504"
            />
            <button type="submit" aria-label="Add goal" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-foreground text-background" data-oid="1440a3759f">
              <Plus className="size-5" strokeWidth={3} data-oid="78db4703dd" />
            </button>
          </div>
          <p className="mt-2 text-xs font-bold" data-oid="2d23b27f11">
            {draft.trim() ? \`Worth about \${customPoints(draft.trim())} points · \${draft.length}/100\` : "Bigger, greener goals earn more, up to 100 points."}
          </p>
        </form>

        <ul className="space-y-2" data-oid="a0c327e408" data-oid-text-editable="false" data-oid-text-source="expression:52081636120d|expression:177671255392">
          {custom.map((c, index) => (
            <li
              key={c.id}
              data-done={c.done}
              className="flex items-center gap-2 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-3 data-[done=true]:border-l-primary data-[done=true]:bg-muted" data-oid="cbee5dd1b2" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:aa97a3ce6cea"
            >
              <div className="flex flex-col" data-oid="13083b5385" data-oid-shared="true">
                <button type="button" aria-label="Move up" disabled={index === 0} onClick={() => move(c.id, -1)} className="p-1 disabled:opacity-25" data-oid="f6642bbd66" data-oid-shared="true">
                  <ArrowUp className="size-4" strokeWidth={3} data-oid="3ca11d180f" data-oid-shared="true" />
                </button>
                <button type="button" aria-label="Move down" disabled={index === custom.length - 1} onClick={() => move(c.id, 1)} className="p-1 disabled:opacity-25" data-oid="f3a5a74f7b" data-oid-shared="true">
                  <ArrowDown className="size-4" strokeWidth={3} data-oid="44877953fd" data-oid-shared="true" />
                </button>
              </div>
              <div className="min-w-0 flex-1" data-oid="70b82b53cf" data-oid-shared="true">
                <h3 data-done={c.done} className="font-bold data-[done=true]:line-through" data-oid="e456b0995f" data-oid-shared="true">{c.title}</h3>
                <p className="text-sm font-extrabold text-muted-foreground" data-oid="48a3359765" data-oid-shared="true">{c.done ? \`Earned \${c.points} points\` : \`+\${c.points} points\`}</p>
              </div>
              {c.done ? (
                <button type="button" aria-label={\`Delete \${c.title}\`} onClick={() => remove(c.id)} className="flex size-11 items-center justify-center rounded-full border border-border bg-card" data-oid="d6b4a940ac" data-oid-shared="true">
                  <Trash2 className="size-4" strokeWidth={2.6} data-oid="211524670f" data-oid-shared="true" />
                </button>
              ) : (
                <button type="button" aria-label={\`Complete \${c.title}\`} onClick={() => complete(c.id)} className="flex size-11 items-center justify-center rounded-full border border-border bg-primary" data-oid="48f18aaa2f" data-oid-shared="true">
                  <Check className="size-5" strokeWidth={3} data-oid="6b97cf656a" data-oid-shared="true" />
                </button>
              )}
            </li>
          ))}
          {custom.length === 0 && <li className="rounded-3xl border-2 border-dashed border-foreground p-4 text-center text-sm font-bold" data-oid="e03bb1e3b1">No goals yet. Add one above.</li>}
        </ul>
      </section>
    </div>
  )
}
`,Le=`import { useState } from "react"
import { Download, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function DownloadSourceButton() {
  const [busy, setBusy] = useState(false)

  const download = async () => {
    setBusy(true)
    try {
      const { downloadSourceZip } = await import("../lib/sourceZip")
      await downloadSourceZip()
      toast.success("carbonsight-source.zip downloaded")
    } catch {
      toast.error("Couldn't build the download. Try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="rounded-3xl border border-dashed border-border bg-card p-5" data-oid="41828a7503" data-oid-component-root="true">
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-oid="5c5d3b7f87">For developers</p>
      <h2 className="mt-1 text-lg font-extrabold" data-oid="1170f6c620">Get the source code</h2>
      <p className="mt-1 text-sm text-muted-foreground" data-oid="94edb94cd4">A ready-to-run Vite + React project (.zip) with a README and the Copilot handoff guide.</p>
      <button
        type="button"
        onClick={download}
        disabled={busy}
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground text-sm font-bold text-background disabled:opacity-60" data-oid="5faa300594" data-oid-text-editable="false" data-oid-text-source="expression:0b02e64c2dac|expression:17b5944fa001"
      >
        {busy ? <Loader2 className="size-4 animate-spin" data-oid="ff2ed73c82" /> : <Download className="size-4" strokeWidth={2.6} data-oid="d3bc6dc4c5" />}
        {busy ? "Packing files…" : "Download source (.zip)"}
      </button>
    </section>
  )
}
`,je=`import { useEffect, useState } from "react"
import { ChevronRight, Plus, ScanBarcode, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { ACTIVITY_MAP, categoryTotals, formatKg, lastNDays, todayKey, totalForDay, useCarbon } from "../lib/carbon"
import { ActivityIcon } from "./ActivityIcon"

const DAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"]
const RINGS = [
  { r: 76, key: "food" },
  { r: 60, key: "travel" },
  { r: 44, key: "energy" },
  { r: 28, key: "stuff" },
] as const
const circ = (r: number) => 2 * Math.PI * r

const MEALS: { until: number; title: string; ids: string[] }[] = [
  { until: 11, title: "Breakfast picks", ids: ["in-idli-with-chutney", "in-poha-cooked", "in-masala-chai-with-milk", "in-upma", "in-aloo-paratha"] },
  { until: 16, title: "Lunch picks", ids: ["in-dal-tadka", "in-roti-chapati", "in-jeera-rice", "in-mixed-veg-curry", "in-curd-rice"] },
  { until: 19, title: "Chai-time picks", ids: ["in-masala-chai-with-milk", "in-samosa", "in-bhel-puri", "in-filter-coffee", "in-pakora-bhaji"] },
  { until: 24, title: "Dinner picks", ids: ["in-khichdi", "in-roti-chapati", "in-palak-paneer", "in-dal-tadka", "in-aloo-gobi"] },
]

function greeting(h: number) {
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  return "Good evening"
}

function timeLabel(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

export function HomeScreen({ onScan }: { onScan: () => void }) {
  const { entries, budget, addEntry, removeEntry } = useCarbon()
  const today = todayKey()
  const [day, setDay] = useState(today)
  const [ready, setReady] = useState(false)
  const week = lastNDays(7)
  const items = entries.filter((e) => e.date === day).sort((a, b) => b.createdAt - a.createdAt)
  const total = items.reduce((s, e) => s + e.kg, 0)
  const over = total > budget
  const pct = Math.min(total / budget, 1)
  const cats = categoryTotals(items)
  const hour = new Date().getHours()
  const meal = MEALS.find((m) => hour < m.until) ?? MEALS[3]
  const picks = meal.ids.map((id) => ACTIVITY_MAP[id]).filter(Boolean)
  // Each ring fills against a quarter of the daily budget.
  const ringOffset = (r: number, kg: number) => (ready ? circ(r) * (1 - Math.min(kg / (budget / 4), 1)) : circ(r))

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="space-y-5" data-oid="b16bc23337" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:section|element:button|expression:7b7a1fe9c65c|element:section">
      <div data-oid="d8ab83ebd3">
        <p className="text-sm font-semibold text-muted-foreground" data-oid="611f7071e0">{greeting(hour)}</p>
        <h1 className="font-display text-[30px] font-bold leading-tight tracking-tight" data-oid="37ef72cd6d">Your footprint today</h1>
      </div>

      <div className="flex justify-between rounded-[22px] bg-card p-1.5 shadow-pop-sm" data-oid="2171e3dbd5">
        {week.map((d, index) => {
          const dayTotal = totalForDay(entries, d)
          const date = new Date(\`\${d}T12:00:00\`)
          return (
            <button
              key={d}
              type="button"
              data-index={index}
              onClick={() => setDay(d)}
              aria-selected={day === d}
              className="flex w-11 flex-col items-center gap-1 rounded-2xl py-2 text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="60ffd11e88" data-oid-shared="true"
            >
              <span className="text-[11px] font-semibold" data-oid="c5e9219082" data-oid-shared="true">{DAY_LETTERS[date.getDay()]}</span>
              <span className="font-display text-base font-semibold" data-oid="a9dae6057c" data-oid-shared="true">{date.getDate()}</span>
              <span
                data-has={dayTotal > 0}
                data-over={dayTotal > budget}
                className="size-1 rounded-full bg-transparent data-[has=true]:bg-primary data-[over=true]:bg-coral" data-oid="32d0193bbc" data-oid-shared="true"
              />
            </button>
          )
        })}
      </div>

      <section className="rounded-[32px] bg-card p-5 shadow-pop-lg" data-oid="ff69f5ade0">
        <div className="flex items-center gap-4" data-oid="b4b898a12c">
          <div className="min-w-0 flex-1" data-oid="1f086b2525">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground" data-oid="3bfb2b049b">Emitted</p>
            <p className="mt-1 font-display text-[56px] font-bold leading-none tracking-tighter" data-oid="424e6e8b87" data-oid-text-editable="false" data-oid-text-source="expression:798eed2b59bc|element:span">
              {formatKg(total)}
              <span className="ml-1 text-lg font-semibold tracking-normal text-muted-foreground" data-oid="7655bd419c">kg</span>
            </p>
            <p className="mt-2 text-sm font-semibold text-muted-foreground" data-oid="0b5fc99291" data-oid-text-editable="false" data-oid-text-source="text|expression:81e4a5523e4e|text">of {budget} kg CO₂e daily budget</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" data-oid="35517988a4">
              <div
                data-over={over}
                className="h-full rounded-full bg-gradient-to-r from-haldi to-primary transition-[width] duration-1000 ease-out data-[over=true]:from-sun data-[over=true]:to-coral"
                style={{ width: ready ? \`\${pct * 100}%\` : "0%" }} data-oid="13bb0e567e" data-oid-style-dynamic="width"
              />
            </div>
            <p
              data-over={over}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-primary data-[over=true]:bg-coral/12 data-[over=true]:text-coral" data-oid="e88ed32ace" data-oid-text-editable="false" data-oid-text-source="element:span|expression:fa1aeece4b12"
            >
              <span data-over={over} className="size-1.5 rounded-full bg-primary data-[over=true]:bg-coral" data-oid="cc3adab578" />
              {over ? \`\${formatKg(total - budget)} kg over\` : \`\${formatKg(budget - total)} kg left\`}
            </p>
          </div>

          <svg viewBox="0 0 176 176" className="size-[156px] shrink-0 -rotate-90" data-oid="3797e05995" data-oid-text-editable="false" data-oid-text-source="expression:71f6267b3e54|element:circle|element:circle|element:circle|element:circle">
            {RINGS.map((ring, index) => (
              <circle key={\`t-\${ring.key}\`} data-index={index} cx="88" cy="88" r={ring.r} fill="none" strokeWidth="12" className="stroke-muted" />
            ))}
            <circle cx="88" cy="88" r={76} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-[1200ms] ease-out" strokeDasharray={circ(76)} strokeDashoffset={ringOffset(76, cats.food)} />
            <circle cx="88" cy="88" r={60} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-sky transition-[stroke-dashoffset] duration-[1200ms] ease-out" strokeDasharray={circ(60)} strokeDashoffset={ringOffset(60, cats.travel)} />
            <circle cx="88" cy="88" r={44} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-sun transition-[stroke-dashoffset] duration-[1200ms] ease-out" strokeDasharray={circ(44)} strokeDashoffset={ringOffset(44, cats.energy)} />
            <circle cx="88" cy="88" r={28} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-grape transition-[stroke-dashoffset] duration-[1200ms] ease-out" strokeDasharray={circ(28)} strokeDashoffset={ringOffset(28, cats.stuff)} />
          </svg>
        </div>

        <ul className="mt-5 grid grid-cols-4 gap-2" data-oid="dd3a0fb784">
          <li className="rounded-2xl bg-mint/70 px-2 py-2.5 text-center" data-oid="88f3608e1e">
            <p className="font-display text-base font-bold" data-oid="66facec775">{formatKg(cats.food)}</p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground" data-oid="c9216beaf5">
              <span className="size-1.5 rounded-full bg-primary" data-oid="e11afddaed" />
              Food
            </p>
          </li>
          <li className="rounded-2xl bg-sky/10 px-2 py-2.5 text-center" data-oid="8a074d871c">
            <p className="font-display text-base font-bold" data-oid="4bde4ce0b7">{formatKg(cats.travel)}</p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground" data-oid="21c0b053ed">
              <span className="size-1.5 rounded-full bg-sky" data-oid="e1f5ad9fd0" />
              Travel
            </p>
          </li>
          <li className="rounded-2xl bg-sun/12 px-2 py-2.5 text-center" data-oid="3d9a2f19ea">
            <p className="font-display text-base font-bold" data-oid="475b36d273">{formatKg(cats.energy)}</p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground" data-oid="be93f6c64f">
              <span className="size-1.5 rounded-full bg-sun" data-oid="4797905557" />
              Energy
            </p>
          </li>
          <li className="rounded-2xl bg-grape/10 px-2 py-2.5 text-center" data-oid="e3a8f1816d">
            <p className="font-display text-base font-bold" data-oid="185744a723">{formatKg(cats.stuff)}</p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground" data-oid="302af27eab">
              <span className="size-1.5 rounded-full bg-grape" data-oid="2273eec318" />
              Stuff
            </p>
          </li>
        </ul>
      </section>

      <button
        type="button"
        onClick={onScan}
        className="group relative block w-full overflow-hidden rounded-[32px] bg-foreground p-5 text-left text-background shadow-pop-lg transition-transform active:scale-[0.98]" data-oid="5712d3cb6b"
      >
        <span className="aurora-blob pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/50" data-oid="f832a05d04" />
        <span className="aurora-blob pointer-events-none absolute -bottom-20 left-10 size-44 rounded-full bg-haldi/30 [animation-delay:-6s]" data-oid="338a893060" />
        <span className="relative flex items-start justify-between" data-oid="32d5ada717">
          <span className="flex items-center gap-1.5 rounded-full bg-background/10 px-2.5 py-1 text-[11px] font-bold" data-oid="5af893fb74">
            <span className="size-1.5 animate-pulse rounded-full bg-haldi" data-oid="3a68924e57" />
            AI Lens · on-device
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-background text-foreground transition-transform group-active:translate-x-0.5" data-oid="1c49c70565">
            <ChevronRight className="size-5" strokeWidth={2.6} data-oid="a5da792141" />
          </span>
        </span>
        <span className="relative mt-5 flex items-end justify-between gap-4" data-oid="4a00094769">
          <span className="min-w-0" data-oid="33f1e4240e">
            <span className="block font-display text-[26px] font-bold leading-[1.1] tracking-tight" data-oid="1b08f2b2df">Scan anything.</span>
            <span className="block font-display text-[26px] font-bold leading-[1.1] tracking-tight text-background/55" data-oid="1093fdb2af">See its carbon.</span>
            <span className="mt-2 block text-xs font-medium text-background/70" data-oid="c6f1800a7c">Barcodes, food, gadgets and clothes · works offline</span>
          </span>
          <span className="relative flex size-20 shrink-0 items-center justify-center" data-oid="d4a5993046">
            <span className="pointer-events-none absolute left-0 top-0 size-5 rounded-tl-xl border-l-2 border-t-2 border-haldi" data-oid="611dcb1432" />
            <span className="pointer-events-none absolute right-0 top-0 size-5 rounded-tr-xl border-r-2 border-t-2 border-haldi" data-oid="7bc53c8a80" />
            <span className="pointer-events-none absolute bottom-0 left-0 size-5 rounded-bl-xl border-b-2 border-l-2 border-haldi" data-oid="0b59cc8c53" />
            <span className="pointer-events-none absolute bottom-0 right-0 size-5 rounded-br-xl border-b-2 border-r-2 border-haldi" data-oid="467c9a5c81" />
            <span className="pointer-events-none absolute inset-x-2 top-1/2 h-0.5 rounded-full bg-haldi shadow-[0_0_12px_2px_var(--haldi)] animate-[scanline_2.2s_ease-in-out_infinite]" data-oid="3f548a6fbb" />
            <ScanBarcode className="size-8 text-background/90" strokeWidth={1.8} data-oid="2f3dab4605" />
          </span>
        </span>
      </button>

      {day === today && (
        <section data-oid="2059644d31">
          <div className="mb-3 flex items-end justify-between px-1" data-oid="b65e582bc3">
            <h2 className="font-display text-lg font-bold" data-oid="68edec711b">{meal.title}</h2>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="dbe4f7b00b">1 tap · 1 serving</p>
          </div>
          <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2" data-oid="7c211c49c3">
            {picks.map((a, index) => (
              <button
                key={a.id}
                type="button"
                data-index={index}
                onClick={() => {
                  addEntry(a.id, 1)
                  toast.success(\`\${a.label} added · \${formatKg(a.factor)} kg CO₂e\`)
                }}
                className="flex w-[140px] shrink-0 flex-col rounded-[24px] bg-card p-4 text-left shadow-pop transition-transform active:scale-95" data-oid="30caa01043" data-oid-shared="true"
              >
                <span className="flex items-center justify-between" data-oid="435436811c" data-oid-shared="true">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-mint text-primary" data-oid="af9b550684" data-oid-shared="true">
                    <ActivityIcon id={a.id} className="size-5" />
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-foreground text-background" data-oid="660c048f4a" data-oid-shared="true">
                    <Plus className="size-4" strokeWidth={2.8} data-oid="bb9555bd56" data-oid-shared="true" />
                  </span>
                </span>
                <span className="mt-3 line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-tight" data-oid="bc9297772f" data-oid-shared="true">{a.label}</span>
                <span className="mt-1 font-display text-sm font-bold text-primary" data-oid="9d8047c8d6" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:f9994a08f423|text">{formatKg(a.factor)} kg</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section data-oid="d1b8049d2b" data-oid-text-editable="false" data-oid-text-source="element:div|expression:31a989e2b5f4">
        <div className="mb-3 flex items-end justify-between px-1" data-oid="1e6160b520">
          <h2 className="font-display text-lg font-bold" data-oid="12e2e7b4f2">Activity</h2>
          <p className="text-xs font-semibold text-muted-foreground" data-oid="e70e960026" data-oid-text-editable="false" data-oid-text-source="expression:06f47f004d5f|text">{items.length} logged</p>
        </div>
        {items.length === 0 ? (
          <button type="button" onClick={onScan} className="flex w-full items-center gap-4 rounded-[28px] bg-card p-5 text-left shadow-pop" data-oid="e1d2e0d56b">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary" data-oid="e8d7a19ac1">
              <ScanBarcode className="size-6" strokeWidth={2.2} data-oid="d30a8e754d" />
            </span>
            <span data-oid="aa2257af84">
              <span className="block font-bold" data-oid="b16d404db9">Nothing logged yet</span>
              <span className="mt-0.5 block text-sm text-muted-foreground" data-oid="9af71233fa">Scan a product, tap a dish above, or press + to add a ride or a meal.</span>
            </span>
          </button>
        ) : (
          <ul className="overflow-hidden rounded-[28px] bg-card shadow-pop" data-oid="743687fdca">
            {items.map((e, index) => {
              const a = ACTIVITY_MAP[e.activityId]
              if (!a) return null
              return (
                <li key={e.id} data-index={index} className="flex items-center gap-3 border-b border-border/60 px-4 py-3 last:border-b-0" data-oid="5556e2e09f" data-oid-shared="true">
                  <span
                    data-cat={a.categoryId}
                    className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-muted data-[cat=food]:bg-mint data-[cat=food]:text-primary data-[cat=travel]:bg-sky/12 data-[cat=travel]:text-sky data-[cat=energy]:bg-sun/15 data-[cat=energy]:text-sun data-[cat=stuff]:bg-grape/12 data-[cat=stuff]:text-grape" data-oid="9adcc25bf2" data-oid-shared="true"
                  >
                    <ActivityIcon id={a.id} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1" data-oid="66611d021c" data-oid-shared="true">
                    <span className="block truncate text-sm font-bold" data-oid="73be544980" data-oid-shared="true">{e.label ?? a.label}</span>
                    <span className="block text-xs font-medium text-muted-foreground" data-oid="9eeceb83b9" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:b714b531ced7|text|expression:08a11782f718">
                      {timeLabel(e.createdAt)} · {e.activityId.startsWith("scan") ? "Scanned" : \`\${e.amount} \${a.unit}\${a.unit === "serving" && e.amount > 1 ? "s" : ""}\`}
                    </span>
                  </span>
                  <span className="font-display text-sm font-bold" data-oid="aef34931d1" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:801061d43962|text">{formatKg(e.kg)} kg</span>
                  <button
                    type="button"
                    onClick={() => removeEntry(e.id)}
                    aria-label={\`Remove \${e.label ?? a.label}\`}
                    className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted" data-oid="56b5552052" data-oid-shared="true"
                  >
                    <Trash2 className="size-4" data-oid="f2bea9b774" data-oid-shared="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
`,Ue=`import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Sprout } from "lucide-react"
import { assetPath } from "../lib/assetPath"

// 3 scenes × 2.5s + 2s logo + 0.5s fade-out = exactly 10 seconds.
const SCENE_MS = 2500
const LOGO_MS = 2000
const FADE_MS = 500

const kenBurns = {
  initial: { opacity: 0, scale: 1.18 },
  animate: { opacity: 1, scale: 1.02, transition: { opacity: { duration: 0.7 }, scale: { duration: 3.4, ease: [0.16, 1, 0.3, 1] as const } } },
  exit: { opacity: 0, transition: { duration: 0.6 } },
}

const caption = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.35 } },
}

export function IntroSplash({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setStarted(true))
    return () => cancelAnimationFrame(t)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      if (step < 3) setStep(step + 1)
      else setLeaving(true)
    }, step < 3 ? SCENE_MS : LOGO_MS)
    return () => clearTimeout(t)
  }, [step])

  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(onDone, FADE_MS)
    return () => clearTimeout(t)
  }, [leaving, onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] mx-auto max-w-[430px] overflow-hidden bg-foreground"
      animate={leaving ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
      transition={{ duration: FADE_MS / 1000, ease: [0.16, 1, 0.3, 1] as const }} data-oid="30e2a146f9" data-oid-component-root="true" data-oid-text-editable="false"
    >
      <AnimatePresence>
        {step === 0 && (
          <motion.div key="s0" className="absolute inset-0" data-oid="1b68dea981" {...kenBurns} data-oid-component="1b68dea981" data-oid-attr-dynamic="placeholder">
            <img src={assetPath("mercury-stock/adobe-stock-1680585102-02fc28fdc9df.jpg")} alt="A pot simmering on the stove" className="h-full w-full object-cover" data-oid="64a96fd3b2" />
          </motion.div>
        )}
        {step === 1 && (
          <motion.div key="s1" className="absolute inset-0" data-oid="f5560621ac" {...kenBurns} data-oid-component="f5560621ac" data-oid-attr-dynamic="placeholder">
            <img src={assetPath("mercury-stock/adobe-stock-134796855-ad740112b37e.jpg")} alt="A mother serving food to her family" className="h-full w-full object-cover" data-oid="6e9480604b" />
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="s2" className="absolute inset-0" data-oid="c275128f8a" {...kenBurns} data-oid-component="c275128f8a" data-oid-attr-dynamic="placeholder">
            <img src={assetPath("mercury-stock/adobe-stock-512842831-64c50522fe06.jpg")} alt="Children enjoying a home-cooked meal" className="h-full w-full object-cover" data-oid="fa461f010f" />
          </motion.div>
        )}
      </AnimatePresence>

      {step === 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[38%] flex justify-center gap-6" data-oid="eac615e665">
          <span className="steam-wisp h-24 w-10 rounded-full bg-background/70" data-oid="1246870bce" />
          <span className="steam-wisp h-28 w-12 rounded-full bg-background/60 [animation-delay:0.9s]" data-oid="63521c1cf0" />
          <span className="steam-wisp h-24 w-9 rounded-full bg-background/70 [animation-delay:1.7s]" data-oid="2afc9ac857" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/50 via-transparent to-foreground/90" data-oid="65351c0e18" />
      <div className="grain pointer-events-none absolute inset-0 opacity-40" data-oid="ea3149960d" />

      <div className="absolute inset-x-5 top-14 z-10 flex gap-1.5" data-oid="50fa0f5422">
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-background/30" data-oid="3d5a23b0bf">
          <span data-on={started && step >= 0} className="block h-full w-0 rounded-full bg-background transition-[width] duration-[2500ms] ease-linear data-[on=true]:w-full" data-oid="21ad402ba5" />
        </span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-background/30" data-oid="4103322f18">
          <span data-on={step >= 1} className="block h-full w-0 rounded-full bg-background transition-[width] duration-[2500ms] ease-linear data-[on=true]:w-full" data-oid="14d5376546" />
        </span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-background/30" data-oid="5c993c4536">
          <span data-on={step >= 2} className="block h-full w-0 rounded-full bg-background transition-[width] duration-[2500ms] ease-linear data-[on=true]:w-full" data-oid="05bfb7caf3" />
        </span>
      </div>

      <button
        type="button"
        onClick={() => setLeaving(true)}
        className="absolute right-5 top-[72px] z-20 rounded-full bg-background/20 px-4 py-1.5 text-xs font-bold text-background backdrop-blur" data-oid="cd4eb4cf42"
      >
        Skip
      </button>

      <div className="absolute inset-x-6 bottom-20 z-10 text-background" data-oid="611d405b2b">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="c0" data-oid="bdf00909d3" {...caption} data-oid-component="bdf00909d3" data-oid-attr-dynamic="placeholder">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-haldi" data-oid="51abc2a283">Ghar ka khana</p>
              <h1 className="mt-3 text-[40px] font-extrabold leading-[1.02] tracking-tight" data-oid="2904e8dd4b">Every meal begins with Maa's care.</h1>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="c1" data-oid="8fb8adba6c" {...caption} data-oid-component="8fb8adba6c" data-oid-attr-dynamic="placeholder">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-haldi" data-oid="69b33617c9">Made with love</p>
              <h1 className="mt-3 text-[40px] font-extrabold leading-[1.02] tracking-tight" data-oid="6b557af64a">She cooks for their health.</h1>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="c2" data-oid="4a7c2cf2d4" {...caption} data-oid-component="4a7c2cf2d4" data-oid-attr-dynamic="placeholder">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-haldi" data-oid="45d99a9a90">Shared together</p>
              <h1 className="mt-3 text-[40px] font-extrabold leading-[1.02] tracking-tight" data-oid="c70d533d7d">We help keep it light for the planet.</h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {step === 3 && (
          <motion.div
            key="logo"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,var(--haldi)_0%,var(--saffron)_45%,hsl(160_65%_14%)_100%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }} data-oid="398c3b4444"
          >
            <div className="grain pointer-events-none absolute inset-0 opacity-50" data-oid="99e13e269a" />
            <motion.div
              initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.15 }} data-oid="f8ad7f8b0d"
            >
              <div className="flex size-24 items-center justify-center rounded-[32px] bg-background shadow-pop-lg" data-oid="1c7b83e073">
                <Sprout className="size-12 text-primary" strokeWidth={2.4} data-oid="b693661e49" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} data-oid="0aa2ba92f2">
              <h2 className="mt-6 text-center text-5xl font-extrabold tracking-tight text-background" data-oid="c576bb28eb">CarbonSight</h2>
              <p className="mt-2 text-center text-base font-semibold text-background/85" data-oid="cb47105273">Know the carbon of anything.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
`,Me=`import { Crown, RotateCcw } from "lucide-react"
import { usePoints } from "../lib/points"

export function LeaderboardScreen() {
  const { players, myPoints, clearPoints } = usePoints()
  const myRank = players.findIndex((p) => p.name === "You") + 1

  return (
    <div className="space-y-6" data-oid="8eaa63d7ef" data-oid-component-root="true">
      <div data-oid="a961854838">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="b6d3d4ec43">Who's lightest on the planet?</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="25c25982cc">Points come from finished challenges.</p>
      </div>

      <section className="flex items-center justify-between rounded-[28px] border border-border bg-foreground p-5 text-background shadow-pop-lg" data-oid="7fa8a45928">
        <div data-oid="dbe353a6f8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-background/70" data-oid="89a11da001">Your rank</p>
          <p className="font-display text-5xl font-extrabold" data-oid="ab1b53df1e" data-oid-text-editable="false" data-oid-text-source="text|expression:96b49c8e4c65">#{myRank}</p>
        </div>
        <div className="text-right" data-oid="3ce964b7b0">
          <p className="text-xs font-extrabold uppercase tracking-wider text-background/70" data-oid="43276447c3">Points</p>
          <p className="font-display text-5xl font-extrabold text-primary" data-oid="de9fb8e97d">{myPoints}</p>
        </div>
      </section>

      <ol className="space-y-2" data-oid="8dcf11e13b">
        {players.map((p, index) => (
          <li
            key={p.name}
            data-me={p.name === "You"}
            data-top={index === 0}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 data-[me=true]:bg-mint data-[me=true]:border-primary data-[me=true]:shadow-pop-sm" data-oid="aa31e04986" data-oid-shared="true"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted font-display text-lg font-extrabold" data-oid="cfab981994" data-oid-shared="true">
              {index === 0 ? <Crown className="size-5" strokeWidth={2.8} data-oid="0a8d100bf5" data-oid-shared="true" /> : index + 1}
            </span>
            <span className="flex-1 font-bold" data-oid="22bda629ef" data-oid-shared="true">{p.name}</span>
            <span className="font-display text-xl font-extrabold" data-oid="0960f11b1c" data-oid-shared="true">{p.points}</span>
            <span className="text-xs font-bold text-muted-foreground" data-oid="b1dcf2e126" data-oid-shared="true">pts</span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => {
          if (window.confirm("Reset your points to 0?")) clearPoints()
        }}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-extrabold" data-oid="a6fe03f573"
      >
        <RotateCcw className="size-4" strokeWidth={2.8} data-oid="0187852785" />
        Clear my points
      </button>
    </div>
  )
}
`,We=`import { useEffect, useState } from "react"
import { Minus, Plus, Sparkles, X } from "lucide-react"
import { ACTIVITIES, ACTIVITY_MAP, formatKg, useCarbon, type CategoryId } from "../lib/carbon"
import { INDIA_CATEGORIES, type IndiaCategory } from "../lib/indiaFoods"
import { ActivityIcon } from "./ActivityIcon"

export function LogSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addEntry } = useCarbon()
  const [cat, setCat] = useState<CategoryId>("travel")
  const [activityId, setActivityId] = useState("car")
  const [amount, setAmount] = useState(10)
  const [group, setGroup] = useState<IndiaCategory>("Dals & curries")

  useEffect(() => {
    if (open) {
      setCat("travel")
      setActivityId("car")
      setAmount(ACTIVITY_MAP.car.defaultAmount)
    }
  }, [open])

  if (!open) return null

  const activity = ACTIVITY_MAP[activityId]
  const kg = activity.factor * amount
  const options = ACTIVITIES.filter((a) => a.categoryId === cat && !a.hidden && (cat !== "food" || a.group === group))

  const pickGroup = (g: IndiaCategory) => {
    setGroup(g)
    const first = ACTIVITIES.find((a) => a.group === g)!
    setActivityId(first.id)
    setAmount(1)
  }

  const pickCategory = (c: CategoryId) => {
    setCat(c)
    const first = ACTIVITIES.find((a) => a.categoryId === c && !a.hidden && (c !== "food" || a.group === group))!
    setActivityId(first.id)
    setAmount(first.defaultAmount)
  }

  const pickActivity = (id: string) => {
    setActivityId(id)
    setAmount(ACTIVITY_MAP[id].defaultAmount)
  }

  const clamp = (n: number) => Math.min(Math.max(n, activity.step), activity.max)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" data-oid="5e723d482e" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/50 animate-fade-in" data-oid="1cf24b2ecf" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Log an activity"
        className="relative max-h-[92vh] w-full max-w-[430px] overflow-y-auto rounded-t-[36px] border border-b-0 border-border bg-background px-5 pb-10 pt-3 animate-sheet-up" data-oid="6824167d6d" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:div|expression:7c777ba4a9e6|element:div|element:div|element:button"
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-foreground/30" data-oid="2ea03119ed" />
        <div className="mb-5 flex items-center justify-between" data-oid="31800c0cc1">
          <h2 className="font-display text-3xl font-extrabold tracking-tight" data-oid="51b98e5500">What did you do?</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sheet"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card" data-oid="9e4a8f219e"
          >
            <X className="size-5" strokeWidth={2.6} data-oid="98b7e6a6c6" />
          </button>
        </div>

        <div className="mb-5 grid grid-cols-4 gap-2" data-oid="8757a5e588">
          <button
            type="button"
            onClick={() => pickCategory("travel")}
            aria-selected={cat === "travel"}
            className="h-11 rounded-full border border-border bg-card text-sm font-extrabold aria-selected:bg-sky aria-selected:shadow-pop-sm" data-oid="389e8ddc95"
          >
            Travel
          </button>
          <button
            type="button"
            onClick={() => pickCategory("food")}
            aria-selected={cat === "food"}
            className="h-11 rounded-full border border-border bg-card text-sm font-extrabold aria-selected:bg-coral aria-selected:shadow-pop-sm" data-oid="e3bd64972f"
          >
            Food
          </button>
          <button
            type="button"
            onClick={() => pickCategory("energy")}
            aria-selected={cat === "energy"}
            className="h-11 rounded-full border border-border bg-card text-sm font-extrabold aria-selected:bg-sun aria-selected:shadow-pop-sm" data-oid="7292663709"
          >
            Energy
          </button>
          <button
            type="button"
            onClick={() => pickCategory("stuff")}
            aria-selected={cat === "stuff"}
            className="h-11 rounded-full border border-border bg-card text-sm font-extrabold aria-selected:bg-grape aria-selected:shadow-pop-sm" data-oid="d59b477646"
          >
            Stuff
          </button>
        </div>

        {cat === "food" && (
          <div className="-mx-5 mb-3 flex gap-2 overflow-x-auto px-5 pb-1" data-oid="ef46bf7685">
            {INDIA_CATEGORIES.map((g, index) => (
              <button
                key={g}
                type="button"
                data-index={index}
                onClick={() => pickGroup(g)}
                aria-pressed={group === g}
                className="shrink-0 rounded-full bg-card px-3.5 py-2 text-xs font-bold shadow-pop-sm aria-pressed:bg-saffron aria-pressed:text-background" data-oid="c0e6327739" data-oid-shared="true"
              >
                {g}
              </button>
            ))}
          </div>
        )}

        <div className="grid max-h-[300px] grid-cols-2 gap-2.5 overflow-y-auto" data-oid="af6d0db7d3">
          {options.map((a, index) => (
            <button
              key={a.id}
              type="button"
              data-index={index}
              onClick={() => pickActivity(a.id)}
              aria-pressed={activityId === a.id}
              className="flex items-center gap-2.5 rounded-2xl border border-border bg-card p-3 text-left transition-transform aria-pressed:-translate-y-0.5 aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:shadow-pop-sm" data-oid="6a07ebc876" data-oid-shared="true"
            >
              <ActivityIcon id={a.id} className="size-5 shrink-0" />
              <span className="text-sm font-bold leading-tight" data-oid="e315e31964" data-oid-shared="true">{a.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-border bg-card p-4 shadow-pop" data-oid="4a7268b5d0" data-oid-text-editable="false" data-oid-text-source="element:label|element:div|element:input|expression:a30fbd3de946">
          <label htmlFor="amount" className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground" data-oid="2e3507e7fd" data-oid-text-editable="false" data-oid-text-source="text|expression:972f1f61fb9f|text">
            How much? ({activity.serving ? \`servings · 1 = \${activity.serving}\` : activity.unit})
          </label>
          <div className="mt-2 flex items-center justify-between" data-oid="c758862823">
            <button
              type="button"
              onClick={() => setAmount((n) => clamp(n - activity.step))}
              aria-label="Decrease"
              className="flex size-12 items-center justify-center rounded-full border border-border bg-muted active:bg-sun" data-oid="5ffb0097f6"
            >
              <Minus className="size-5" strokeWidth={3} data-oid="9e241a296c" />
            </button>
            <output htmlFor="amount" className="font-display text-5xl font-extrabold tracking-tight" data-oid="676cffebe8">
              {amount}
            </output>
            <button
              type="button"
              onClick={() => setAmount((n) => clamp(n + activity.step))}
              aria-label="Increase"
              className="flex size-12 items-center justify-center rounded-full border border-border bg-muted active:bg-sun" data-oid="cb798b1737"
            >
              <Plus className="size-5" strokeWidth={3} data-oid="c57f88989f" />
            </button>
          </div>
          <input
            id="amount"
            type="range"
            min={activity.step}
            max={activity.max}
            step={activity.step}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-4 w-full accent-[var(--foreground)]" data-oid="008bf3fe60"
          />
          {activity.green ? (
            <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-bold" data-oid="aa2feed330" data-oid-text-editable="false">
              <Sparkles className="size-4" strokeWidth={3} data-oid="665f7ba069" />
              {formatKg(kg)} kg CO₂e — planet-friendly pick!
            </p>
          ) : (
            <p className="mt-3 rounded-xl bg-muted px-3 py-2 text-sm font-bold" data-oid="45f811f997" data-oid-text-editable="false" data-oid-text-source="text|expression:39e29d3dff20|text">= {formatKg(kg)} kg CO₂e</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            addEntry(activityId, amount)
            onClose()
          }}
          className="mt-5 h-14 w-full rounded-full border border-border bg-foreground font-display text-lg font-extrabold text-background shadow-pop transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-pop-sm" data-oid="630709ba8f"
        >
          Add to today
        </button>
      </div>
    </div>
  )
}
`,Ge=`import { Car, Leaf, Lightbulb, ScanBarcode, Sparkles, Utensils, X } from "lucide-react"
import { formatKg } from "../lib/carbon"
import type { ScanResult } from "../lib/scan"

export function planetScore(kg: number) {
  return Math.max(1, Math.min(10, Math.round(10 - Math.log10(kg + 1) * 4)))
}

function sourceNote(p: ScanResult) {
  if (p.source === "ai") return "Identified on your device by AI vision. The footprint is an average for this type of product, per item, not this exact brand."
  if (p.source === "local") return "Estimate per serving from CarbonSight's Indian food database, based on average lifecycle data for the main ingredients."
  if (p.reported) return \`Reported footprint per kg of product, from \${p.database ?? "Open Food Facts"}.\`
  return \`Product found in \${p.database ?? "Open Food Facts"}. No footprint was published, so this is a CarbonSight estimate for its category.\`
}

export function ProductSheet({
  product,
  onClose,
  onLog,
  onScanAgain,
  onPick,
}: {
  product: ScanResult | null
  onClose: () => void
  onLog: (p: ScanResult) => void
  onScanAgain: () => void
  onPick: (p: ScanResult) => void
}) {
  if (!product) return null
  const score = planetScore(product.kg)
  const kmDriven = Math.max(1, Math.round(product.kg / 0.17))

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" data-oid="e66b37d635" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/40 animate-fade-in" data-oid="c85b878518" />
      <div role="dialog" aria-modal="true" aria-label={product.name} className="relative max-h-[92vh] w-full max-w-[430px] overflow-y-auto rounded-t-[32px] bg-background pb-10 animate-sheet-up" data-oid="8b2e7bf3b9">
        <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gradient-to-br from-haldi/25 via-muted to-saffron/20" data-oid="5a52c73391" data-oid-text-editable="false" data-oid-text-source="expression:d8126fa1823a|expression:11601eafd9ad|expression:aab940d67f71|element:button">
          {product.source === "local" ? (
            <Utensils className="absolute size-14 text-muted-foreground/50" strokeWidth={1.8} data-oid="5091bf463a" />
          ) : (
            <ScanBarcode className="absolute size-12 text-muted-foreground/50" strokeWidth={1.8} data-oid="1f06c1a9d1" />
          )}
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              data-ai={product.source === "ai"}
              className="relative h-full w-full object-contain p-6 data-[ai=true]:object-cover data-[ai=true]:p-0"
              onError={(event) => {
                event.currentTarget.hidden = true
              }} data-oid="86c886cad4"
            />
          )}
          {product.source === "ai" && product.confidence !== undefined && (
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-foreground/75 px-3 py-1.5 text-xs font-bold text-background backdrop-blur" data-oid="195d80c3d1" data-oid-text-editable="false">
              <Sparkles className="size-3.5 text-haldi" strokeWidth={2.8} data-oid="ce09f97323" />
              AI match · {Math.round(product.confidence * 100)}%
            </span>
          )}
          <button type="button" onClick={onClose} aria-label="Close product" className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-card shadow-pop-sm" data-oid="0d7f497762">
            <X className="size-5" strokeWidth={2.6} data-oid="5cd0f6c792" />
          </button>
        </div>

        <div className="space-y-4 px-5 pt-5" data-oid="9bd5675a65" data-oid-text-editable="false" data-oid-text-source="element:div|expression:e24bcdd0a0fb|element:div|element:div|element:div|expression:402455da5db7|element:p|element:div">
          <div data-oid="609c3179e4" data-oid-text-editable="false" data-oid-text-source="element:p|element:h2|expression:799dd058a2d2">
            <p className="text-sm font-semibold text-muted-foreground" data-oid="00e9778136">{product.brand || \`Barcode \${product.code}\`}</p>
            <h2 className="mt-1 text-3xl font-extrabold leading-tight tracking-tight" data-oid="b26bc83cae">{product.name}</h2>
            {product.serving && <p className="mt-1 text-sm font-semibold" data-oid="ca008a156b" data-oid-text-editable="false" data-oid-text-source="text|expression:a3289e98f55c">Footprint {product.serving.startsWith("per") ? product.serving : \`per serving: \${product.serving}\`}</p>}
          </div>

          {product.alternatives && product.alternatives.length > 1 && (
            <div data-oid="b2e00db28b">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground" data-oid="82d015148c">Not quite? Pick what it is</p>
              <div className="flex flex-wrap gap-2" data-oid="a571121000">
                {product.alternatives.map((alt, index) => (
                  <button
                    key={alt.code}
                    type="button"
                    data-index={index}
                    aria-pressed={alt.code === product.code}
                    onClick={() => onPick({ ...alt, alternatives: product.alternatives })}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background" data-oid="a77bb26f6b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:d147a807cbca|text|expression:4bb333480258|text"
                  >
                    {alt.name} · {Math.round((alt.confidence ?? 0) * 100)}%
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-pop" data-oid="1a1f2b445c">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary" data-oid="68ebf4758d">
              <Leaf className="size-7" strokeWidth={2.4} data-oid="1b191b7c2f" />
            </span>
            <div className="min-w-0 flex-1" data-oid="416b14f385">
              <p className="text-sm font-semibold text-muted-foreground" data-oid="1d2486052e">{product.reported ? "Carbon footprint" : "Estimated carbon footprint"}</p>
              <p className="text-4xl font-extrabold tracking-tight" data-oid="d1df696ef9" data-oid-text-editable="false" data-oid-text-source="expression:95a388994b36|element:span">
                {formatKg(product.kg)}
                <span className="ml-1.5 text-base font-bold text-muted-foreground" data-oid="69061803d4">kg CO₂e</span>
              </p>
            </div>
            <span
              data-impact={product.impact}
              className="rounded-full bg-mint px-3 py-1 text-xs font-bold capitalize text-primary data-[impact=high]:bg-coral/15 data-[impact=high]:text-coral data-[impact=medium]:bg-sun/20 data-[impact=medium]:text-sun" data-oid="fe5d74a916"
            >
              {product.impact}
            </span>
          </div>

          <div className="rounded-3xl bg-card p-5 shadow-pop" data-oid="e40d8c4a84">
            <div className="flex items-center justify-between" data-oid="7cf417f152">
              <h3 className="font-bold" data-oid="2cbb3bc403">Planet score</h3>
              <p className="font-extrabold" data-oid="65bdfe2793" data-oid-text-editable="false" data-oid-text-source="expression:75ebcb361c65|text">{score}/10</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" data-oid="d553671dfa">
              <div
                data-impact={product.impact}
                className="h-full rounded-full bg-primary transition-all duration-700 data-[impact=high]:bg-coral data-[impact=medium]:bg-sun"
                style={{ width: \`\${score * 10}%\` }} data-oid="675900fb1d" data-oid-style-dynamic="width"
              />
            </div>
            <p className="mt-3 text-sm font-medium text-muted-foreground" data-oid="89b78247c6">
              {product.impact === "low" ? "Low impact. Nice pick." : product.impact === "medium" ? "Medium impact. Fine now and then." : "High impact. Make it last, or look for a refurbished or secondhand option."}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-3xl bg-card p-4 shadow-pop" data-oid="cb8f2a932e">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky/15 text-sky" data-oid="f1f0a4f92e">
              <Car className="size-5" strokeWidth={2.4} data-oid="da07888704" />
            </span>
            <p className="text-sm font-semibold" data-oid="b22a4c6b8a" data-oid-text-editable="false" data-oid-text-source="text|expression:ffc945b6ff98|text">About the same as driving {kmDriven.toLocaleString()} km in a petrol car</p>
          </div>

          {product.tip && (
            <div className="flex items-start gap-3 rounded-3xl bg-foreground p-4 text-background shadow-pop" data-oid="09e8fd9c4f">
              <Lightbulb className="mt-0.5 size-5 shrink-0 text-haldi" strokeWidth={2.4} data-oid="1c2447dc59" />
              <p className="text-sm font-semibold" data-oid="6754a86d71">{product.tip}</p>
            </div>
          )}

          <p className="text-xs font-medium text-muted-foreground" data-oid="0740972b79">{sourceNote(product)}</p>

          <div className="flex gap-3 pt-2" data-oid="48c6df74fe">
            <button type="button" onClick={onScanAgain} className="h-14 flex-1 rounded-full border border-border bg-card text-base font-bold" data-oid="6516e474d9">
              Scan another
            </button>
            <button type="button" onClick={() => onLog(product)} className="h-14 flex-[1.4] rounded-full bg-foreground text-base font-bold text-background" data-oid="ee3406aaf8">
              Log it
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
`,Ke=`import { Cloud, CloudOff, Loader2, LogOut, X } from "lucide-react"
import { useAuth } from "../lib/auth"
import { usePoints } from "../lib/points"
import { useCarbon } from "../lib/carbon"
import type { SyncState } from "./useCloudSync"

export function ProfileSheet({ open, onClose, sync }: { open: boolean; onClose: () => void; sync: SyncState }) {
  const { user, signOut, cloud } = useAuth()
  const { myPoints } = usePoints()
  const { entries, streak } = useCarbon()
  if (!open || !user) return null
  const initial = (user.name || user.email || "G").charAt(0).toUpperCase()

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" data-oid="e8d0723ae9" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/40 animate-fade-in" data-oid="092473b909" />
      <div role="dialog" aria-modal="true" aria-label="Your profile" className="relative w-full max-w-[430px] rounded-t-[32px] bg-background px-5 pb-12 pt-5 animate-sheet-up" data-oid="377166fb0e">
        <button type="button" onClick={onClose} aria-label="Close profile" className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-card shadow-pop-sm" data-oid="923124b862">
          <X className="size-5" strokeWidth={2.6} data-oid="756c03768c" />
        </button>
        <div className="flex items-center gap-4" data-oid="9d35bc0ea6">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-haldi to-saffron text-2xl font-extrabold text-background shadow-pop" data-oid="390243f44d">{initial}</span>
          <div className="min-w-0" data-oid="9e5c5c5524">
            <h2 className="truncate text-2xl font-extrabold" data-oid="23b2bd1ad0">{user.name || "Your account"}</h2>
            <p className="truncate text-sm font-semibold text-muted-foreground" data-oid="45163ad014">{user.guest ? "Guest · data stays on this device" : user.email}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3" data-oid="42e7c8e72c">
          <div className="rounded-2xl bg-card p-4 text-center shadow-pop-sm" data-oid="dcd5eb6879">
            <p className="text-2xl font-extrabold" data-oid="c5818431dc">{myPoints}</p>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="ac19b1af17">Points</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-pop-sm" data-oid="4e7d3b5994">
            <p className="text-2xl font-extrabold" data-oid="527efa7f0f">{streak}</p>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="684a5d778c">Day streak</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-pop-sm" data-oid="8c765efe8d">
            <p className="text-2xl font-extrabold" data-oid="d9094d6e6f">{entries.length}</p>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="454984abd8">Logs</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-pop-sm" data-oid="9bc224ccc5" data-oid-text-editable="false" data-oid-text-source="expression:26f86b661d56|element:p">
          {sync === "saving" || sync === "loading" ? (
            <Loader2 className="size-5 animate-spin text-saffron" data-oid="b775624e50" />
          ) : sync === "saved" ? (
            <Cloud className="size-5 text-saffron" strokeWidth={2.4} data-oid="c919921601" />
          ) : (
            <CloudOff className="size-5 text-muted-foreground" strokeWidth={2.4} data-oid="801da89e54" />
          )}
          <p className="text-sm font-semibold" data-oid="a287623c5d" data-oid-text-editable="false" data-oid-text-source="expression:9ec55a239024|expression:092843e8e486|expression:f22f454e6092|expression:aa96d87bb685|expression:686a5df8f7d7|expression:12dddd170575">
            {sync === "saved" && "Synced to your CarbonSight account"}
            {sync === "saving" && "Saving your latest changes…"}
            {sync === "loading" && "Loading your data…"}
            {sync === "offline" && "Offline. Changes are saved on this phone and will sync when you're back online."}
            {sync === "error" && "Couldn't sync. Check the database setup."}
            {sync === "off" && (cloud ? "Sign in with an account to sync across devices" : "Saved on this device (cloud database not connected)")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose()
            void signOut()
          }}
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-base font-bold" data-oid="a8dc6f6ce6" data-oid-text-editable="false"
        >
          <LogOut className="size-5" strokeWidth={2.4} data-oid="0c9a84cf24" />
          {user.guest ? "Exit guest mode" : "Sign out"}
        </button>
      </div>
    </div>
  )
}
`,He=`import { Flame, Lightbulb, Star, TrendingDown, TrendingUp } from "lucide-react"
import { GLOBAL_AVG_DAILY, categoryTotals, formatKg, lastNDays, todayKey, totalForDay, useCarbon, type CategoryId } from "../lib/carbon"
import { usePoints } from "../lib/points"
import { DownloadSourceButton } from "./DownloadSourceButton"

const DAY_NAMES = ["S", "M", "T", "W", "T", "F", "S"]

const TIPS: Record<CategoryId, { title: string; body: string }> = {
  travel: { title: "Pedal the short hops", body: "Swap two 10 km car trips for the bike and you'll skip about 3.4 kg." },
  food: { title: "Beef out, beans in", body: "Trade one beef dinner for a veggie one and save about 6 kg in one meal." },
  energy: { title: "Turn it down a notch", body: "Drop the thermostat by 1°C and keep showers to 5 minutes. That's an easy 2 kg a day." },
  stuff: { title: "Thrift before you buy", body: "A secondhand tee saves around 9 kg compared with a new one." },
}

const CAT_LABEL: Record<CategoryId, string> = { travel: "Travel", food: "Food", energy: "Energy", stuff: "Stuff" }

export function ProgressScreen() {
  const { entries, budget, streak } = useCarbon()
  const { myPoints } = usePoints()
  const days = lastNDays(7)
  const today = todayKey()
  const totals = days.map((d) => totalForDay(entries, d))
  const weekEntries = entries.filter((e) => days.includes(e.date))
  const weekTotal = totals.reduce((s, n) => s + n, 0)
  const loggedDays = totals.filter((t, i) => t > 0 || days[i] === today).length || 1
  const avg = weekTotal / loggedDays
  const scale = Math.max(budget * 1.5, ...totals)
  const cats = categoryTotals(weekEntries)
  const catSum = weekTotal || 1
  const top = (Object.keys(cats) as CategoryId[]).reduce((a, b) => (cats[b] > cats[a] ? b : a), "travel")
  const vsAvg = Math.round((1 - avg / GLOBAL_AVG_DAILY) * 100)
  const tip = TIPS[top]

  return (
    <div className="space-y-5" data-oid="3341a3cc3f" data-oid-component-root="true">
      <h1 className="text-3xl font-extrabold tracking-tight" data-oid="e07cec32f8">Progress</h1>

      <section className="grid grid-cols-2 gap-3" data-oid="cc169aae4c">
        <div className="rounded-3xl bg-card p-5 shadow-pop" data-oid="dcb5852698">
          <Flame className="size-6 text-sun" strokeWidth={2.6} data-oid="98ebb00db5" />
          <p className="mt-3 text-4xl font-extrabold" data-oid="0a6c0be921">{streak}</p>
          <p className="text-sm font-semibold text-muted-foreground" data-oid="274f2d7b89">Day streak under budget</p>
        </div>
        <div className="rounded-3xl bg-card p-5 shadow-pop" data-oid="66dea28bd3">
          <Star className="size-6 text-grape" strokeWidth={2.6} data-oid="b310f22847" />
          <p className="mt-3 text-4xl font-extrabold" data-oid="1e9e8c3e21">{myPoints}</p>
          <p className="text-sm font-semibold text-muted-foreground" data-oid="dd1e88d9d2">Challenge points</p>
        </div>
      </section>

      <section className="rounded-3xl bg-card p-5 shadow-pop" data-oid="7477fcc9d1">
        <div className="flex items-end justify-between" data-oid="5892519804">
          <div data-oid="052e2f6298">
            <h2 className="font-bold" data-oid="0d7f836e01">This week</h2>
            <p className="text-sm text-muted-foreground" data-oid="b74b706500" data-oid-text-editable="false" data-oid-text-source="text|expression:81e4a5523e4e|text">Dashed line is your {budget} kg budget</p>
          </div>
          <p className="text-2xl font-extrabold" data-oid="9a2eef987a" data-oid-text-editable="false" data-oid-text-source="expression:f4fbde91c180|element:span">
            {formatKg(weekTotal)}
            <span className="ml-1 text-sm font-semibold text-muted-foreground" data-oid="343687711f">kg</span>
          </p>
        </div>
        <div className="relative mt-5 h-40" data-oid="85875f303c">
          <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/60" style={{ bottom: \`\${(budget / scale) * 100}%\` }} data-oid="be48bd6498" data-oid-style-dynamic="bottom" />
          <div className="flex h-full items-end gap-3" data-oid="0da2df54b1">
            {days.map((d, index) => (
              <div key={d} className="flex h-full flex-1 flex-col items-center justify-end" data-oid="fceacc58f0" data-oid-shared="true">
                <div
                  data-over={totals[index] > budget}
                  className="w-full rounded-lg bg-foreground transition-all duration-700 data-[over=true]:bg-coral"
                  style={{ height: \`\${Math.max((totals[index] / scale) * 100, 3)}%\` }} data-oid="e8d7f086df" data-oid-shared="true" data-oid-style-dynamic="height"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex gap-3" data-oid="0d58a5a491">
          {days.map((d) => (
            <span key={d} data-today={d === today} className="flex-1 text-center text-xs font-semibold text-muted-foreground data-[today=true]:text-foreground" data-oid="50239c7f55" data-oid-shared="true">
              {DAY_NAMES[new Date(\`\${d}T12:00:00\`).getDay()]}
            </span>
          ))}
        </div>
      </section>

      <section className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-pop" data-oid="9c236d1aa2">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary" data-oid="8b496e1ce5">
          {vsAvg >= 0 ? <TrendingDown className="size-6" strokeWidth={2.6} data-oid="c148fbb792" /> : <TrendingUp className="size-6" strokeWidth={2.6} data-oid="b79515b3a7" />}
        </span>
        <div data-oid="9cef71c470">
          <p className="text-sm font-semibold text-muted-foreground" data-oid="7323a44316">Daily average</p>
          <p className="text-2xl font-extrabold" data-oid="d0b3a7b824" data-oid-text-editable="false" data-oid-text-source="expression:60eee497a25d|text">{formatKg(avg)} kg</p>
          <p className="text-sm font-medium text-muted-foreground" data-oid="207c53d193">
            {vsAvg >= 0 ? \`\${vsAvg}% below the global average of \${GLOBAL_AVG_DAILY} kg\` : \`\${Math.abs(vsAvg)}% above the global average of \${GLOBAL_AVG_DAILY} kg\`}
          </p>
        </div>
      </section>

      <section className="rounded-3xl bg-card p-5 shadow-pop" data-oid="13fcfc0cce">
        <h2 className="font-bold" data-oid="3c1d5e68e6">Breakdown</h2>
        <div className="mt-3 flex h-3 gap-1 overflow-hidden rounded-full" data-oid="a3a1ce8bd9">
          <div className="rounded-full bg-sky" style={{ width: \`\${(cats.travel / catSum) * 100}%\` }} data-oid="e08136aeb1" data-oid-style-dynamic="width" />
          <div className="rounded-full bg-coral" style={{ width: \`\${(cats.food / catSum) * 100}%\` }} data-oid="96e73ccee3" data-oid-style-dynamic="width" />
          <div className="rounded-full bg-sun" style={{ width: \`\${(cats.energy / catSum) * 100}%\` }} data-oid="20611b7d5e" data-oid-style-dynamic="width" />
          <div className="rounded-full bg-grape" style={{ width: \`\${(cats.stuff / catSum) * 100}%\` }} data-oid="9417d75dba" data-oid-style-dynamic="width" />
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold" data-oid="72a8c380b7">
          <li className="flex items-center gap-2" data-oid="f9f3f6c2a6" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:97e968dc19b2|text">
            <span className="size-2.5 rounded-full bg-sky" data-oid="b15d880724" />
            Travel · {formatKg(cats.travel)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="248cc3c294" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:925054af2ba5|text">
            <span className="size-2.5 rounded-full bg-coral" data-oid="f8b9d08432" />
            Food · {formatKg(cats.food)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="99d43ba07c" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:0f02c3f14a01|text">
            <span className="size-2.5 rounded-full bg-sun" data-oid="950c5f75b0" />
            Energy · {formatKg(cats.energy)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="7e72af54a6" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:87876ecaeaf9|text">
            <span className="size-2.5 rounded-full bg-grape" data-oid="eb8efa748b" />
            Stuff · {formatKg(cats.stuff)} kg
          </li>
        </ul>
      </section>

      <section className="flex gap-4 rounded-3xl bg-foreground p-5 text-background shadow-pop" data-oid="6f3e167795">
        <Lightbulb className="mt-0.5 size-6 shrink-0 text-sun" strokeWidth={2.4} data-oid="e04e9025e7" />
        <div data-oid="77cd559223">
          <p className="text-xs font-bold uppercase tracking-wider text-background/60" data-oid="98974bd753">Swap of the week</p>
          <h3 className="mt-1 text-lg font-extrabold" data-oid="6d4693149f">{tip.title}</h3>
          <p className="mt-1 text-sm font-medium text-background/80" data-oid="8a990106da" data-oid-text-editable="false" data-oid-text-source="expression:099ff0e9588a|text|expression:6aa0031c5faa">
            {CAT_LABEL[top]} is your biggest source this week. {tip.body}
          </p>
        </div>
      </section>
      <DownloadSourceButton />
    </div>
  )
}
`,Ye=`import { useEffect, useRef, useState, type FormEvent } from "react"
import { BrowserMultiFormatReader, type IScannerControls } from "@zxing/browser"
import { BarcodeFormat, DecodeHintType } from "@zxing/library"
import { Barcode, Image as ImageIcon, Keyboard, Loader2, Sparkles, X } from "lucide-react"
import { toast } from "sonner"
import { OfflineError, lookupProduct, validBarcode, type ScanResult } from "../lib/scan"
import { detectProduct, loadModel, snapshot } from "../lib/detect"

type Status = "starting" | "live" | "blocked" | "timeout" | "looking" | "thinking"
type Mode = "ai" | "barcode"

const SCAN_SECONDS = 30

function makeReader() {
  const hints = new Map<DecodeHintType, unknown>()
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_8, BarcodeFormat.EAN_13, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E])
  hints.set(DecodeHintType.TRY_HARDER, true)
  return new BrowserMultiFormatReader(hints)
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

export function ScannerOverlay({
  open,
  startTyping,
  onClose,
  onResult,
}: {
  open: boolean
  startTyping?: boolean
  onClose: () => void
  onResult: (r: ScanResult) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const captureRef = useRef<HTMLInputElement>(null)
  const libraryRef = useRef<HTMLInputElement>(null)
  const controlsRef = useRef<IScannerControls | null>(null)
  const hitsRef = useRef({ code: "", count: 0 })
  const [mode, setMode] = useState<Mode>("ai")
  const [status, setStatus] = useState<Status>("starting")
  const [modelReady, setModelReady] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(SCAN_SECONDS)
  const [typing, setTyping] = useState(false)
  const [manual, setManual] = useState("")
  const [runId, setRunId] = useState(0)

  const stopCamera = () => {
    controlsRef.current?.stop()
    controlsRef.current = null
  }

  const lookup = async (code: string) => {
    stopCamera()
    setStatus("looking")
    try {
      const found = await lookupProduct(code)
      if (!found) {
        toast.error(\`Barcode \${code} isn't in any open product database yet. Snap the product itself instead.\`)
        setMode("ai")
        setRunId((n) => n + 1)
        return
      }
      onResult(found)
    } catch (e) {
      if (e instanceof OfflineError) {
        toast.error("You're offline and this barcode hasn't been scanned before. Use Any product: the AI works offline.")
        setMode("ai")
      } else {
        toast.error("Couldn't reach the product databases. Check your connection.")
      }
      setRunId((n) => n + 1)
    }
  }

  // Warm up the on-device AI as soon as the scanner opens.
  useEffect(() => {
    if (!open) return
    loadModel()
      .then(() => setModelReady(true))
      .catch(() => {
        setModelReady(false)
        if (!navigator.onLine) toast.error("Connect once to download the AI. After that it works offline.")
      })
  }, [open])

  // Turn the camera on as soon as the scanner opens. Barcodes are read automatically in both modes.
  useEffect(() => {
    if (!open) return
    setTyping(Boolean(startTyping))
    if (startTyping) setMode("barcode")
    let cancelled = false
    hitsRef.current = { code: "", count: 0 }
    setSecondsLeft(SCAN_SECONDS)
    setStatus("starting")

    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setStatus("blocked")
      return
    }

    makeReader()
      .decodeFromConstraints({ video: { facingMode: { ideal: "environment" } }, audio: false }, videoRef.current!, (res) => {
        if (!res) return
        const code = res.getText()
        if (code.length !== 8 && !validBarcode(code)) return
        if (hitsRef.current.code === code) hitsRef.current.count++
        else hitsRef.current = { code, count: 1 }
        if (hitsRef.current.count >= 3) void lookup(code)
      })
      .then((controls) => {
        if (cancelled) {
          controls.stop()
          return
        }
        controlsRef.current = controls
        setStatus("live")
      })
      .catch(() => {
        if (!cancelled) setStatus("blocked")
      })

    return () => {
      cancelled = true
      stopCamera()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, runId])

  useEffect(() => {
    if (status !== "live" || mode !== "barcode") return
    if (secondsLeft <= 0) {
      stopCamera()
      setStatus("timeout")
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [status, secondsLeft, mode])

  const detectLive = async () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return
    setStatus("thinking")
    try {
      const image = snapshot(video)
      const result = await detectProduct(video, image)
      stopCamera()
      onResult(result)
    } catch {
      toast.error("Couldn't recognise that. Fill the frame with the product and try again.")
      setStatus("live")
    }
  }

  const handlePhoto = async (file: File | undefined) => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setStatus("looking")
    try {
      const res = await makeReader().decodeFromImageUrl(url)
      URL.revokeObjectURL(url)
      await lookup(res.getText())
      return
    } catch {
      /* no barcode in the photo, so let the AI identify the product */
    }
    setStatus("thinking")
    try {
      const img = await loadImage(url)
      const reader = new FileReader()
      const dataUrl = await new Promise<string>((resolve) => {
        reader.onload = () => resolve(String(reader.result))
        reader.readAsDataURL(file)
      })
      const result = await detectProduct(img, dataUrl)
      stopCamera()
      onResult(result)
    } catch {
      toast.error("Couldn't recognise that photo. Try a closer, brighter shot.")
      setRunId((n) => n + 1)
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  const shutter = () => {
    if (mode === "ai" && status === "live") void detectLive()
    else captureRef.current?.click()
  }

  const submitManual = (e: FormEvent) => {
    e.preventDefault()
    const code = manual.replace(/\\D/g, "")
    if (!validBarcode(code)) {
      toast.error("That barcode's check digit doesn't add up.")
      return
    }
    setTyping(false)
    void lookup(code)
  }

  if (!open) return null

  const busy = status === "looking" || status === "thinking"

  return (
    <div className="fixed inset-0 z-[60] mx-auto flex max-w-[430px] flex-col bg-foreground text-background" data-oid="b07f788b9c" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|element:div|element:div|element:div|expression:c5f5ce17490a|element:div|element:div|element:input|element:input">
      <video ref={videoRef} muted playsInline autoPlay className="absolute inset-0 h-full w-full object-cover" data-oid="f76e0e1d12" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(0_0_0/0.65)_80%)]" data-oid="141c9a600b" />

      <div className="relative z-10 flex items-center justify-between px-5 pt-14" data-oid="20757340ae">
        <button type="button" onClick={onClose} aria-label="Close scanner" className="flex size-11 items-center justify-center rounded-full bg-background/15 backdrop-blur" data-oid="addcb42d3b">
          <X className="size-5" strokeWidth={2.6} data-oid="e30d9cef10" />
        </button>
        <span className="flex items-center gap-1.5 rounded-full bg-background/15 px-3 py-1.5 text-xs font-bold backdrop-blur" data-oid="67c59dc687" data-oid-text-editable="false" data-oid-text-source="element:span|expression:43208b98a88c">
          <span data-ready={modelReady} className="size-2 rounded-full bg-haldi data-[ready=true]:bg-primary" data-oid="47da5713a3" />
          {modelReady ? "AI ready" : "Loading AI…"}
        </span>
        <span className="flex h-8 min-w-11 items-center justify-center rounded-full bg-background/15 px-3 text-xs font-bold backdrop-blur" data-oid="bfabfdc4cd">
          {status === "live" && mode === "barcode" ? \`\${secondsLeft}s\` : ""}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-10" data-oid="0ab388b2d7" data-oid-text-editable="false" data-oid-text-source="element:div|element:p|expression:0826564e9d29">
        <div data-mode={mode} className="relative h-44 w-full max-w-[300px] transition-all duration-500 data-[mode=ai]:h-[300px]" data-oid="2015462eea" data-oid-text-editable="false" data-oid-text-source="element:span|element:span|element:span|element:span|element:span|expression:3a8d23e5f0e5">
          <span className="pointer-events-none absolute left-0 top-0 size-10 rounded-tl-3xl border-l-4 border-t-4 border-background" data-oid="bf92053bd7" />
          <span className="pointer-events-none absolute right-0 top-0 size-10 rounded-tr-3xl border-r-4 border-t-4 border-background" data-oid="26d9fdefdc" />
          <span className="pointer-events-none absolute bottom-0 left-0 size-10 rounded-bl-3xl border-b-4 border-l-4 border-background" data-oid="1574a7b127" />
          <span className="pointer-events-none absolute bottom-0 right-0 size-10 rounded-br-3xl border-b-4 border-r-4 border-background" data-oid="3f9e2bb535" />
          <span
            data-live={status === "live" || status === "thinking"}
            className="pointer-events-none absolute inset-x-4 top-1/2 h-0.5 rounded-full bg-primary opacity-0 shadow-[0_0_16px_3px_var(--primary)] data-[live=true]:animate-[scanline_1.6s_ease-in-out_infinite] data-[live=true]:opacity-100" data-oid="5d9016039f"
          />
          {busy && (
            <div className="absolute inset-0 flex items-center justify-center" data-oid="bb5cad4880">
              <span className="flex items-center gap-2 rounded-full bg-foreground/70 px-4 py-2 text-sm font-bold backdrop-blur" data-oid="f4d2ceb509" data-oid-text-editable="false">
                <Loader2 className="size-4 animate-spin" strokeWidth={2.8} data-oid="51185fef8c" />
                {status === "thinking" ? "Identifying…" : "Looking it up…"}
              </span>
            </div>
          )}
        </div>
        <p className="mt-6 max-w-[290px] text-center text-sm font-semibold text-background/85" data-oid="417dd8c267" data-oid-text-editable="false" data-oid-text-source="expression:05beaaaa091f|expression:90208a7424fd|expression:a5eabb7deeca|expression:47dbef440158|expression:b1d185711818|expression:a4e56ae5fc3a|expression:cccfd38c683f">
          {status === "starting" && "Turning on your camera…"}
          {status === "live" && mode === "ai" && "Point at any product and tap the shutter. Barcodes are read automatically."}
          {status === "live" && mode === "barcode" && "Centre the barcode inside the frame"}
          {status === "looking" && "Checking food, beauty, pet and product databases worldwide…"}
          {status === "thinking" && "On-device AI is working out what this is…"}
          {status === "timeout" && "Nothing caught in 30 seconds. Switch to Any product, or tap the shutter."}
          {status === "blocked" && "Live camera isn't available here. Tap the shutter to open your phone's camera."}
        </p>
        {status === "timeout" && (
          <button type="button" onClick={() => setRunId((n) => n + 1)} className="mt-3 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground" data-oid="183caa138c">
            Scan again
          </button>
        )}
      </div>

      {typing && (
        <form onSubmit={submitManual} className="relative z-10 mx-5 mb-4 flex gap-2 rounded-3xl bg-background p-2 text-foreground" data-oid="25b86662c6">
          <label htmlFor="overlay-code" className="sr-only" data-oid="c987e697ed">Barcode number</label>
          <input
            id="overlay-code"
            autoFocus
            inputMode="numeric"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            placeholder="Type the numbers under the barcode"
            className="h-12 min-w-0 flex-1 rounded-2xl bg-muted px-4 text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="78e3df8540"
          />
          <button type="submit" className="h-12 rounded-2xl bg-foreground px-5 text-sm font-bold text-background" data-oid="23fae24009">
            Look up
          </button>
        </form>
      )}

      <div className="relative z-10 mx-auto mb-5 flex rounded-full bg-background/15 p-1 backdrop-blur" data-oid="5bd6f21fa1">
        <button
          type="button"
          onClick={() => setMode("ai")}
          aria-pressed={mode === "ai"}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold aria-pressed:bg-background aria-pressed:text-foreground" data-oid="0749281a65"
        >
          <Sparkles className="size-3.5" strokeWidth={2.8} data-oid="7633df6329" />
          Any product
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("barcode")
            setSecondsLeft(SCAN_SECONDS)
          }}
          aria-pressed={mode === "barcode"}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold aria-pressed:bg-background aria-pressed:text-foreground" data-oid="85315da172"
        >
          <Barcode className="size-3.5" strokeWidth={2.8} data-oid="b8655a51a6" />
          Barcode
        </button>
      </div>

      <div className="relative z-10 flex items-center justify-between px-10 pb-12" data-oid="b629f35b65">
        <button type="button" onClick={() => libraryRef.current?.click()} className="flex w-16 flex-col items-center gap-1.5 text-xs font-semibold" data-oid="fc68a7cfab">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-background/15 backdrop-blur" data-oid="319c7d10df">
            <ImageIcon className="size-5" strokeWidth={2.4} data-oid="85a123e3a8" />
          </span>
          Library
        </button>
        <button
          type="button"
          onClick={shutter}
          disabled={busy}
          aria-label={mode === "ai" ? "Identify the product" : "Take a photo of the barcode"}
          className="flex size-[78px] items-center justify-center rounded-full border-4 border-background/90 transition-transform active:scale-90 disabled:opacity-50" data-oid="89dbddae13"
        >
          <span className="flex size-[62px] items-center justify-center rounded-full bg-gradient-to-br from-haldi to-saffron text-background" data-oid="5db8c69c10">
            {mode === "ai" ? <Sparkles className="size-6" strokeWidth={2.4} data-oid="461a077467" /> : <Barcode className="size-6" strokeWidth={2.4} data-oid="0fb6adf48b" />}
          </span>
        </button>
        <button type="button" onClick={() => setTyping((t) => !t)} aria-pressed={typing} className="flex w-16 flex-col items-center gap-1.5 text-xs font-semibold" data-oid="1081e83c13">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-background/15 backdrop-blur" data-oid="813e7371e7">
            <Keyboard className="size-5" strokeWidth={2.4} data-oid="8cfcfd0bc9" />
          </span>
          Type code
        </button>
      </div>

      <input
        ref={captureRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          void handlePhoto(e.target.files?.[0])
          e.target.value = ""
        }} data-oid="7f7f24af2b"
      />
      <input
        ref={libraryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void handlePhoto(e.target.files?.[0])
          e.target.value = ""
        }} data-oid="3458a0064d"
      />
    </div>
  )
}
`,Ze=`import { BarChart3, Home, Plus, Target, Trophy } from "lucide-react"

export type Tab = "home" | "progress" | "goals" | "ranks"

export function TabBar({ tab, onTab, onAdd, adding }: { tab: Tab; onTab: (t: Tab) => void; onAdd: () => void; adding: boolean }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] px-4 pb-8" data-oid="e7d267ec53" data-oid-component-root="true">
      <div className="flex items-center gap-3" data-oid="63f68ba731">
        <div className="flex flex-1 items-center rounded-[28px] bg-card p-1.5 shadow-pop-lg" data-oid="d9a5f27768">
          <button
            type="button"
            onClick={() => onTab("home")}
            aria-selected={tab === "home"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="4046b1c99a"
          >
            <Home className="size-5" strokeWidth={2.2} data-oid="8cd02f67a0" />
            Home
          </button>
          <button
            type="button"
            onClick={() => onTab("progress")}
            aria-selected={tab === "progress"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="206822ff9c"
          >
            <BarChart3 className="size-5" strokeWidth={2.2} data-oid="d549fe6837" />
            Progress
          </button>
          <button
            type="button"
            onClick={() => onTab("goals")}
            aria-selected={tab === "goals"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="565af83fa2"
          >
            <Target className="size-5" strokeWidth={2.2} data-oid="7e9474d5a5" />
            Goals
          </button>
          <button
            type="button"
            onClick={() => onTab("ranks")}
            aria-selected={tab === "ranks"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="39ebeb0626"
          >
            <Trophy className="size-5" strokeWidth={2.2} data-oid="d89d74e2ec" />
            Ranks
          </button>
        </div>
        <button
          type="button"
          onClick={onAdd}
          aria-label="Add"
          aria-expanded={adding}
          className="flex size-[60px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-haldi to-primary text-primary-foreground shadow-[0_14px_30px_-10px_var(--primary)] transition-transform active:scale-95 aria-expanded:rotate-45" data-oid="7635e2bd6c"
        >
          <Plus className="size-7" strokeWidth={2.6} data-oid="1d5457f4ea" />
        </button>
      </div>
    </nav>
  )
}
`,Ve=`import { useEffect, useRef, useState } from "react"
import { useAuth } from "../lib/auth"
import { useCarbon, type Entry } from "../lib/carbon"
import { usePoints, type PointsSnapshot } from "../lib/points"
import { supabase } from "../lib/supabase"
import { useOnline } from "../lib/useOnline"

export type SyncState = "off" | "loading" | "saving" | "saved" | "error" | "offline"

/**
 * Keeps the signed-in user's logs and challenge points in the Supabase \`user_data\` table.
 * Loads once after sign-in, then saves changes (debounced).
 */
export function useCloudSync() {
  const { user } = useAuth()
  const { entries, replaceEntries } = useCarbon()
  const { saved, restore } = usePoints()
  const [state, setState] = useState<SyncState>("off")
  const online = useOnline()
  const loadedFor = useRef<string | null>(null)

  const cloudUser = supabase && user && !user.guest ? user : null

  useEffect(() => {
    if (!cloudUser || !supabase) {
      loadedFor.current = null
      setState("off")
      return
    }
    if (loadedFor.current === cloudUser.id) return
    if (!online) {
      setState("offline")
      return
    }
    setState("loading")
    supabase
      .from("user_data")
      .select("entries, points")
      .eq("user_id", cloudUser.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) {
          setState("error")
          return
        }
        if (data) {
          if (Array.isArray(data.entries)) replaceEntries(data.entries as Entry[])
          if (data.points) restore(data.points as PointsSnapshot)
        }
        loadedFor.current = cloudUser.id
        setState("saved")
      })
  }, [cloudUser, replaceEntries, restore, online])

  useEffect(() => {
    if (!cloudUser || !supabase || loadedFor.current !== cloudUser.id) return
    if (!online) {
      // Changes stay on the device and are uploaded as soon as the connection is back.
      setState("offline")
      return
    }
    setState("saving")
    const t = setTimeout(() => {
      supabase!
        .from("user_data")
        .upsert({ user_id: cloudUser.id, entries, points: saved, updated_at: new Date().toISOString() })
        .then(({ error }) => setState(error ? "error" : "saved"))
    }, 1200)
    return () => clearTimeout(t)
  }, [entries, saved, cloudUser, online])

  return state
}
`,$e=`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');
@import 'tailwindcss';
@import 'tw-animate-css';

/* v4 scans source text, not the module graph. The CSS file lives at
   apps/vite/client/global.css (client/ -> vite/ -> apps/ -> root), so
   packages/ui/src is three levels up. Without this, @vibe/ui classes drop. */
@source '../../../packages/ui/src';

@custom-variant dark (&:is(.dark *));

:root {
  --background: hsl(150 28% 96%);
  --mint: hsl(150 60% 93%);
  --saffron: hsl(154 74% 38%);
  --haldi: hsl(84 78% 50%);
  --brass: hsl(38 55% 72%);
  --foreground: hsl(200 28% 9%);
  --card: hsl(0 0% 100% / 0.62);
  --card-foreground: hsl(200 28% 9%);
  --popover: hsl(0 0% 100%);
  --popover-foreground: hsl(200 28% 9%);
  --primary: hsl(154 74% 40%);
  --primary-foreground: hsl(0 0% 100%);
  --secondary: hsl(46 100% 62%);
  --secondary-foreground: hsl(245 25% 10%);
  --muted: hsl(160 18% 92%);
  --muted-foreground: hsl(200 10% 42%);
  --accent: hsl(12 100% 63%);
  --accent-foreground: hsl(245 25% 10%);
  --destructive: hsl(0 84% 58%);
  --destructive-foreground: hsl(0 0% 100%);
  --border: hsl(160 16% 86%);
  --input: hsl(160 16% 86%);
  --ring: hsl(142 72% 40%);
  --success: hsl(142 72% 48%);
  --success-foreground: hsl(245 25% 10%);
  --warning: hsl(38 92% 50%);
  --warning-foreground: hsl(0 0% 10%);
  --info: hsl(198 95% 60%);
  --info-foreground: hsl(245 25% 10%);
  --sky: hsl(206 90% 62%);
  --coral: hsl(6 88% 64%);
  --sun: hsl(36 96% 58%);
  --grape: hsl(262 80% 70%);
  --chart-1: hsl(198 95% 66%);
  --chart-2: hsl(12 100% 63%);
  --chart-3: hsl(46 100% 62%);
  --chart-4: hsl(262 90% 74%);
  --chart-5: hsl(142 72% 48%);
  --radius: 1.25rem;
}

@theme inline {
  --font-sans: 'Manrope', ui-sans-serif, sans-serif;
  --font-display: 'Sora', ui-sans-serif, sans-serif;

  /* Glass depth: a bright inner top edge plus a soft, tinted drop shadow. */
  --shadow-pop: inset 0 1px 0 0 rgb(255 255 255 / 0.9), 0 0 0 1px rgb(255 255 255 / 0.55), 0 12px 32px -14px rgb(12 70 48 / 0.22);
  --shadow-pop-sm: inset 0 1px 0 0 rgb(255 255 255 / 0.9), 0 0 0 1px rgb(255 255 255 / 0.5), 0 4px 14px -8px rgb(12 70 48 / 0.2);
  --shadow-pop-lg: inset 0 1px 0 0 rgb(255 255 255 / 0.9), 0 0 0 1px rgb(255 255 255 / 0.55), 0 24px 56px -20px rgb(12 70 48 / 0.32);

  --color-sky: var(--sky);
  --color-mint: var(--mint);
  --color-saffron: var(--saffron);
  --color-haldi: var(--haldi);
  --color-brass: var(--brass);
  --color-coral: var(--coral);
  --color-sun: var(--sun);
  --color-grape: var(--grape);

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);

  --animate-accordion-down: accordion-down 0.2s ease-out;
  --animate-accordion-up: accordion-up 0.2s ease-out;
  --animate-fade-in: fade-in 0.4s ease-out;
  --animate-shimmer: shimmer 2s linear infinite;
  --animate-sheet-up: sheet-up 0.32s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes accordion-down {
  from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
}
@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); }
  to { height: 0; }
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes shimmer {
  from { background-position: 0 0; }
  to { background-position: -200% 0; }
}
@keyframes scanline {
  0% { transform: translateY(-44px); }
  50% { transform: translateY(44px); }
  100% { transform: translateY(-44px); }
}
@keyframes confetti {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(105vh) rotate(540deg); opacity: 0.8; }
}
@keyframes steam {
  0% { transform: translateY(0) scaleX(1); opacity: 0; }
  20% { opacity: 0.55; }
  100% { transform: translateY(-160px) scaleX(1.8); opacity: 0; }
}
.steam-wisp {
  animation: steam 3.2s ease-out infinite;
  filter: blur(14px);
}
.grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}
@keyframes sheet-up {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

/* Frosted glass for every card surface. */
.bg-card {
  -webkit-backdrop-filter: blur(22px) saturate(1.7);
  backdrop-filter: blur(22px) saturate(1.7);
}

@keyframes aurora {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(6%, 4%, 0) scale(1.12); }
}
.aurora-blob {
  animation: aurora 18s ease-in-out infinite;
  filter: blur(70px);
}

.tech-grid {
  background-image:
    linear-gradient(color-mix(in srgb, var(--foreground) 5%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--foreground) 5%, transparent) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(to bottom, black 0%, transparent 55%);
}
.dot-grid {
  background-image: radial-gradient(color-mix(in srgb, var(--foreground) 4%, transparent) 1.2px, transparent 1.6px);
  background-size: 18px 18px;
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-feature-settings: "rlig" 1, "calt" 1;
    -webkit-tap-highlight-color: transparent;
  }
}
`,Je=`/**
 * Build a path for static files under \`apps/vite/public/\` that works in both:
 * - sandbox preview at \`/\`
 * - published preview at \`/preview/<projectId>/\`
 *
 * Usage:
 *   <img src={assetPath("hero.jpg")} />
 *   <video poster={assetPath("posters/intro.png")} />
 */
export function assetPath(file: string): string {
  const clean = file.replace(/^\\/+/, "");
  return \`\${import.meta.env.BASE_URL}\${clean}\`;
}

`,qe=`import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { supabase, cloudEnabled } from "./supabase"

export type AppUser = { id: string; email: string; name: string; guest?: boolean }

type AuthResult = { ok: true; needsConfirm?: boolean } | { ok: false; error: string }

type AuthCtx = {
  user: AppUser | null
  loading: boolean
  cloud: boolean
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>
  signIn: (email: string, password: string) => Promise<AuthResult>
  continueAsGuest: () => void
  signOut: () => Promise<void>
}

const Ctx = createContext<AuthCtx | null>(null)

/* ---------- Local fallback (used only when Supabase isn't configured) ---------- */

const LOCAL_USERS = "carbonsight:local-users"
const LOCAL_SESSION = "carbonsight:local-session"

type LocalUser = AppUser & { hash: string }

async function hash(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

function readLocalUsers(): LocalUser[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS) ?? "[]") as LocalUser[]
  } catch {
    return []
  }
}

function readLocalSession(): AppUser | null {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION)
    return raw ? (JSON.parse(raw) as AppUser) : null
  } catch {
    return null
  }
}

function saveLocalSession(u: AppUser | null) {
  if (u) localStorage.setItem(LOCAL_SESSION, JSON.stringify(u))
  else localStorage.removeItem(LOCAL_SESSION)
}

/* ---------- Provider ---------- */

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const local = readLocalSession()
    if (!supabase) {
      setUser(local)
      setLoading(false)
      return
    }
    if (local?.guest) setUser(local)
    supabase.auth.getSession().then(({ data }) => {
      const s = data.session
      if (s) setUser({ id: s.user.id, email: s.user.email ?? "", name: (s.user.user_metadata?.name as string) ?? "" })
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) setUser({ id: session.user.id, email: session.user.email ?? "", name: (session.user.user_metadata?.name as string) ?? "" })
      else setUser((u) => (u?.guest ? u : null))
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const signUp = useCallback(async (name: string, email: string, password: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase()
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({ email: cleanEmail, password, options: { data: { name: name.trim() } } })
      if (error) return { ok: false, error: error.message }
      if (data.user && data.session) {
        await supabase.from("profiles").upsert({ id: data.user.id, name: name.trim() })
      }
      return { ok: true, needsConfirm: !data.session }
    }
    const users = readLocalUsers()
    if (users.some((u) => u.email === cleanEmail)) return { ok: false, error: "An account with this email already exists. Sign in instead." }
    const u: LocalUser = { id: crypto.randomUUID(), email: cleanEmail, name: name.trim(), hash: await hash(password) }
    localStorage.setItem(LOCAL_USERS, JSON.stringify([...users, u]))
    const session = { id: u.id, email: u.email, name: u.name }
    saveLocalSession(session)
    setUser(session)
    return { ok: true }
  }, [])

  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase()
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password })
      if (error) return { ok: false, error: error.message }
      saveLocalSession(null)
      return { ok: true }
    }
    const found = readLocalUsers().find((u) => u.email === cleanEmail)
    if (!found || found.hash !== (await hash(password))) return { ok: false, error: "That email and password don't match." }
    const session = { id: found.id, email: found.email, name: found.name }
    saveLocalSession(session)
    setUser(session)
    return { ok: true }
  }, [])

  const continueAsGuest = useCallback(() => {
    const guest = { id: "guest", email: "", name: "Guest", guest: true }
    saveLocalSession(guest)
    setUser(guest)
  }, [])

  const signOut = useCallback(async () => {
    saveLocalSession(null)
    if (supabase) await supabase.auth.signOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, loading, cloud: cloudEnabled, signUp, signIn, continueAsGuest, signOut }),
    [user, loading, signUp, signIn, continueAsGuest, signOut],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}
`,Xe=`import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { INDIA_FOODS, type IndiaCategory } from "./indiaFoods"

export type CategoryId = "travel" | "food" | "energy" | "stuff"

export type Activity = {
  id: string
  categoryId: CategoryId
  label: string
  unit: string
  factor: number
  defaultAmount: number
  step: number
  max: number
  green?: boolean
  hidden?: boolean
  group?: IndiaCategory
  serving?: string
}

export type Entry = {
  id: string
  date: string
  activityId: string
  amount: number
  kg: number
  createdAt: number
  label?: string
}

export const DAILY_BUDGET = 8
export const GLOBAL_AVG_DAILY = 12.9

export const CATEGORIES: { id: CategoryId; label: string; swatch: string }[] = [
  { id: "travel", label: "Travel", swatch: "bg-sky" },
  { id: "food", label: "Food", swatch: "bg-coral" },
  { id: "energy", label: "Energy", swatch: "bg-sun" },
  { id: "stuff", label: "Stuff", swatch: "bg-grape" },
]

export type Aisle = "grocery" | "drinks" | "wardrobe" | "tech"
export type Grade = "A" | "B" | "C" | "D" | "E"

export type Product = {
  id: string
  name: string
  detail: string
  aisle: Aisle
  kg: number
  grade: Grade
  why: string
  swapId?: string
}

export const AISLES: { id: Aisle; label: string }[] = [
  { id: "grocery", label: "Grocery" },
  { id: "drinks", label: "Drinks" },
  { id: "wardrobe", label: "Wardrobe" },
  { id: "tech", label: "Tech" },
]

export const PRODUCTS: Product[] = [
  { id: "p-beefburger", name: "Beef burger patties", detail: "2 × 150 g pack", aisle: "grocery", kg: 9.0, grade: "E", why: "Cattle methane and cleared pasture make beef the heaviest thing in most carts.", swapId: "p-beanburger" },
  { id: "p-beanburger", name: "Black bean burgers", detail: "2 × 150 g pack", aisle: "grocery", kg: 0.8, grade: "A", why: "Beans fix their own nitrogen, so they need little fertiliser and almost no land." },
  { id: "p-cheddar", name: "Cheddar block", detail: "400 g", aisle: "grocery", kg: 9.5, grade: "E", why: "It takes about 10 litres of milk to make 1 kg of cheese.", swapId: "p-hummus" },
  { id: "p-hummus", name: "Hummus tub", detail: "400 g", aisle: "grocery", kg: 0.6, grade: "A", why: "Chickpeas plus olive oil is a light-footprint spread." },
  { id: "p-airberries", name: "Air-freighted berries", detail: "250 g punnet", aisle: "grocery", kg: 2.8, grade: "D", why: "Flying fresh fruit across the world multiplies its footprint.", swapId: "p-frozenberries" },
  { id: "p-frozenberries", name: "Frozen local berries", detail: "250 g bag", aisle: "grocery", kg: 0.3, grade: "A", why: "Shipped cold by road, with no wasted punnets." },
  { id: "p-dairymilk", name: "Dairy milk", detail: "1 litre", aisle: "drinks", kg: 3.2, grade: "D", why: "Cows plus their feed crops add up fast.", swapId: "p-oatmilk" },
  { id: "p-oatmilk", name: "Oat milk", detail: "1 litre", aisle: "drinks", kg: 0.9, grade: "A", why: "Oats need roughly a tenth of the land that dairy milk does." },
  { id: "p-bottledwater", name: "Bottled water 6-pack", detail: "6 × 500 ml", aisle: "drinks", kg: 0.5, grade: "C", why: "Making the plastic and trucking it around is the whole footprint.", swapId: "p-tapwater" },
  { id: "p-tapwater", name: "Refilled tap water", detail: "3 litres", aisle: "drinks", kg: 0.01, grade: "A", why: "Basically zero. Just bring the bottle." },
  { id: "p-tee", name: "New cotton tee", detail: "1 shirt", aisle: "wardrobe", kg: 7.0, grade: "C", why: "Growing cotton is thirsty work, and dyeing it is energy-hungry.", swapId: "p-thrifttee" },
  { id: "p-thrifttee", name: "Thrifted tee", detail: "1 shirt", aisle: "wardrobe", kg: 0.5, grade: "A", why: "It already exists. Only the wash and the trip home count." },
  { id: "p-jeans", name: "New denim jeans", detail: "1 pair", aisle: "wardrobe", kg: 33, grade: "E", why: "Denim is heavy cotton plus a lot of washing and finishing.", swapId: "p-thriftjeans" },
  { id: "p-thriftjeans", name: "Secondhand jeans", detail: "1 pair", aisle: "wardrobe", kg: 1.5, grade: "A", why: "Vintage denim fits better anyway." },
  { id: "p-phone", name: "New smartphone", detail: "128 GB", aisle: "tech", kg: 70, grade: "E", why: "About 80% of a phone's lifetime emissions come from making it.", swapId: "p-refurbphone" },
  { id: "p-refurbphone", name: "Refurbished smartphone", detail: "128 GB", aisle: "tech", kg: 14, grade: "B", why: "A new battery and screen, with no new chips mined." },
  { id: "p-laptop", name: "New laptop", detail: "14 inch", aisle: "tech", kg: 250, grade: "E", why: "The chips, screen and aluminium are carbon-heavy to produce.", swapId: "p-refurblaptop" },
  { id: "p-refurblaptop", name: "Refurbished laptop", detail: "14 inch", aisle: "tech", kg: 45, grade: "B", why: "Same machine, a second life, about 80% less carbon." },
]

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]))

const BASE_ACTIVITIES: Activity[] = [
  { id: "car", categoryId: "travel", label: "Car ride", unit: "km", factor: 0.17, defaultAmount: 10, step: 5, max: 400 },
  { id: "bus", categoryId: "travel", label: "Bus", unit: "km", factor: 0.09, defaultAmount: 10, step: 5, max: 200 },
  { id: "train", categoryId: "travel", label: "Train", unit: "km", factor: 0.04, defaultAmount: 20, step: 5, max: 800 },
  { id: "bike", categoryId: "travel", label: "Bike or walk", unit: "km", factor: 0, defaultAmount: 5, step: 1, max: 100, green: true },
  { id: "flight", categoryId: "travel", label: "Flight", unit: "km", factor: 0.25, defaultAmount: 500, step: 100, max: 12000 },
  { id: "beef", categoryId: "food", label: "Beef meal", unit: "meal", factor: 7, defaultAmount: 1, step: 1, max: 5, hidden: true },
  { id: "chicken", categoryId: "food", label: "Chicken or fish", unit: "meal", factor: 1.8, defaultAmount: 1, step: 1, max: 5, hidden: true },
  { id: "veggie", categoryId: "food", label: "Veggie meal", unit: "meal", factor: 0.9, defaultAmount: 1, step: 1, max: 5, green: true, hidden: true },
  { id: "vegan", categoryId: "food", label: "Vegan meal", unit: "meal", factor: 0.5, defaultAmount: 1, step: 1, max: 5, green: true, hidden: true },
  { id: "electricity", categoryId: "energy", label: "Electricity", unit: "kWh", factor: 0.4, defaultAmount: 5, step: 1, max: 60 },
  { id: "heating", categoryId: "energy", label: "Gas heating", unit: "hr", factor: 1.1, defaultAmount: 2, step: 1, max: 24 },
  { id: "shower", categoryId: "energy", label: "Hot shower", unit: "10 min", factor: 0.6, defaultAmount: 1, step: 1, max: 6 },
  { id: "clothing", categoryId: "stuff", label: "New clothes", unit: "item", factor: 10, defaultAmount: 1, step: 1, max: 10 },
  { id: "gadget", categoryId: "stuff", label: "New gadget", unit: "item", factor: 60, defaultAmount: 1, step: 1, max: 5 },
  { id: "secondhand", categoryId: "stuff", label: "Secondhand find", unit: "item", factor: 1, defaultAmount: 1, step: 1, max: 10, green: true },
  { id: "parcel", categoryId: "stuff", label: "Delivery parcel", unit: "parcel", factor: 0.5, defaultAmount: 1, step: 1, max: 10 },
]

export const ACTIVITIES: Activity[] = [
  ...BASE_ACTIVITIES,
  { id: "scan", categoryId: "food", label: "Scanned product", unit: "kg CO₂e", factor: 1, defaultAmount: 1, step: 0.1, max: 500, hidden: true },
  { id: "scan-stuff", categoryId: "stuff", label: "Scanned product", unit: "kg CO₂e", factor: 1, defaultAmount: 1, step: 0.1, max: 10000, hidden: true },
  ...PRODUCTS.map((p) => ({
    id: p.id,
    categoryId: (p.aisle === "grocery" || p.aisle === "drinks" ? "food" : "stuff") as CategoryId,
    label: p.name,
    unit: "item",
    factor: p.kg,
    defaultAmount: 1,
    step: 1,
    max: 10,
    green: p.grade === "A",
    hidden: true,
  })),
  ...INDIA_FOODS.map((f) => ({
    id: f.id,
    categoryId: "food" as CategoryId,
    label: f.name,
    unit: "serving",
    factor: f.kg,
    defaultAmount: 1,
    step: 1,
    max: 10,
    green: f.kg < 0.4,
    group: f.category,
    serving: f.serving,
  })),
]

export const ACTIVITY_MAP: Record<string, Activity> = Object.fromEntries(ACTIVITIES.map((a) => [a.id, a]))

export function dayKey(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return \`\${y}-\${m}-\${day}\`
}

export function todayKey() {
  return dayKey(new Date())
}

export function shiftDay(offset: number) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return dayKey(d)
}

export function lastNDays(n: number) {
  return Array.from({ length: n }, (_, i) => shiftDay(i - (n - 1)))
}

export function formatKg(n: number) {
  if (n === 0) return "0"
  if (n < 1) return n.toFixed(2)
  return n < 10 ? n.toFixed(1) : String(Math.round(n))
}

export function totalForDay(entries: Entry[], key: string) {
  return entries.filter((e) => e.date === key).reduce((s, e) => s + e.kg, 0)
}

export function categoryTotals(entries: Entry[]) {
  const totals: Record<CategoryId, number> = { travel: 0, food: 0, energy: 0, stuff: 0 }
  for (const e of entries) {
    const a = ACTIVITY_MAP[e.activityId]
    if (a) totals[a.categoryId] += e.kg
  }
  return totals
}

export function computeStreak(entries: Entry[], budget: number) {
  let streak = 0
  const today = todayKey()
  const todayEntries = entries.filter((e) => e.date === today)
  if (todayEntries.length > 0 && totalForDay(entries, today) <= budget) streak = 1
  for (let i = 1; i < 365; i++) {
    const key = shiftDay(-i)
    const has = entries.some((e) => e.date === key)
    if (!has || totalForDay(entries, key) > budget) break
    streak++
  }
  return streak
}

let counter = 0
function makeEntry(date: string, activityId: string, amount: number, label?: string): Entry {
  const a = ACTIVITY_MAP[activityId]
  counter++
  return {
    id: \`\${date}-\${activityId}-\${counter}-\${Math.random().toString(36).slice(2, 7)}\`,
    date,
    activityId,
    amount,
    kg: +(a.factor * amount).toFixed(2),
    createdAt: Date.now() + counter,
    label,
  }
}

function seed(): Entry[] {
  const plan: [number, string, number][] = [
    [-6, "car", 30], [-6, "in-chicken-biryani", 1], [-6, "in-roti-chapati", 2], [-6, "electricity", 6],
    [-5, "bus", 15], [-5, "in-idli-with-chutney", 1], [-5, "in-dal-tadka", 1], [-5, "electricity", 5],
    [-4, "car", 20], [-4, "in-masala-dosa", 1], [-4, "in-paneer-butter-masala", 1], [-4, "electricity", 6],
    [-3, "bike", 8], [-3, "in-poha-cooked", 1], [-3, "in-rajma-masala", 1], [-3, "electricity", 5], [-3, "shower", 1],
    [-2, "train", 40], [-2, "in-upma", 1], [-2, "in-chole-chana-masala", 1], [-2, "in-masala-chai-with-milk", 2], [-2, "electricity", 5],
    [-1, "car", 12], [-1, "in-aloo-paratha", 2], [-1, "in-khichdi", 1], [-1, "electricity", 6], [-1, "secondhand", 1],
    [0, "bike", 5], [0, "in-masala-chai-with-milk", 1], [0, "in-poha-cooked", 1], [0, "electricity", 4],
  ]
  return plan.map(([offset, id, amount]) => makeEntry(shiftDay(offset), id, amount))
}

const STORAGE_KEY = "carbonsight:v2"

function load(): Entry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Entry[]
  } catch {
    /* ignore */
  }
  return seed()
}

type CarbonCtx = {
  entries: Entry[]
  budget: number
  streak: number
  addEntry: (activityId: string, amount: number, label?: string) => void
  removeEntry: (id: string) => void
  replaceEntries: (list: Entry[]) => void
}

const Ctx = createContext<CarbonCtx | null>(null)

export function CarbonProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      /* ignore */
    }
  }, [entries])

  const addEntry = useCallback((activityId: string, amount: number, label?: string) => {
    setEntries((prev) => [...prev, makeEntry(todayKey(), activityId, amount, label)])
  }, [])

  const removeEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const replaceEntries = useCallback((list: Entry[]) => setEntries(list), [])

  const value = useMemo(
    () => ({ entries, budget: DAILY_BUDGET, streak: computeStreak(entries, DAILY_BUDGET), addEntry, removeEntry, replaceEntries }),
    [entries, addEntry, removeEntry, replaceEntries],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCarbon() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useCarbon must be used inside CarbonProvider")
  return ctx
}
`,Qe=`import type { MobileNet } from "@tensorflow-models/mobilenet"
import { GENERIC_FOOTPRINT, footprintFor, prettyLabel } from "./footprints"
import { matchIndiaFood } from "./indiaFoods"
import { impactFor, type ScanResult } from "./scan"

let modelPromise: Promise<MobileNet> | null = null

const MODEL_KEY = "indexeddb://carbonsight-mobilenet-v2"
const MODEL_FLAG = "carbonsight:model-saved"

/**
 * Loads the MobileNet vision model once. The first time it downloads (~14 MB) and saves a copy
 * to IndexedDB, so the AI keeps working with no internet afterwards.
 */
export function loadModel() {
  if (!modelPromise) {
    modelPromise = (async () => {
      const tf = await import("@tensorflow/tfjs")
      await tf.ready()
      const mobilenet = await import("@tensorflow-models/mobilenet")
      if (localStorage.getItem(MODEL_FLAG)) {
        try {
          return await mobilenet.load({ version: 2, alpha: 1.0, modelUrl: MODEL_KEY })
        } catch {
          localStorage.removeItem(MODEL_FLAG)
        }
      }
      const model = await mobilenet.load({ version: 2, alpha: 1.0 })
      try {
        const graph = (model as unknown as { model?: { save: (url: string) => Promise<unknown> } }).model
        if (graph) {
          await graph.save(MODEL_KEY)
          localStorage.setItem(MODEL_FLAG, "1")
        }
      } catch {
        /* storage full or unavailable: the service worker cache still helps */
      }
      return model
    })()
    modelPromise.catch(() => {
      modelPromise = null
    })
  }
  return modelPromise
}

export function modelSavedOffline() {
  return Boolean(localStorage.getItem(MODEL_FLAG))
}

function toResult(label: string, probability: number, image?: string): ScanResult {
  const name = prettyLabel(label)
  const india = matchIndiaFood(label)
  const fp = footprintFor(label)
  const kg = fp?.kg ?? india?.kg ?? GENERIC_FOOTPRINT.kg
  return {
    code: \`ai-\${label}\`,
    name,
    brand: fp ? \`\${fp.kind} · \${fp.name}\` : india ? \`Food · \${india.name}\` : "General product",
    image,
    kg,
    reported: false,
    impact: impactFor(kg),
    scannedAt: Date.now(),
    source: "ai",
    kind: fp?.kind ?? (india ? "Food" : "General"),
    serving: fp?.unit ?? india?.serving ?? GENERIC_FOOTPRINT.unit,
    confidence: probability,
    tip: fp?.tip,
    database: "On-device AI",
  }
}

/** Identifies what's in the frame and returns the best guess plus alternatives. */
export async function detectProduct(source: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement, image?: string): Promise<ScanResult> {
  const model = await loadModel()
  const preds = await model.classify(source, 5)
  if (!preds.length) throw new Error("nothing detected")
  const results = preds.map((p) => toResult(p.className, p.probability, image))
  // Prefer the first guess we have a real footprint for, if it's reasonably likely.
  const best = results.find((r, i) => r.brand !== "General product" && preds[i].probability > preds[0].probability * 0.35) ?? results[0]
  const alternatives = results.filter((r) => r !== best)
  return { ...best, alternatives: [best, ...alternatives] }
}

/** Grabs the current video frame as a small JPEG for the result card. */
export function snapshot(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas")
  const w = 480
  const h = Math.round((video.videoHeight / Math.max(video.videoWidth, 1)) * w) || 480
  canvas.width = w
  canvas.height = h
  canvas.getContext("2d")?.drawImage(video, 0, 0, w, h)
  return canvas.toDataURL("image/jpeg", 0.8)
}
`,et=`/**
 * Footprint library for any everyday product — used by AI photo detection and by
 * barcode lookups outside food. Values are rough cradle-to-shelf averages (kg CO₂e per item)
 * compiled from public lifecycle studies. Order matters: the first match wins.
 */

export type ProductKind = "Food" | "Drinks" | "Electronics" | "Clothing" | "Home" | "Beauty" | "Transport" | "Toys & leisure" | "Packaging" | "General"

export type Footprint = { name: string; kg: number; kind: ProductKind; unit: string; tip?: string }

type Row = [RegExp, string, number, ProductKind, string, string?]

const ROWS: Row[] = [
  // Electronics
  [/laptop|notebook|macbook/, "Laptop", 250, "Electronics", "per device", "A refurbished laptop cuts this by about 80%."],
  [/cellular|cell phone|smartphone|iphone|mobile phone|galaxy/, "Smartphone", 70, "Electronics", "per device", "Keeping a phone one extra year saves around 20 kg."],
  [/tablet|ipad/, "Tablet", 100, "Electronics", "per device"],
  [/television|\\btv\\b|monitor|\\bscreen/, "TV / monitor", 350, "Electronics", "per device", "Most of a screen's footprint comes from making it."],
  [/desktop computer|desktop pc/, "Desktop computer", 400, "Electronics", "per device"],
  [/computer keyboard|keyboard|typewriter/, "Keyboard", 20, "Electronics", "per item"],
  [/mouse/, "Computer mouse", 8, "Electronics", "per item"],
  [/headphone|earphone|earbud|headset/, "Headphones", 12, "Electronics", "per item"],
  [/ipod|speaker|loudspeaker/, "Speaker", 25, "Electronics", "per item"],
  [/watch|smartwatch/, "Watch", 10, "Electronics", "per item"],
  [/remote control|joystick|game controller/, "Remote / controller", 6, "Electronics", "per item"],
  [/camera|reflex|polaroid/, "Camera", 60, "Electronics", "per device"],
  [/printer|photocopier/, "Printer", 90, "Electronics", "per device"],
  [/hard disc|hard drive|ssd|usb/, "Storage drive", 15, "Electronics", "per item"],
  [/charger|power bank|battery/, "Charger / battery", 5, "Electronics", "per item"],
  [/microwave/, "Microwave", 110, "Home", "per appliance"],
  [/refrigerator|fridge/, "Refrigerator", 350, "Home", "per appliance"],
  [/washer|washing machine|dishwasher/, "Washing machine", 280, "Home", "per appliance"],
  [/toaster|waffle iron|iron\\b|hair dryer|hand blower/, "Small appliance", 20, "Home", "per appliance"],
  [/vacuum/, "Vacuum cleaner", 60, "Home", "per appliance"],
  [/fan\\b|electric fan|space heater|air condition/, "Fan / heater", 45, "Home", "per appliance"],
  [/espresso maker|coffeemaker|coffee maker/, "Coffee maker", 35, "Home", "per appliance"],
  // Clothing
  [/jean|denim/, "Denim jeans", 33, "Clothing", "per item", "Secondhand jeans skip almost all of this."],
  [/jersey|t-shirt|tee shirt|\\btee\\b|\\bshirt/, "T-shirt", 7, "Clothing", "per item"],
  [/sweatshirt|hoodie|cardigan|sweater|jumper/, "Sweater", 18, "Clothing", "per item"],
  [/jacket|trench coat|fur coat|coat|parka|kimono/, "Jacket", 30, "Clothing", "per item"],
  [/dress|gown|saree|sari|kurta|abaya/, "Dress", 20, "Clothing", "per item"],
  [/running shoe|sneaker|trainer|shoe|boot|loafer|clog|sandal|slipper/, "Shoes", 14, "Clothing", "per pair"],
  [/sock|stocking/, "Socks", 2, "Clothing", "per pair"],
  [/backpack|\\bbag\\b|handbag|purse|wallet|suitcase/, "Bag", 12, "Clothing", "per item"],
  [/sunglass|spectacles|glasses/, "Glasses", 5, "Clothing", "per item"],
  [/\\bcap\\b|\\bhat\\b|cowboy hat|sombrero|bonnet|helmet/, "Hat / cap", 4, "Clothing", "per item"],
  [/wool|scarf|stole|tie\\b|bow tie/, "Scarf / accessory", 6, "Clothing", "per item"],
  // Beauty
  [/lipstick|lip balm|makeup|mascara|face powder/, "Makeup", 1, "Beauty", "per item"],
  [/lotion|face cream|skin cream|moisturi|sunscreen/, "Skin cream", 1.2, "Beauty", "per bottle"],
  [/shampoo|conditioner|soap|body wash|shower gel/, "Shampoo / soap", 0.8, "Beauty", "per bottle"],
  [/perfume|cologne|deodorant/, "Perfume / deo", 1.5, "Beauty", "per bottle"],
  [/toothbrush|toothpaste/, "Toothbrush / paste", 0.4, "Beauty", "per item"],
  // Home
  [/sofa|studio couch|couch/, "Sofa", 90, "Home", "per item"],
  [/chair|rocking chair|folding chair|throne/, "Chair", 40, "Home", "per item"],
  [/\\btable\\b|desk|dining table/, "Table / desk", 55, "Home", "per item"],
  [/bed|quilt|mattress/, "Bed / mattress", 120, "Home", "per item"],
  [/lamp|lampshade|candle/, "Lamp", 20, "Home", "per item"],
  [/pillow|cushion|blanket|towel/, "Textile", 6, "Home", "per item"],
  [/flowerpot|pot plant|houseplant|daisy|flower/, "Plant", 1, "Home", "per item"],
  [/\\bpot\\b|frying pan|wok|caldron|dutch oven|saucepan|pressure cooker/, "Cookware", 12, "Home", "per item"],
  [/plate|bowl|cup|mug|teapot|pitcher|vase/, "Crockery", 1, "Home", "per item"],
  [/spoon|spatula|ladle|knife|cleaver/, "Utensil", 0.5, "Home", "per item"],
  [/book|notebook paper|binder|envelope|comic/, "Book / paper", 1.5, "Toys & leisure", "per item"],
  [/pen\\b|ballpoint|pencil|fountain pen|crayon/, "Pen / pencil", 0.1, "Toys & leisure", "per item"],
  [/teddy|toy|doll|puzzle|lego|balloon/, "Toy", 5, "Toys & leisure", "per item"],
  [/ball\\b|racket|tennis|soccer|football|basketball|cricket|dumbbell/, "Sports gear", 4, "Toys & leisure", "per item"],
  [/guitar|violin|piano|drum|flute|harmonica/, "Instrument", 30, "Toys & leisure", "per item"],
  // Transport
  [/bicycle|mountain bike|bike/, "Bicycle", 100, "Transport", "per vehicle", "Over its life, a bike repays this in a few months of car-free trips."],
  [/scooter|moped|motor scooter|motorcycle/, "Scooter / motorbike", 1500, "Transport", "per vehicle"],
  [/sports car|convertible|cab|minivan|jeep|limousine|car\\b|pickup|station wagon|racer/, "Car", 7000, "Transport", "per vehicle (manufacturing)"],
  // Packaging & bottles
  [/water bottle|water jug|plastic bottle|pop bottle|soda/, "Plastic bottle", 0.3, "Packaging", "per bottle", "A refill bottle pays back after about 20 uses."],
  [/wine bottle|beer bottle|beer glass|red wine|goblet/, "Glass bottle drink", 1.2, "Drinks", "per bottle"],
  [/can\\b|tin can|beer can/, "Canned drink", 0.35, "Drinks", "per can"],
  [/plastic bag|shopping bag/, "Plastic bag", 0.05, "Packaging", "per bag"],
  [/carton|box|crate|packet/, "Cardboard box", 0.4, "Packaging", "per box"],
  // Food & drink
  [/cheeseburger|hamburger|burger/, "Burger", 3.5, "Food", "per item", "A veggie burger is about 80% lighter."],
  [/hotdog|hot dog|sausage/, "Hot dog", 1.6, "Food", "per item"],
  [/pizza/, "Pizza", 2.5, "Food", "per pizza"],
  [/steak|beef|meat loaf/, "Beef dish", 7, "Food", "per serving"],
  [/chicken|drumstick/, "Chicken dish", 1.8, "Food", "per serving"],
  [/fish|salmon|tuna|lobster|crab|shrimp|prawn/, "Seafood", 2.5, "Food", "per serving"],
  [/cheese/, "Cheese", 2.4, "Food", "per 200 g"],
  [/ice cream|ice lolly|gelato/, "Ice cream", 0.4, "Food", "per cup"],
  [/chocolate|candy|confectionery/, "Chocolate", 0.9, "Food", "per bar"],
  [/espresso|coffee|cappuccino|latte/, "Coffee", 0.3, "Drinks", "per cup"],
  [/milk|yogurt|curd/, "Dairy", 1.4, "Food", "per 500 ml"],
  [/bagel|pretzel|bread|loaf|baguette|croissant|french loaf/, "Bread", 0.6, "Food", "per loaf"],
  [/cake|trifle|cookie|biscuit|muffin|dessert/, "Baked sweet", 0.8, "Food", "per item"],
  [/egg\\b|eggs/, "Eggs", 1.4, "Food", "per 6 eggs"],
  [/rice|noodle|pasta|carbonara|spaghetti|ramen/, "Rice / noodles", 0.6, "Food", "per serving"],
  [/banana|orange|lemon|apple|pineapple|strawberry|fig|pomegranate|jackfruit|custard apple|mango|grape/, "Fruit", 0.2, "Food", "per item"],
  [/broccoli|cauliflower|cabbage|zucchini|cucumber|mushroom|bell pepper|artichoke|squash|corn|potato|tomato|carrot/, "Vegetables", 0.3, "Food", "per item"],
  [/soup|consomme|hot pot|stew|curry/, "Soup / curry", 0.6, "Food", "per bowl"],
  [/salad|guacamole/, "Salad", 0.4, "Food", "per bowl"],
  [/juice|smoothie|tea\\b/, "Juice / tea", 0.3, "Drinks", "per glass"],
]

const FOOTPRINTS = ROWS.map(([match, name, kg, kind, unit, tip]) => ({ match, footprint: { name, kg, kind, unit, tip } }))

export function footprintFor(text: string): Footprint | undefined {
  const t = text.toLowerCase()
  return FOOTPRINTS.find((f) => f.match.test(t))?.footprint
}

export const GENERIC_FOOTPRINT: Footprint = { name: "General product", kg: 5, kind: "General", unit: "per item" }

export function prettyLabel(label: string) {
  const first = label.split(",")[0].trim()
  return first.charAt(0).toUpperCase() + first.slice(1)
}
`,tt=`/**
 * CarbonSight Indian food & market database.
 * Values are rough per-serving estimates (kg CO₂e) built from published lifecycle averages
 * for the main ingredients. They are for awareness, not certification.
 */

export type IndiaCategory =
  | "Staples & grains"
  | "Dals & curries"
  | "Breads"
  | "Rice dishes"
  | "Breakfast"
  | "Street food"
  | "Non-veg"
  | "Dairy"
  | "Sweets"
  | "Packaged snacks"
  | "Drinks"
  | "Fruits & veg"

export const INDIA_CATEGORIES: IndiaCategory[] = [
  "Staples & grains",
  "Dals & curries",
  "Breads",
  "Rice dishes",
  "Breakfast",
  "Street food",
  "Non-veg",
  "Dairy",
  "Sweets",
  "Packaged snacks",
  "Drinks",
  "Fruits & veg",
]

export type IndiaFood = {
  id: string
  name: string
  hindi?: string
  category: IndiaCategory
  serving: string
  kg: number
}

// [name, hindi/alias, category, serving, kg CO₂e per serving]
const RAW: [string, string, IndiaCategory, string, number][] = [
  // Staples & grains
  ["Basmati rice (cooked)", "chawal", "Staples & grains", "1 bowl · 200 g", 0.55],
  ["Sona masoori rice (cooked)", "chawal", "Staples & grains", "1 bowl · 200 g", 0.5],
  ["Brown rice (cooked)", "", "Staples & grains", "1 bowl · 200 g", 0.5],
  ["Atta (whole wheat flour)", "gehun", "Staples & grains", "1 kg pack", 1.4],
  ["Maida (refined flour)", "", "Staples & grains", "1 kg pack", 1.5],
  ["Besan (gram flour)", "", "Staples & grains", "500 g pack", 0.7],
  ["Poha (flattened rice)", "chivda", "Staples & grains", "500 g pack", 1.2],
  ["Sooji / rava", "semolina", "Staples & grains", "500 g pack", 0.75],
  ["Ragi flour", "nachni", "Staples & grains", "500 g pack", 0.5],
  ["Jowar / bajra flour", "millet", "Staples & grains", "500 g pack", 0.45],
  ["Toor dal (raw)", "arhar", "Staples & grains", "1 kg pack", 1.6],
  ["Moong dal (raw)", "", "Staples & grains", "1 kg pack", 1.5],
  ["Chana dal (raw)", "", "Staples & grains", "1 kg pack", 1.3],
  ["Masoor dal (raw)", "red lentil", "Staples & grains", "1 kg pack", 1.4],
  ["Rajma (raw)", "kidney beans", "Staples & grains", "1 kg pack", 1.6],
  ["Kabuli chana (raw)", "chickpeas", "Staples & grains", "1 kg pack", 1.4],
  ["Mustard oil", "sarson tel", "Staples & grains", "1 litre", 3.1],
  ["Sunflower oil", "", "Staples & grains", "1 litre", 3.2],
  ["Palm oil", "", "Staples & grains", "1 litre", 7.3],
  ["Groundnut oil", "moongphali tel", "Staples & grains", "1 litre", 3.5],
  ["Desi ghee", "", "Staples & grains", "500 ml jar", 10.5],
  ["Sugar", "cheeni", "Staples & grains", "1 kg pack", 1.8],
  ["Jaggery", "gur", "Staples & grains", "1 kg pack", 1.4],
  ["Iodised salt", "namak", "Staples & grains", "1 kg pack", 0.2],
  ["Tea leaves (CTC)", "chai patti", "Staples & grains", "250 g pack", 1.9],
  ["Instant coffee", "", "Staples & grains", "100 g jar", 1.7],
  // Dals & curries
  ["Dal tadka", "", "Dals & curries", "1 bowl · 200 g", 0.35],
  ["Dal makhani", "", "Dals & curries", "1 bowl · 200 g", 1.1],
  ["Sambar", "", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Rasam", "", "Dals & curries", "1 bowl · 200 g", 0.15],
  ["Rajma masala", "", "Dals & curries", "1 bowl · 200 g", 0.4],
  ["Chole / chana masala", "", "Dals & curries", "1 bowl · 200 g", 0.4],
  ["Palak paneer", "", "Dals & curries", "1 bowl · 200 g", 1.5],
  ["Paneer butter masala", "", "Dals & curries", "1 bowl · 200 g", 2.1],
  ["Shahi paneer", "", "Dals & curries", "1 bowl · 200 g", 2.0],
  ["Aloo gobi", "", "Dals & curries", "1 bowl · 200 g", 0.25],
  ["Bhindi masala", "okra", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Baingan bharta", "", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Mixed veg curry", "sabzi", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Kadhi pakora", "", "Dals & curries", "1 bowl · 200 g", 0.7],
  ["Malai kofta", "", "Dals & curries", "1 bowl · 200 g", 1.6],
  ["Avial", "", "Dals & curries", "1 bowl · 200 g", 0.35],
  ["Sarson ka saag", "", "Dals & curries", "1 bowl · 200 g", 0.6],
  // Breads
  ["Roti / chapati", "phulka", "Breads", "2 pieces", 0.1],
  ["Ghee roti", "", "Breads", "2 pieces", 0.35],
  ["Paratha (plain)", "", "Breads", "1 piece", 0.2],
  ["Aloo paratha", "", "Breads", "1 piece", 0.3],
  ["Butter naan", "", "Breads", "1 piece", 0.45],
  ["Puri", "", "Breads", "3 pieces", 0.25],
  ["Bhatura", "", "Breads", "1 piece", 0.3],
  ["Bajra / jowar roti", "bhakri", "Breads", "2 pieces", 0.08],
  // Rice dishes
  ["Veg biryani", "", "Rice dishes", "1 plate · 300 g", 0.8],
  ["Chicken biryani", "", "Rice dishes", "1 plate · 300 g", 1.9],
  ["Mutton biryani", "", "Rice dishes", "1 plate · 300 g", 6.8],
  ["Egg biryani", "", "Rice dishes", "1 plate · 300 g", 1.2],
  ["Jeera rice", "", "Rice dishes", "1 bowl · 200 g", 0.6],
  ["Khichdi", "", "Rice dishes", "1 bowl · 250 g", 0.45],
  ["Curd rice", "thayir sadam", "Rice dishes", "1 bowl · 250 g", 0.8],
  ["Lemon rice", "", "Rice dishes", "1 bowl · 200 g", 0.55],
  ["Pulao", "", "Rice dishes", "1 bowl · 250 g", 0.7],
  ["Bisi bele bath", "", "Rice dishes", "1 bowl · 250 g", 0.6],
  // Breakfast
  ["Idli with chutney", "", "Breakfast", "3 pieces", 0.3],
  ["Masala dosa", "", "Breakfast", "1 dosa", 0.45],
  ["Plain dosa", "", "Breakfast", "1 dosa", 0.3],
  ["Medu vada", "", "Breakfast", "2 pieces", 0.3],
  ["Upma", "", "Breakfast", "1 plate · 200 g", 0.3],
  ["Poha (cooked)", "", "Breakfast", "1 plate · 200 g", 0.3],
  ["Uttapam", "", "Breakfast", "1 piece", 0.35],
  ["Besan chilla", "", "Breakfast", "2 pieces", 0.25],
  ["Thepla", "", "Breakfast", "2 pieces", 0.2],
  ["Appam with stew", "", "Breakfast", "2 appams", 0.6],
  ["Puttu with kadala", "", "Breakfast", "1 plate", 0.45],
  ["Egg bhurji", "anda", "Breakfast", "2 eggs", 0.55],
  ["Bread omelette", "", "Breakfast", "1 plate", 0.65],
  // Street food
  ["Samosa", "", "Street food", "1 piece", 0.18],
  ["Vada pav", "", "Street food", "1 piece", 0.2],
  ["Pav bhaji", "", "Street food", "1 plate", 0.75],
  ["Pani puri / golgappa", "puchka", "Street food", "6 pieces", 0.15],
  ["Bhel puri", "", "Street food", "1 plate", 0.15],
  ["Sev puri", "", "Street food", "1 plate", 0.2],
  ["Dahi puri", "", "Street food", "1 plate", 0.4],
  ["Aloo tikki chaat", "", "Street food", "1 plate", 0.35],
  ["Kachori", "", "Street food", "1 piece", 0.2],
  ["Pakora / bhaji", "", "Street food", "1 plate · 6 pcs", 0.25],
  ["Dabeli", "", "Street food", "1 piece", 0.2],
  ["Chole bhature", "", "Street food", "1 plate", 0.75],
  ["Veg momos", "", "Street food", "6 pieces", 0.3],
  ["Chicken momos", "", "Street food", "6 pieces", 0.7],
  ["Veg hakka noodles", "", "Street food", "1 plate", 0.5],
  ["Chicken kathi roll", "", "Street food", "1 roll", 1.1],
  ["Paneer kathi roll", "", "Street food", "1 roll", 0.95],
  ["Masala corn / bhutta", "", "Street food", "1 cup", 0.15],
  // Non-veg
  ["Butter chicken", "murgh makhani", "Non-veg", "1 bowl · 200 g", 2.3],
  ["Chicken curry", "", "Non-veg", "1 bowl · 200 g", 1.6],
  ["Tandoori chicken", "", "Non-veg", "2 pieces · 250 g", 2.2],
  ["Chicken tikka", "", "Non-veg", "6 pieces · 150 g", 1.4],
  ["Mutton rogan josh", "", "Non-veg", "1 bowl · 200 g", 7.5],
  ["Mutton keema", "", "Non-veg", "1 bowl · 200 g", 7.0],
  ["Seekh kebab (mutton)", "", "Non-veg", "2 pieces", 4.2],
  ["Fish curry", "macher jhol", "Non-veg", "1 bowl · 200 g", 1.2],
  ["Fish fry", "", "Non-veg", "1 piece · 150 g", 1.0],
  ["Prawn curry", "jhinga", "Non-veg", "1 bowl · 200 g", 3.0],
  ["Egg curry", "anda curry", "Non-veg", "1 bowl · 2 eggs", 0.65],
  ["Chicken (raw)", "", "Non-veg", "1 kg", 6.9],
  ["Mutton / goat (raw)", "", "Non-veg", "1 kg", 30],
  ["Eggs", "anda", "Non-veg", "6 eggs", 1.4],
  // Dairy
  ["Toned milk", "doodh", "Dairy", "500 ml pouch", 1.4],
  ["Full cream milk", "doodh", "Dairy", "500 ml pouch", 1.6],
  ["Buffalo milk", "", "Dairy", "500 ml", 2.0],
  ["Curd / dahi", "yogurt", "Dairy", "400 g cup", 1.1],
  ["Paneer", "", "Dairy", "200 g pack", 2.6],
  ["Butter", "makhan", "Dairy", "100 g pack", 1.2],
  ["Processed cheese slices", "", "Dairy", "200 g pack", 2.0],
  ["Chaas / buttermilk", "", "Dairy", "1 glass · 250 ml", 0.25],
  ["Sweet lassi", "", "Dairy", "1 glass · 300 ml", 0.85],
  ["Ice cream (frozen dessert)", "", "Dairy", "1 cup · 100 ml", 0.4],
  ["Kulfi", "", "Dairy", "1 stick", 0.45],
  // Sweets
  ["Gulab jamun", "", "Sweets", "2 pieces", 0.4],
  ["Rasgulla", "", "Sweets", "2 pieces", 0.35],
  ["Jalebi", "", "Sweets", "100 g", 0.35],
  ["Kaju katli", "", "Sweets", "4 pieces · 50 g", 0.25],
  ["Besan ladoo", "", "Sweets", "2 pieces", 0.35],
  ["Motichoor ladoo", "", "Sweets", "2 pieces", 0.4],
  ["Gajar ka halwa", "", "Sweets", "1 bowl · 150 g", 0.7],
  ["Kheer", "payasam", "Sweets", "1 bowl · 150 g", 0.65],
  ["Rasmalai", "", "Sweets", "2 pieces", 0.7],
  ["Mysore pak", "", "Sweets", "2 pieces", 0.55],
  ["Sandesh", "", "Sweets", "2 pieces", 0.4],
  ["Peda", "", "Sweets", "2 pieces", 0.4],
  // Packaged snacks
  ["Glucose biscuits", "Parle-G style", "Packaged snacks", "1 pack · 80 g", 0.2],
  ["Cream biscuits", "", "Packaged snacks", "1 pack · 100 g", 0.35],
  ["Marie biscuits", "", "Packaged snacks", "1 pack · 100 g", 0.25],
  ["Instant noodles", "Maggi style", "Packaged snacks", "1 pack · 70 g", 0.3],
  ["Potato chips", "wafers", "Packaged snacks", "1 pack · 50 g", 0.13],
  ["Masala corn puffs", "Kurkure style", "Packaged snacks", "1 pack · 90 g", 0.22],
  ["Aloo bhujia", "namkeen", "Packaged snacks", "200 g pack", 0.55],
  ["Mixture namkeen", "", "Packaged snacks", "200 g pack", 0.6],
  ["Khakhra", "", "Packaged snacks", "200 g pack", 0.4],
  ["Chakli / murukku", "", "Packaged snacks", "200 g pack", 0.6],
  ["Roasted chana", "", "Packaged snacks", "200 g pack", 0.3],
  ["Peanut chikki", "", "Packaged snacks", "100 g bar", 0.3],
  ["Milk chocolate bar", "", "Packaged snacks", "1 bar · 50 g", 0.45],
  ["White bread", "double roti", "Packaged snacks", "400 g loaf", 0.55],
  ["Rusk / toast", "", "Packaged snacks", "300 g pack", 0.5],
  ["Ready-to-eat dal makhani", "", "Packaged snacks", "300 g pouch", 1.4],
  ["Frozen paratha", "", "Packaged snacks", "5 pieces", 0.8],
  ["Pickle / achaar", "", "Packaged snacks", "300 g jar", 0.5],
  ["Papad", "", "Packaged snacks", "200 g pack", 0.35],
  // Drinks
  ["Masala chai with milk", "", "Drinks", "1 cup · 150 ml", 0.15],
  ["Filter coffee", "kaapi", "Drinks", "1 cup · 150 ml", 0.2],
  ["Cold coffee", "", "Drinks", "1 glass · 300 ml", 0.6],
  ["Nimbu pani", "shikanji", "Drinks", "1 glass", 0.05],
  ["Coconut water (tender)", "nariyal pani", "Drinks", "1 coconut", 0.1],
  ["Sugarcane juice", "ganne ka ras", "Drinks", "1 glass", 0.1],
  ["Packaged fruit drink", "mango drink", "Drinks", "600 ml bottle", 0.45],
  ["Cola soft drink", "", "Drinks", "750 ml bottle", 0.4],
  ["Packaged drinking water", "", "Drinks", "1 litre bottle", 0.16],
  ["Badam milk", "", "Drinks", "1 glass · 200 ml", 0.6],
  ["Energy drink", "", "Drinks", "250 ml can", 0.3],
  // Fruits & veg
  ["Banana", "kela", "Fruits & veg", "2 pieces", 0.1],
  ["Alphonso mango", "aam", "Fruits & veg", "1 piece", 0.15],
  ["Apple (Kashmir / Himachal)", "seb", "Fruits & veg", "1 piece", 0.08],
  ["Imported apple", "", "Fruits & veg", "1 piece", 0.25],
  ["Papaya", "", "Fruits & veg", "1 bowl", 0.08],
  ["Guava", "amrood", "Fruits & veg", "1 piece", 0.05],
  ["Grapes", "angoor", "Fruits & veg", "250 g", 0.2],
  ["Onion", "pyaz", "Fruits & veg", "1 kg", 0.35],
  ["Potato", "aloo", "Fruits & veg", "1 kg", 0.3],
  ["Tomato", "tamatar", "Fruits & veg", "1 kg", 0.6],
  ["Leafy greens", "palak, methi", "Fruits & veg", "250 g bunch", 0.1],
  ["Cauliflower", "gobi", "Fruits & veg", "1 head", 0.35],
  ["Avocado (imported)", "", "Fruits & veg", "1 piece", 0.5],
]

export const INDIA_FOODS: IndiaFood[] = RAW.map(([name, hindi, category, serving, kg]) => ({
  id: \`in-\${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}\`,
  name,
  hindi: hindi || undefined,
  category,
  serving,
  kg,
}))

const GENERIC = new Set(["masala", "curry", "cooked", "plain", "packaged", "drink", "pieces", "style", "mixed", "water", "flour", "refined", "whole", "cream", "sweet", "frozen", "ready"])

/** Find the closest Indian food for a product name, used when Open Food Facts has no footprint. */
export function matchIndiaFood(text: string): IndiaFood | undefined {
  const t = text.toLowerCase()
  return INDIA_FOODS.find((f) => {
    const tokens = \`\${f.name} \${f.hindi ?? ""}\`
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length >= 5 && !GENERIC.has(w))
    return tokens.some((w) => t.includes(w))
  })
}

export function searchIndiaFoods(query: string, category: IndiaCategory | "All") {
  const q = query.trim().toLowerCase()
  return INDIA_FOODS.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      (!q || f.name.toLowerCase().includes(q) || (f.hindi ?? "").toLowerCase().includes(q) || f.category.toLowerCase().includes(q)),
  )
}
`,nt=`import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Challenge = {
  id: string
  title: string
  points: number
  builtIn: boolean
  done: boolean
}

export type Player = { name: string; points: number }

const BUILT_INS: Challenge[] = [
  { id: "recycle", title: "Recycle 10 items", points: 50, builtIn: true, done: false },
  { id: "bike", title: "Bike to work for a week", points: 100, builtIn: true, done: false },
  { id: "vegan", title: "Go vegan for a day", points: 75, builtIn: true, done: false },
]

const RIVALS: Player[] = [
  { name: "Maya", points: 420 },
  { name: "Theo", points: 310 },
  { name: "Priya", points: 265 },
  { name: "Jonas", points: 180 },
  { name: "Lena", points: 95 },
]

const HIGH = ["vegan", "bike", "cycle", "car-free", "car free", "solar", "plant", "no flight", "no meat"]
const MID = ["recycle", "compost", "walk", "bus", "train", "thrift", "secondhand", "reuse", "refill", "repair", "vegetarian"]

/** Points for a custom goal: keyword tier + quantity/duration/effort bonuses, capped at 100. */
export function customPoints(text: string) {
  const t = text.toLowerCase()
  let pts = HIGH.some((k) => t.includes(k)) ? 40 : MID.some((k) => t.includes(k)) ? 25 : 10
  const num = t.match(/\\d+/)
  if (num) pts += Math.min(Number(num[0]), 30)
  if (t.includes("month")) pts += 30
  else if (t.includes("week")) pts += 20
  else if (t.includes("day")) pts += 5
  if (/\\b(every|all|entire|whole)\\b/.test(t)) pts += 10
  pts += t.length % 7
  return Math.min(pts, 100)
}

type Celebration = { title: string; points: number } | null

type PointsCtx = {
  challenges: Challenge[]
  myPoints: number
  players: Player[]
  celebration: Celebration
  complete: (id: string) => void
  addCustom: (title: string) => void
  remove: (id: string) => void
  move: (id: string, dir: -1 | 1) => void
  clearPoints: () => void
  dismiss: () => void
  saved: Saved
  restore: (s: Saved) => void
}

const Ctx = createContext<PointsCtx | null>(null)
const KEY = "carbonsight:points:v1"

type Saved = { custom: Challenge[]; myPoints: number }
export type PointsSnapshot = Saved

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Saved
  } catch {
    /* ignore */
  }
  return {
    custom: [{ id: "c-seed", title: "Bring my own cup 5 days", points: customPoints("Bring my own cup 5 days"), builtIn: false, done: false }],
    myPoints: 0,
  }
}

export function PointsProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(load)
  const [celebration, setCelebration] = useState<Celebration>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch {
      /* ignore */
    }
  }, [saved])

  const complete = useCallback((id: string) => {
    const c = [...BUILT_INS, ...saved.custom].find((x) => x.id === id)
    if (!c || c.done) return
    setSaved((s) => ({
      myPoints: s.myPoints + c.points,
      custom: s.custom.map((x) => (x.id === id ? { ...x, done: true } : x)),
    }))
    setCelebration({ title: c.title, points: c.points })
  }, [saved.custom])

  const addCustom = useCallback((title: string) => {
    const clean = title.trim().slice(0, 100)
    if (!clean) return
    setSaved((s) => ({
      ...s,
      custom: [{ id: \`c-\${Date.now()}\`, title: clean, points: customPoints(clean), builtIn: false, done: false }, ...s.custom],
    }))
  }, [])

  const remove = useCallback((id: string) => {
    setSaved((s) => ({ ...s, custom: s.custom.filter((x) => x.id !== id) }))
  }, [])

  const move = useCallback((id: string, dir: -1 | 1) => {
    setSaved((s) => {
      const i = s.custom.findIndex((x) => x.id === id)
      const j = i + dir
      if (i < 0 || j < 0 || j >= s.custom.length) return s
      const next = [...s.custom]
      ;[next[i], next[j]] = [next[j], next[i]]
      return { ...s, custom: next }
    })
  }, [])

  const clearPoints = useCallback(() => setSaved((s) => ({ ...s, myPoints: 0 })), [])
  const dismiss = useCallback(() => setCelebration(null), [])
  const restore = useCallback((s: Saved) => setSaved(s), [])

  const value = useMemo(() => {
    const players = [...RIVALS, { name: "You", points: saved.myPoints }].sort((a, b) => b.points - a.points)
    return {
      challenges: [...BUILT_INS, ...saved.custom],
      myPoints: saved.myPoints,
      players,
      celebration,
      complete,
      addCustom,
      remove,
      move,
      clearPoints,
      dismiss,
      saved,
      restore,
    }
  }, [saved, celebration, complete, addCustom, remove, move, clearPoints, dismiss, restore])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function usePoints() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("usePoints must be used inside PointsProvider")
  return ctx
}
`,at=`import {
  BrowserRouter as ReactRouterBrowserRouter,
  Route as ReactRouterRoute,
  Routes as ReactRouterRoutes,
} from "react-router-dom"
import type { ReactElement } from "react"

// React 18 web types and React 19 mobile types coexist in this workspace.
// This keeps the placeholder Vite router JSX-compatible until the repo fully
// aligns on one React major or the packages are further isolated.
type CompatComponent<Props> = (props: Props) => ReactElement | null

type BrowserRouterProps = Parameters<typeof ReactRouterBrowserRouter>[0]
type RoutesProps = Parameters<typeof ReactRouterRoutes>[0]
type RouteProps = Parameters<typeof ReactRouterRoute>[0]

export const BrowserRouter =
  ReactRouterBrowserRouter as unknown as CompatComponent<BrowserRouterProps>

export const Routes =
  ReactRouterRoutes as unknown as CompatComponent<RoutesProps>

export const Route =
  ReactRouterRoute as unknown as CompatComponent<RouteProps>
`,rt=`export type Impact = "low" | "medium" | "high"

import { matchIndiaFood } from "./indiaFoods"
import { GENERIC_FOOTPRINT, footprintFor, type ProductKind } from "./footprints"

export type ScanResult = {
  code: string
  name: string
  brand: string
  image?: string
  kg: number
  reported: boolean
  impact: Impact
  scannedAt: number
  source?: "off" | "local" | "ai" | "upc"
  serving?: string
  kind?: ProductKind
  database?: string
  confidence?: number
  tip?: string
  alternatives?: ScanResult[]
}

/** GTIN checksum for EAN-8, EAN-13 and UPC-A (12). */
export function validBarcode(code: string) {
  if (!/^\\d+$/.test(code)) return false
  if (![8, 12, 13, 14].includes(code.length)) return false
  const digits = code.split("").map(Number)
  const check = digits.pop()!
  const sum = digits.reverse().reduce((s, d, i) => s + d * (i % 2 === 0 ? 3 : 1), 0)
  return (10 - (sum % 10)) % 10 === check
}

export function impactFor(kg: number): Impact {
  if (kg < 5) return "low"
  if (kg < 15) return "medium"
  return "high"
}

/** Category-based heuristic used when a food database has no footprint. */
export function estimateFootprint(code: string, text: string) {
  const t = text.toLowerCase()
  let base = 2
  if (/beef|cattle|boeuf|mutton|goat/.test(t)) base = 27
  else if (/cheese|lamb|fromage|ghee|paneer/.test(t)) base = 12
  else if (/chocolate|coffee|cocoa|cafe/.test(t)) base = 8
  else if (/pork|chicken|poultry|ham/.test(t)) base = 6
  else if (/fish|seafood|salmon|tuna|prawn/.test(t)) base = 5
  else if (/milk|dairy|yogurt|yoghurt|butter|curd|dahi|lassi/.test(t)) base = 3
  const digitSum = code.split("").reduce((s, d) => s + (Number(d) || 0), 0)
  return +(base + (digitSum % 10) / 10).toFixed(1)
}

type OffProduct = {
  code?: string
  product_name?: string
  brands?: string
  categories_tags?: string[]
  image_front_small_url?: string
  ecoscore_data?: { agribalyse?: { co2_total?: number } }
  nutriments?: Record<string, number | string | undefined>
}

const OFF_FIELDS = "code,product_name,brands,categories_tags,image_front_small_url,ecoscore_data,nutriments"

/** The Open Facts family covers food, cosmetics, pet food and general products worldwide. */
const OPEN_FACTS = [
  { host: "world.openfoodfacts.org", label: "Open Food Facts", food: true },
  { host: "world.openbeautyfacts.org", label: "Open Beauty Facts", food: false },
  { host: "world.openproductsfacts.org", label: "Open Products Facts", food: false },
  { host: "world.openpetfoodfacts.org", label: "Open Pet Food Facts", food: true },
]

async function fetchOpenFacts(host: string, code: string): Promise<OffProduct | null> {
  const res = await fetch(\`https://\${host}/api/v2/product/\${code}.json?fields=\${OFF_FIELDS}\`)
  if (!res.ok) return null
  const data = (await res.json()) as { status?: number; product?: OffProduct }
  return data.status === 1 && data.product ? data.product : null
}

type UpcItem = { title?: string; brand?: string; category?: string; images?: string[] }

async function fetchUpcItemDb(code: string): Promise<UpcItem | null> {
  const res = await fetch(\`https://api.upcitemdb.com/prod/trial/lookup?upc=\${code}\`)
  if (!res.ok) return null
  const data = (await res.json()) as { items?: UpcItem[] }
  return data.items?.[0]?.title ? data.items[0] : null
}

const LOOKUP_CACHE = "carbonsight:lookup-cache"

function readLookupCache(): Record<string, ScanResult> {
  try {
    return JSON.parse(localStorage.getItem(LOOKUP_CACHE) ?? "{}") as Record<string, ScanResult>
  } catch {
    return {}
  }
}

function writeLookupCache(r: ScanResult) {
  try {
    const cache = readLookupCache()
    cache[r.code] = r
    const keys = Object.keys(cache)
    if (keys.length > 400) delete cache[keys[0]]
    localStorage.setItem(LOOKUP_CACHE, JSON.stringify(cache))
  } catch {
    /* ignore */
  }
}

export class OfflineError extends Error {}

/** Looks a barcode up across every open product database. Results are kept on the device for offline use. */
export async function lookupProduct(code: string): Promise<ScanResult | null> {
  const cached = readLookupCache()[code]
  if (!navigator.onLine) {
    if (cached) return { ...cached, scannedAt: Date.now() }
    throw new OfflineError("offline")
  }
  try {
    const found = await lookupOnline(code)
    if (found) writeLookupCache(found)
    return found ?? cached ?? null
  } catch (e) {
    if (cached) return { ...cached, scannedAt: Date.now() }
    throw e
  }
}

async function lookupOnline(code: string): Promise<ScanResult | null> {
  const [openFacts, upcResults] = await Promise.all([
    Promise.allSettled(OPEN_FACTS.map((d) => fetchOpenFacts(d.host, code))),
    Promise.allSettled([fetchUpcItemDb(code)]),
  ])
  let anyOk = false
  for (let i = 0; i < openFacts.length; i++) {
    const s = openFacts[i]
    if (s.status === "fulfilled") anyOk = true
    if (s.status === "fulfilled" && s.value) return fromOff(code, s.value, OPEN_FACTS[i].label, OPEN_FACTS[i].food)
  }
  const upc = upcResults[0]
  if (upc.status === "fulfilled") {
    anyOk = true
    if (upc.value) return fromUpc(code, upc.value)
  }
  if (!anyOk) throw new Error("lookup failed")
  return null
}

/** Full-text search of Open Food Facts, limited to products sold in India. */
export async function searchIndiaProducts(query: string, signal?: AbortSignal): Promise<ScanResult[]> {
  const params = new URLSearchParams({
    search_terms: query,
    tagtype_0: "countries",
    tag_contains_0: "contains",
    tag_0: "india",
    search_simple: "1",
    json: "1",
    page_size: "20",
    fields: OFF_FIELDS,
  })
  const res = await fetch(\`https://world.openfoodfacts.org/cgi/search.pl?\${params}\`, { signal })
  if (!res.ok) throw new Error("search failed")
  const data = (await res.json()) as { products?: OffProduct[] }
  return (data.products ?? []).filter((p) => p.code && p.product_name).map((p) => fromOff(p.code!, p, "Open Food Facts", true))
}

const HISTORY_KEY = "carbonsight:scans:v1"

export function loadHistory(): ScanResult[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (raw) return JSON.parse(raw) as ScanResult[]
  } catch {
    /* ignore */
  }
  return []
}

export function saveHistory(list: ScanResult[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 12)))
  } catch {
    /* ignore */
  }
}

function fromUpc(code: string, item: UpcItem): ScanResult {
  const text = \`\${item.title} \${item.category ?? ""}\`
  const fp = footprintFor(text) ?? GENERIC_FOOTPRINT
  return {
    code,
    name: item.title!,
    brand: item.brand ?? "",
    image: item.images?.[0],
    kg: fp.kg,
    reported: false,
    impact: impactFor(fp.kg),
    scannedAt: Date.now(),
    source: "upc",
    kind: fp.kind,
    serving: fp.unit,
    database: "UPCitemdb",
    tip: fp.tip,
  }
}

function fromOff(code: string, p: OffProduct, database: string, food: boolean): ScanResult {
  const name = p.product_name?.trim() || "Unnamed product"
  const n = p.nutriments ?? {}
  const fromAgri = Number(p.ecoscore_data?.agribalyse?.co2_total)
  const fromPer100 = Number(n["carbon-footprint_100g"]) / 100 // g/100g -> kg/kg
  const fromKnown = Number(n["carbon-footprint-from-known-ingredients_product"]) / 1000 // g -> kg
  const reportedKg = [fromAgri, fromPer100, fromKnown].find((v) => Number.isFinite(v) && v > 0)
  const text = \`\${name} \${(p.categories_tags ?? []).join(" ")}\`
  const india = reportedKg || !food ? undefined : matchIndiaFood(name)
  const general = reportedKg || food ? undefined : footprintFor(text) ?? GENERIC_FOOTPRINT
  const kg = reportedKg ? +reportedKg.toFixed(2) : india ? india.kg : general ? general.kg : estimateFootprint(code, text)
  return {
    code,
    name,
    brand: p.brands?.split(",")[0]?.trim() ?? "",
    image: p.image_front_small_url,
    kg,
    reported: Boolean(reportedKg),
    impact: impactFor(kg),
    scannedAt: Date.now(),
    source: "off",
    serving: india?.serving ?? general?.unit,
    kind: general?.kind ?? "Food",
    database,
    tip: general?.tip,
  }
}
`,ot=`import { createClient, type SupabaseClient } from "@supabase/supabase-js"

/**
 * Public Supabase credentials only (project URL + anon/publishable key).
 * Set them in apps/vite/.env as VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
 * Never put a service_role key here — it would be shipped to every browser.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null

export const cloudEnabled = Boolean(supabase)
`,st=`import { useEffect, useState } from "react"

/** Tracks whether the device currently has a network connection. */
export function useOnline() {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine))
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener("online", on)
    window.addEventListener("offline", off)
    return () => {
      window.removeEventListener("online", on)
      window.removeEventListener("offline", off)
    }
  }, [])
  return online
}
`,it=`type ClassValue = string | false | null | undefined

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ")
}
`,dt=`import './mercury-bridge'
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./global.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
`,lt=`import { useEffect, useState } from "react"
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
    toast.success(\`\${p.name} logged · \${formatKg(p.kg)} kg CO₂e\`)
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
      <div className="relative mx-auto max-w-[430px] px-5 pb-36 pt-14" data-oid="6c4b76cbfc" data-oid-text-editable="false">
        <AppHeader onScan={() => openScanner()} />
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
      <TabBar tab={tab} onTab={changeTab} onAdd={() => setMenuOpen((o) => !o)} adding={menuOpen} />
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
// To bring it back, render <AuthScreen /> when \`useAuth().user\` is null (see components/AuthScreen.tsx).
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
`,ct=`export default function NotFound() {
  return (
    <main data-oid="bd7fe6caa0" data-oid-component-root="true">
      <p data-oid="478a54c602">Page not found</p>
    </main>
  )
}
`,ut=`/// <reference types="vite/client" />
`;function ke(me){throw new Error('Could not dynamically require "'+me+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var _e={exports:{}};/*!

JSZip v3.10.2 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var Ce;function ft(){return Ce||(Ce=1,(function(me,ce){(function(y){me.exports=y()})(function(){return(function y(F,k,c){function i(b,v){if(!k[b]){if(!F[b]){var m=typeof ke=="function"&&ke;if(!v&&m)return m(b,!0);if(a)return a(b,!0);var g=new Error("Cannot find module '"+b+"'");throw g.code="MODULE_NOT_FOUND",g}var r=k[b]={exports:{}};F[b][0].call(r.exports,function(f){var n=F[b][1][f];return i(n||f)},r,r.exports,y,F,k,c)}return k[b].exports}for(var a=typeof ke=="function"&&ke,d=0;d<c.length;d++)i(c[d]);return i})({1:[function(y,F,k){var c=y("./utils"),i=y("./support"),a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";k.encode=function(d){for(var b,v,m,g,r,f,n,l=[],o=0,p=d.length,x=p,S=c.getTypeOf(d)!=="string";o<d.length;)x=p-o,m=S?(b=d[o++],v=o<p?d[o++]:0,o<p?d[o++]:0):(b=d.charCodeAt(o++),v=o<p?d.charCodeAt(o++):0,o<p?d.charCodeAt(o++):0),g=b>>2,r=(3&b)<<4|v>>4,f=1<x?(15&v)<<2|m>>6:64,n=2<x?63&m:64,l.push(a.charAt(g)+a.charAt(r)+a.charAt(f)+a.charAt(n));return l.join("")},k.decode=function(d){var b,v,m,g,r,f,n=0,l=0,o="data:";if(d.substr(0,o.length)===o)throw new Error("Invalid base64 input, it looks like a data url.");var p,x=3*(d=d.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(d.charAt(d.length-1)===a.charAt(64)&&x--,d.charAt(d.length-2)===a.charAt(64)&&x--,x%1!=0)throw new Error("Invalid base64 input, bad content length.");for(p=i.uint8array?new Uint8Array(0|x):new Array(0|x);n<d.length;)b=a.indexOf(d.charAt(n++))<<2|(g=a.indexOf(d.charAt(n++)))>>4,v=(15&g)<<4|(r=a.indexOf(d.charAt(n++)))>>2,m=(3&r)<<6|(f=a.indexOf(d.charAt(n++))),p[l++]=b,r!==64&&(p[l++]=v),f!==64&&(p[l++]=m);return p}},{"./support":30,"./utils":32}],2:[function(y,F,k){var c=y("./external"),i=y("./stream/DataWorker"),a=y("./stream/Crc32Probe"),d=y("./stream/DataLengthProbe");function b(v,m,g,r,f){this.compressedSize=v,this.uncompressedSize=m,this.crc32=g,this.compression=r,this.compressedContent=f}b.prototype={getContentWorker:function(){var v=new i(c.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new d("data_length")),m=this;return v.on("end",function(){if(this.streamInfo.data_length!==m.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),v},getCompressedWorker:function(){return new i(c.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},b.createWorkerFrom=function(v,m,g){return v.pipe(new a).pipe(new d("uncompressedSize")).pipe(m.compressWorker(g)).pipe(new d("compressedSize")).withStreamInfo("compression",m)},F.exports=b},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(y,F,k){var c=y("./stream/GenericWorker");k.STORE={magic:"\0\0",compressWorker:function(){return new c("STORE compression")},uncompressWorker:function(){return new c("STORE decompression")}},k.DEFLATE=y("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(y,F,k){var c=y("./utils"),i=(function(){for(var a,d=[],b=0;b<256;b++){a=b;for(var v=0;v<8;v++)a=1&a?3988292384^a>>>1:a>>>1;d[b]=a}return d})();F.exports=function(a,d){return a!==void 0&&a.length?c.getTypeOf(a)!=="string"?(function(b,v,m,g){var r=i,f=g+m;b^=-1;for(var n=g;n<f;n++)b=b>>>8^r[255&(b^v[n])];return-1^b})(0|d,a,a.length,0):(function(b,v,m,g){var r=i,f=g+m;b^=-1;for(var n=g;n<f;n++)b=b>>>8^r[255&(b^v.charCodeAt(n))];return-1^b})(0|d,a,a.length,0):0}},{"./utils":32}],5:[function(y,F,k){k.base64=!1,k.binary=!1,k.dir=!1,k.createFolders=!0,k.date=null,k.compression=null,k.compressionOptions=null,k.comment=null,k.unixPermissions=null,k.dosPermissions=null},{}],6:[function(y,F,k){var c=null;c=typeof Promise<"u"?Promise:y("lie"),F.exports={Promise:c}},{lie:37}],7:[function(y,F,k){var c=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",i=y("pako"),a=y("./utils"),d=y("./stream/GenericWorker"),b=c?"uint8array":"array";function v(m,g){d.call(this,"FlateWorker/"+m),this._pako=null,this._pakoAction=m,this._pakoOptions=g,this.meta={}}k.magic="\b\0",a.inherits(v,d),v.prototype.processChunk=function(m){this.meta=m.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(b,m.data),!1)},v.prototype.flush=function(){d.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},v.prototype.cleanUp=function(){d.prototype.cleanUp.call(this),this._pako=null},v.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var m=this;this._pako.onData=function(g){m.push({data:g,meta:m.meta})}},k.compressWorker=function(m){return new v("Deflate",m)},k.uncompressWorker=function(){return new v("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(y,F,k){function c(r,f){var n,l="";for(n=0;n<f;n++)l+=String.fromCharCode(255&r),r>>>=8;return l}function i(r,f,n,l,o,p){var x,S,_=r.file,O=r.compression,P=p!==b.utf8encode,j=a.transformTo("string",p(_.name)),I=a.transformTo("string",b.utf8encode(_.name)),W=_.comment,$=a.transformTo("string",p(W)),h=a.transformTo("string",b.utf8encode(W)),R=I.length!==_.name.length,t=h.length!==W.length,z="",q="",L="",X=_.dir,U=_.date,J={crc32:0,compressedSize:0,uncompressedSize:0};f&&!n||(J.crc32=r.crc32,J.compressedSize=r.compressedSize,J.uncompressedSize=r.uncompressedSize);var A=0;f&&(A|=8),P||!R&&!t||(A|=2048);var C=0,V=0;X&&(C|=16),o==="UNIX"?(V=798,C|=(function(K,ae){var ie=K;return K||(ie=ae?16893:33204),(65535&ie)<<16})(_.unixPermissions,X)):(V=20,C|=(function(K){return 63&(K||0)})(_.dosPermissions)),x=U.getUTCHours(),x<<=6,x|=U.getUTCMinutes(),x<<=5,x|=U.getUTCSeconds()/2,S=U.getUTCFullYear()-1980,S<<=4,S|=U.getUTCMonth()+1,S<<=5,S|=U.getUTCDate(),R&&(q=c(1,1)+c(v(j),4)+I,z+="up"+c(q.length,2)+q),t&&(L=c(1,1)+c(v($),4)+h,z+="uc"+c(L.length,2)+L);var H="";return H+=`
\0`,H+=c(A,2),H+=O.magic,H+=c(x,2),H+=c(S,2),H+=c(J.crc32,4),H+=c(J.compressedSize,4),H+=c(J.uncompressedSize,4),H+=c(j.length,2),H+=c(z.length,2),{fileRecord:m.LOCAL_FILE_HEADER+H+j+z,dirRecord:m.CENTRAL_FILE_HEADER+c(V,2)+H+c($.length,2)+"\0\0\0\0"+c(C,4)+c(l,4)+j+z+$}}var a=y("../utils"),d=y("../stream/GenericWorker"),b=y("../utf8"),v=y("../crc32"),m=y("../signature");function g(r,f,n,l){d.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=f,this.zipPlatform=n,this.encodeFileName=l,this.streamFiles=r,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(g,d),g.prototype.push=function(r){var f=r.meta.percent||0,n=this.entriesCount,l=this._sources.length;this.accumulate?this.contentBuffer.push(r):(this.bytesWritten+=r.data.length,d.prototype.push.call(this,{data:r.data,meta:{currentFile:this.currentFile,percent:n?(f+100*(n-l-1))/n:100}}))},g.prototype.openedSource=function(r){this.currentSourceOffset=this.bytesWritten,this.currentFile=r.file.name;var f=this.streamFiles&&!r.file.dir;if(f){var n=i(r,f,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:n.fileRecord,meta:{percent:0}})}else this.accumulate=!0},g.prototype.closedSource=function(r){this.accumulate=!1;var f=this.streamFiles&&!r.file.dir,n=i(r,f,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(n.dirRecord),f)this.push({data:(function(l){return m.DATA_DESCRIPTOR+c(l.crc32,4)+c(l.compressedSize,4)+c(l.uncompressedSize,4)})(r),meta:{percent:100}});else for(this.push({data:n.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},g.prototype.flush=function(){for(var r=this.bytesWritten,f=0;f<this.dirRecords.length;f++)this.push({data:this.dirRecords[f],meta:{percent:100}});var n=this.bytesWritten-r,l=(function(o,p,x,S,_){var O=a.transformTo("string",_(S));return m.CENTRAL_DIRECTORY_END+"\0\0\0\0"+c(o,2)+c(o,2)+c(p,4)+c(x,4)+c(O.length,2)+O})(this.dirRecords.length,n,r,this.zipComment,this.encodeFileName);this.push({data:l,meta:{percent:100}})},g.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},g.prototype.registerPrevious=function(r){this._sources.push(r);var f=this;return r.on("data",function(n){f.processChunk(n)}),r.on("end",function(){f.closedSource(f.previous.streamInfo),f._sources.length?f.prepareNextSource():f.end()}),r.on("error",function(n){f.error(n)}),this},g.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},g.prototype.error=function(r){var f=this._sources;if(!d.prototype.error.call(this,r))return!1;for(var n=0;n<f.length;n++)try{f[n].error(r)}catch{}return!0},g.prototype.lock=function(){d.prototype.lock.call(this);for(var r=this._sources,f=0;f<r.length;f++)r[f].lock()},F.exports=g},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(y,F,k){var c=y("../compressions"),i=y("./ZipFileWorker");k.generateWorker=function(a,d,b){var v=new i(d.streamFiles,b,d.platform,d.encodeFileName),m=0;try{a.forEach(function(g,r){m++;var f=(function(p,x){var S=p||x,_=c[S];if(!_)throw new Error(S+" is not a valid compression method !");return _})(r.options.compression,d.compression),n=r.options.compressionOptions||d.compressionOptions||{},l=r.dir,o=r.date;r._compressWorker(f,n).withStreamInfo("file",{name:g,dir:l,date:o,comment:r.comment||"",unixPermissions:r.unixPermissions,dosPermissions:r.dosPermissions}).pipe(v)}),v.entriesCount=m}catch(g){v.error(g)}return v}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(y,F,k){function c(){if(!(this instanceof c))return new c;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var i=new c;for(var a in this)typeof this[a]!="function"&&(i[a]=this[a]);return i}}(c.prototype=y("./object")).loadAsync=y("./load"),c.support=y("./support"),c.defaults=y("./defaults"),c.version="3.10.2",c.loadAsync=function(i,a){return new c().loadAsync(i,a)},c.external=y("./external"),F.exports=c},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(y,F,k){var c=y("./utils"),i=y("./external"),a=y("./utf8"),d=y("./zipEntries"),b=y("./stream/Crc32Probe"),v=y("./nodejsUtils");function m(g){return new i.Promise(function(r,f){var n=g.decompressed.getContentWorker().pipe(new b);n.on("error",function(l){f(l)}).on("end",function(){n.streamInfo.crc32!==g.decompressed.crc32?f(new Error("Corrupted zip : CRC32 mismatch")):r()}).resume()})}F.exports=function(g,r){var f=this;return r=c.extend(r||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),v.isNode&&v.isStream(g)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):c.prepareContent("the loaded zip file",g,!0,r.optimizedBinaryString,r.base64).then(function(n){var l=new d(r);return l.load(n),l}).then(function(n){var l=[i.Promise.resolve(n)],o=n.files;if(r.checkCRC32)for(var p=0;p<o.length;p++)l.push(m(o[p]));return i.Promise.all(l)}).then(function(n){for(var l=n.shift(),o=l.files,p=0;p<o.length;p++){var x=o[p],S=x.fileNameStr,_=c.resolve(x.fileNameStr);f.file(_,x.decompressed,{binary:!0,optimizedBinaryString:!0,date:x.date,dir:x.dir,comment:x.fileCommentStr.length?x.fileCommentStr:null,unixPermissions:x.unixPermissions,dosPermissions:x.dosPermissions,createFolders:r.createFolders}),x.dir||(f.file(_).unsafeOriginalName=S)}return l.zipComment.length&&(f.comment=l.zipComment),f})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(y,F,k){var c=y("../utils"),i=y("../stream/GenericWorker");function a(d,b){i.call(this,"Nodejs stream input adapter for "+d),this._upstreamEnded=!1,this._bindStream(b)}c.inherits(a,i),a.prototype._bindStream=function(d){var b=this;(this._stream=d).pause(),d.on("data",function(v){b.push({data:v,meta:{percent:0}})}).on("error",function(v){b.isPaused?this.generatedError=v:b.error(v)}).on("end",function(){b.isPaused?b._upstreamEnded=!0:b.end()})},a.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},F.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(y,F,k){var c=y("readable-stream").Readable;function i(a,d,b){c.call(this,d),this._helper=a;var v=this;a.on("data",function(m,g){v.push(m)||v._helper.pause(),b&&b(g)}).on("error",function(m){v.emit("error",m)}).on("end",function(){v.push(null)})}y("../utils").inherits(i,c),i.prototype._read=function(){this._helper.resume()},F.exports=i},{"../utils":32,"readable-stream":16}],14:[function(y,F,k){F.exports={isNode:typeof Buffer<"u",newBufferFrom:function(c,i){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(c,i);if(typeof c=="number")throw new Error('The "data" argument must not be a number');return new Buffer(c,i)},allocBuffer:function(c){if(Buffer.alloc)return Buffer.alloc(c);var i=new Buffer(c);return i.fill(0),i},isBuffer:function(c){return Buffer.isBuffer(c)},isStream:function(c){return c&&typeof c.on=="function"&&typeof c.pause=="function"&&typeof c.resume=="function"}}},{}],15:[function(y,F,k){function c(_,O,P){var j,I=a.getTypeOf(O),W=a.extend(P||{},v);W.date=W.date||new Date,W.compression!==null&&(W.compression=W.compression.toUpperCase()),typeof W.unixPermissions=="string"&&(W.unixPermissions=parseInt(W.unixPermissions,8)),W.unixPermissions&&16384&W.unixPermissions&&(W.dir=!0),W.dosPermissions&&16&W.dosPermissions&&(W.dir=!0),W.dir&&(_=o(_)),W.createFolders&&(j=l(_))&&p.call(this,j,!0);var $=I==="string"&&W.binary===!1&&W.base64===!1;P&&P.binary!==void 0||(W.binary=!$),(O instanceof m&&O.uncompressedSize===0||W.dir||!O||O.length===0)&&(W.base64=!1,W.binary=!0,O="",W.compression="STORE",I="string");var h=null;h=O instanceof m||O instanceof d?O:f.isNode&&f.isStream(O)?new n(_,O):a.prepareContent(_,O,W.binary,W.optimizedBinaryString,W.base64);var R=new g(_,h,W);this.files[_]=R}var i=y("./utf8"),a=y("./utils"),d=y("./stream/GenericWorker"),b=y("./stream/StreamHelper"),v=y("./defaults"),m=y("./compressedObject"),g=y("./zipObject"),r=y("./generate"),f=y("./nodejsUtils"),n=y("./nodejs/NodejsStreamInputAdapter"),l=function(_){_.slice(-1)==="/"&&(_=_.substring(0,_.length-1));var O=_.lastIndexOf("/");return 0<O?_.substring(0,O):""},o=function(_){return _.slice(-1)!=="/"&&(_+="/"),_},p=function(_,O){return O=O!==void 0?O:v.createFolders,_=o(_),this.files[_]||c.call(this,_,null,{dir:!0,createFolders:O}),this.files[_]};function x(_){return Object.prototype.toString.call(_)==="[object RegExp]"}var S={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(_){var O,P,j;for(O in this.files)j=this.files[O],(P=O.slice(this.root.length,O.length))&&O.slice(0,this.root.length)===this.root&&_(P,j)},filter:function(_){var O=[];return this.forEach(function(P,j){_(P,j)&&O.push(j)}),O},file:function(_,O,P){if(arguments.length!==1)return _=this.root+_,c.call(this,_,O,P),this;if(x(_)){var j=_;return this.filter(function(W,$){return!$.dir&&j.test(W)})}var I=this.files[this.root+_];return I&&!I.dir?I:null},folder:function(_){if(!_)return this;if(x(_))return this.filter(function(I,W){return W.dir&&_.test(I)});var O=this.root+_,P=p.call(this,O),j=this.clone();return j.root=P.name,j},remove:function(_){_=this.root+_;var O=this.files[_];if(O||(_.slice(-1)!=="/"&&(_+="/"),O=this.files[_]),O&&!O.dir)delete this.files[_];else for(var P=this.filter(function(I,W){return W.name.slice(0,_.length)===_}),j=0;j<P.length;j++)delete this.files[P[j].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(_){var O,P={};try{if((P=a.extend(_||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=P.type.toLowerCase(),P.compression=P.compression.toUpperCase(),P.type==="binarystring"&&(P.type="string"),!P.type)throw new Error("No output type specified.");a.checkSupport(P.type),P.platform!=="darwin"&&P.platform!=="freebsd"&&P.platform!=="linux"&&P.platform!=="sunos"||(P.platform="UNIX"),P.platform==="win32"&&(P.platform="DOS");var j=P.comment||this.comment||"";O=r.generateWorker(this,P,j)}catch(I){(O=new d("error")).error(I)}return new b(O,P.type||"string",P.mimeType)},generateAsync:function(_,O){return this.generateInternalStream(_).accumulate(O)},generateNodeStream:function(_,O){return(_=_||{}).type||(_.type="nodebuffer"),this.generateInternalStream(_).toNodejsStream(O)}};F.exports=S},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(y,F,k){F.exports=y("stream")},{stream:void 0}],17:[function(y,F,k){var c=y("./DataReader");function i(a){c.call(this,a);for(var d=0;d<this.data.length;d++)a[d]=255&a[d]}y("../utils").inherits(i,c),i.prototype.byteAt=function(a){return this.data[this.zero+a]},i.prototype.lastIndexOfSignature=function(a){for(var d=a.charCodeAt(0),b=a.charCodeAt(1),v=a.charCodeAt(2),m=a.charCodeAt(3),g=this.length-4;0<=g;--g)if(this.data[g]===d&&this.data[g+1]===b&&this.data[g+2]===v&&this.data[g+3]===m)return g-this.zero;return-1},i.prototype.readAndCheckSignature=function(a){var d=a.charCodeAt(0),b=a.charCodeAt(1),v=a.charCodeAt(2),m=a.charCodeAt(3),g=this.readData(4);return d===g[0]&&b===g[1]&&v===g[2]&&m===g[3]},i.prototype.readData=function(a){if(this.checkOffset(a),a===0)return[];var d=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,d},F.exports=i},{"../utils":32,"./DataReader":18}],18:[function(y,F,k){var c=y("../utils");function i(a){this.data=a,this.length=a.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(a){this.checkIndex(this.index+a)},checkIndex:function(a){if(this.length<this.zero+a||a<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+a+"). Corrupted zip ?")},setIndex:function(a){this.checkIndex(a),this.index=a},skip:function(a){this.setIndex(this.index+a)},byteAt:function(){},readInt:function(a){var d,b=0;for(this.checkOffset(a),d=this.index+a-1;d>=this.index;d--)b=(b<<8)+this.byteAt(d);return this.index+=a,b},readString:function(a){return c.transformTo("string",this.readData(a))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var a=this.readInt(4);return new Date(Date.UTC(1980+(a>>25&127),(a>>21&15)-1,a>>16&31,a>>11&31,a>>5&63,(31&a)<<1))}},F.exports=i},{"../utils":32}],19:[function(y,F,k){var c=y("./Uint8ArrayReader");function i(a){c.call(this,a)}y("../utils").inherits(i,c),i.prototype.readData=function(a){this.checkOffset(a);var d=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,d},F.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(y,F,k){var c=y("./DataReader");function i(a){c.call(this,a)}y("../utils").inherits(i,c),i.prototype.byteAt=function(a){return this.data.charCodeAt(this.zero+a)},i.prototype.lastIndexOfSignature=function(a){return this.data.lastIndexOf(a)-this.zero},i.prototype.readAndCheckSignature=function(a){return a===this.readData(4)},i.prototype.readData=function(a){this.checkOffset(a);var d=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,d},F.exports=i},{"../utils":32,"./DataReader":18}],21:[function(y,F,k){var c=y("./ArrayReader");function i(a){c.call(this,a)}y("../utils").inherits(i,c),i.prototype.readData=function(a){if(this.checkOffset(a),a===0)return new Uint8Array(0);var d=this.data.subarray(this.zero+this.index,this.zero+this.index+a);return this.index+=a,d},F.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(y,F,k){var c=y("../utils"),i=y("../support"),a=y("./ArrayReader"),d=y("./StringReader"),b=y("./NodeBufferReader"),v=y("./Uint8ArrayReader");F.exports=function(m){var g=c.getTypeOf(m);return c.checkSupport(g),g!=="string"||i.uint8array?g==="nodebuffer"?new b(m):i.uint8array?new v(c.transformTo("uint8array",m)):new a(c.transformTo("array",m)):new d(m)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(y,F,k){k.LOCAL_FILE_HEADER="PK",k.CENTRAL_FILE_HEADER="PK",k.CENTRAL_DIRECTORY_END="PK",k.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",k.ZIP64_CENTRAL_DIRECTORY_END="PK",k.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(y,F,k){var c=y("./GenericWorker"),i=y("../utils");function a(d){c.call(this,"ConvertWorker to "+d),this.destType=d}i.inherits(a,c),a.prototype.processChunk=function(d){this.push({data:i.transformTo(this.destType,d.data),meta:d.meta})},F.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(y,F,k){var c=y("./GenericWorker"),i=y("../crc32");function a(){c.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}y("../utils").inherits(a,c),a.prototype.processChunk=function(d){this.streamInfo.crc32=i(d.data,this.streamInfo.crc32||0),this.push(d)},F.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(y,F,k){var c=y("../utils"),i=y("./GenericWorker");function a(d){i.call(this,"DataLengthProbe for "+d),this.propName=d,this.withStreamInfo(d,0)}c.inherits(a,i),a.prototype.processChunk=function(d){if(d){var b=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=b+d.data.length}i.prototype.processChunk.call(this,d)},F.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(y,F,k){var c=y("../utils"),i=y("./GenericWorker");function a(d){i.call(this,"DataWorker");var b=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,d.then(function(v){b.dataIsReady=!0,b.data=v,b.max=v&&v.length||0,b.type=c.getTypeOf(v),b.isPaused||b._tickAndRepeat()},function(v){b.error(v)})}c.inherits(a,i),a.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,c.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(c.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var d=null,b=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":d=this.data.substring(this.index,b);break;case"uint8array":d=this.data.subarray(this.index,b);break;case"array":case"nodebuffer":d=this.data.slice(this.index,b)}return this.index=b,this.push({data:d,meta:{percent:this.max?this.index/this.max*100:0}})},F.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(y,F,k){function c(i){this.name=i||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}c.prototype={push:function(i){this.emit("data",i)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(i){this.emit("error",i)}return!0},error:function(i){return!this.isFinished&&(this.isPaused?this.generatedError=i:(this.isFinished=!0,this.emit("error",i),this.previous&&this.previous.error(i),this.cleanUp()),!0)},on:function(i,a){return this._listeners[i].push(a),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(i,a){if(this._listeners[i])for(var d=0;d<this._listeners[i].length;d++)this._listeners[i][d].call(this,a)},pipe:function(i){return i.registerPrevious(this)},registerPrevious:function(i){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=i.streamInfo,this.mergeStreamInfo(),this.previous=i;var a=this;return i.on("data",function(d){a.processChunk(d)}),i.on("end",function(){a.end()}),i.on("error",function(d){a.error(d)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var i=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),i=!0),this.previous&&this.previous.resume(),!i},flush:function(){},processChunk:function(i){this.push(i)},withStreamInfo:function(i,a){return this.extraStreamInfo[i]=a,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var i in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,i)&&(this.streamInfo[i]=this.extraStreamInfo[i])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var i="Worker "+this.name;return this.previous?this.previous+" -> "+i:i}},F.exports=c},{}],29:[function(y,F,k){var c=y("../utils"),i=y("./ConvertWorker"),a=y("./GenericWorker"),d=y("../base64"),b=y("../support"),v=y("../external"),m=null;if(b.nodestream)try{m=y("../nodejs/NodejsStreamOutputAdapter")}catch{}function g(f,n){return new v.Promise(function(l,o){var p=[],x=f._internalType,S=f._outputType,_=f._mimeType;f.on("data",function(O,P){p.push(O),n&&n(P)}).on("error",function(O){p=[],o(O)}).on("end",function(){try{var O=(function(P,j,I){switch(P){case"blob":return c.newBlob(c.transformTo("arraybuffer",j),I);case"base64":return d.encode(j);default:return c.transformTo(P,j)}})(S,(function(P,j){var I,W=0,$=null,h=0;for(I=0;I<j.length;I++)h+=j[I].length;switch(P){case"string":return j.join("");case"array":return Array.prototype.concat.apply([],j);case"uint8array":for($=new Uint8Array(h),I=0;I<j.length;I++)$.set(j[I],W),W+=j[I].length;return $;case"nodebuffer":return Buffer.concat(j);default:throw new Error("concat : unsupported type '"+P+"'")}})(x,p),_);l(O)}catch(P){o(P)}p=[]}).resume()})}function r(f,n,l){var o=n;switch(n){case"blob":case"arraybuffer":o="uint8array";break;case"base64":o="string"}try{this._internalType=o,this._outputType=n,this._mimeType=l,c.checkSupport(o),this._worker=f.pipe(new i(o)),f.lock()}catch(p){this._worker=new a("error"),this._worker.error(p)}}r.prototype={accumulate:function(f){return g(this,f)},on:function(f,n){var l=this;return f==="data"?this._worker.on(f,function(o){n.call(l,o.data,o.meta)}):this._worker.on(f,function(){c.delay(n,arguments,l)}),this},resume:function(){return c.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(f){if(c.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new m(this,{objectMode:this._outputType!=="nodebuffer"},f)}},F.exports=r},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(y,F,k){if(k.base64=!0,k.array=!0,k.string=!0,k.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",k.nodebuffer=typeof Buffer<"u",k.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")k.blob=!1;else{var c=new ArrayBuffer(0);try{k.blob=new Blob([c],{type:"application/zip"}).size===0}catch{try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(c),k.blob=i.getBlob("application/zip").size===0}catch{k.blob=!1}}}try{k.nodestream=!!y("readable-stream").Readable}catch{k.nodestream=!1}},{"readable-stream":16}],31:[function(y,F,k){for(var c=y("./utils"),i=y("./support"),a=y("./nodejsUtils"),d=y("./stream/GenericWorker"),b=new Array(256),v=0;v<256;v++)b[v]=252<=v?6:248<=v?5:240<=v?4:224<=v?3:192<=v?2:1;b[254]=b[254]=1;function m(){d.call(this,"utf-8 decode"),this.leftOver=null}function g(){d.call(this,"utf-8 encode")}k.utf8encode=function(r){return i.nodebuffer?a.newBufferFrom(r,"utf-8"):(function(f){var n,l,o,p,x,S=f.length,_=0;for(p=0;p<S;p++)(64512&(l=f.charCodeAt(p)))==55296&&p+1<S&&(64512&(o=f.charCodeAt(p+1)))==56320&&(l=65536+(l-55296<<10)+(o-56320),p++),_+=l<128?1:l<2048?2:l<65536?3:4;for(n=i.uint8array?new Uint8Array(_):new Array(_),p=x=0;x<_;p++)(64512&(l=f.charCodeAt(p)))==55296&&p+1<S&&(64512&(o=f.charCodeAt(p+1)))==56320&&(l=65536+(l-55296<<10)+(o-56320),p++),l<128?n[x++]=l:(l<2048?n[x++]=192|l>>>6:(l<65536?n[x++]=224|l>>>12:(n[x++]=240|l>>>18,n[x++]=128|l>>>12&63),n[x++]=128|l>>>6&63),n[x++]=128|63&l);return n})(r)},k.utf8decode=function(r){return i.nodebuffer?c.transformTo("nodebuffer",r).toString("utf-8"):(function(f){var n,l,o,p,x=f.length,S=new Array(2*x);for(n=l=0;n<x;)if((o=f[n++])<128)S[l++]=o;else if(4<(p=b[o]))S[l++]=65533,n+=p-1;else{for(o&=p===2?31:p===3?15:7;1<p&&n<x;)o=o<<6|63&f[n++],p--;1<p?S[l++]=65533:o<65536?S[l++]=o:(o-=65536,S[l++]=55296|o>>10&1023,S[l++]=56320|1023&o)}return S.length!==l&&(S.subarray?S=S.subarray(0,l):S.length=l),c.applyFromCharCode(S)})(r=c.transformTo(i.uint8array?"uint8array":"array",r))},c.inherits(m,d),m.prototype.processChunk=function(r){var f=c.transformTo(i.uint8array?"uint8array":"array",r.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var n=f;(f=new Uint8Array(n.length+this.leftOver.length)).set(this.leftOver,0),f.set(n,this.leftOver.length)}else f=this.leftOver.concat(f);this.leftOver=null}var l=(function(p,x){var S;for((x=x||p.length)>p.length&&(x=p.length),S=x-1;0<=S&&(192&p[S])==128;)S--;return S<0||S===0?x:S+b[p[S]]>x?S:x})(f),o=f;l!==f.length&&(i.uint8array?(o=f.subarray(0,l),this.leftOver=f.subarray(l,f.length)):(o=f.slice(0,l),this.leftOver=f.slice(l,f.length))),this.push({data:k.utf8decode(o),meta:r.meta})},m.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:k.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},k.Utf8DecodeWorker=m,c.inherits(g,d),g.prototype.processChunk=function(r){this.push({data:k.utf8encode(r.data),meta:r.meta})},k.Utf8EncodeWorker=g},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(y,F,k){var c=y("./support"),i=y("./base64"),a=y("./nodejsUtils"),d=y("./external");function b(n){return n}function v(n,l){for(var o=0;o<n.length;++o)l[o]=255&n.charCodeAt(o);return l}y("setimmediate"),k.newBlob=function(n,l){k.checkSupport("blob");try{return new Blob([n],{type:l})}catch{try{var o=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return o.append(n),o.getBlob(l)}catch{throw new Error("Bug : can't construct the Blob.")}}};var m={stringifyByChunk:function(n,l,o){var p=[],x=0,S=n.length;if(S<=o)return String.fromCharCode.apply(null,n);for(;x<S;)l==="array"||l==="nodebuffer"?p.push(String.fromCharCode.apply(null,n.slice(x,Math.min(x+o,S)))):p.push(String.fromCharCode.apply(null,n.subarray(x,Math.min(x+o,S)))),x+=o;return p.join("")},stringifyByChar:function(n){for(var l="",o=0;o<n.length;o++)l+=String.fromCharCode(n[o]);return l},applyCanBeUsed:{uint8array:(function(){try{return c.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return c.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch{return!1}})()}};function g(n){var l=65536,o=k.getTypeOf(n),p=!0;if(o==="uint8array"?p=m.applyCanBeUsed.uint8array:o==="nodebuffer"&&(p=m.applyCanBeUsed.nodebuffer),p)for(;1<l;)try{return m.stringifyByChunk(n,o,l)}catch{l=Math.floor(l/2)}return m.stringifyByChar(n)}function r(n,l){for(var o=0;o<n.length;o++)l[o]=n[o];return l}k.applyFromCharCode=g;var f={};f.string={string:b,array:function(n){return v(n,new Array(n.length))},arraybuffer:function(n){return f.string.uint8array(n).buffer},uint8array:function(n){return v(n,new Uint8Array(n.length))},nodebuffer:function(n){return v(n,a.allocBuffer(n.length))}},f.array={string:g,array:b,arraybuffer:function(n){return new Uint8Array(n).buffer},uint8array:function(n){return new Uint8Array(n)},nodebuffer:function(n){return a.newBufferFrom(n)}},f.arraybuffer={string:function(n){return g(new Uint8Array(n))},array:function(n){return r(new Uint8Array(n),new Array(n.byteLength))},arraybuffer:b,uint8array:function(n){return new Uint8Array(n)},nodebuffer:function(n){return a.newBufferFrom(new Uint8Array(n))}},f.uint8array={string:g,array:function(n){return r(n,new Array(n.length))},arraybuffer:function(n){return n.buffer},uint8array:b,nodebuffer:function(n){return a.newBufferFrom(n)}},f.nodebuffer={string:g,array:function(n){return r(n,new Array(n.length))},arraybuffer:function(n){return f.nodebuffer.uint8array(n).buffer},uint8array:function(n){return r(n,new Uint8Array(n.length))},nodebuffer:b},k.transformTo=function(n,l){if(l=l||"",!n)return l;k.checkSupport(n);var o=k.getTypeOf(l);return f[o][n](l)},k.resolve=function(n){for(var l=n.split("/"),o=[],p=0;p<l.length;p++){var x=l[p];x==="."||x===""&&p!==0&&p!==l.length-1||(x===".."?o.pop():o.push(x))}return o.join("/")},k.getTypeOf=function(n){if(typeof n=="string")return"string";var l=Object.prototype.toString.call(n);return l==="[object Array]"?"array":c.nodebuffer&&a.isBuffer(n)?"nodebuffer":c.uint8array&&l==="[object Uint8Array]"?"uint8array":c.arraybuffer&&l==="[object ArrayBuffer]"?"arraybuffer":void 0},k.checkSupport=function(n){if(!c[n.toLowerCase()])throw new Error(n+" is not supported by this platform")},k.MAX_VALUE_16BITS=65535,k.MAX_VALUE_32BITS=-1,k.pretty=function(n){var l,o,p="";for(o=0;o<(n||"").length;o++)p+="\\x"+((l=n.charCodeAt(o))<16?"0":"")+l.toString(16).toUpperCase();return p},k.delay=function(n,l,o){setImmediate(function(){n.apply(o||null,l||[])})},k.inherits=function(n,l){function o(){}o.prototype=l.prototype,n.prototype=new o},k.extend=function(){var n,l,o={};for(n=0;n<arguments.length;n++)for(l in arguments[n])Object.prototype.hasOwnProperty.call(arguments[n],l)&&o[l]===void 0&&(o[l]=arguments[n][l]);return o},k.prepareContent=function(n,l,o,p,x){return d.Promise.resolve(l).then(function(S){return c.blob&&(S instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(S))!==-1)?Blob.prototype.arrayBuffer!==void 0?S.arrayBuffer():typeof FileReader<"u"?new d.Promise(function(_,O){var P=new FileReader;P.onload=function(j){_(j.target.result)},P.onerror=function(j){O(j.target.error)},P.readAsArrayBuffer(S)}):d.Promise.reject(new Error(n+" is a Blob, but we have no way of reading it.")):S}).then(function(S){var _=k.getTypeOf(S);return _?(_==="arraybuffer"?S=k.transformTo("uint8array",S):_==="string"&&(x?S=i.decode(S):o&&p!==!0&&(S=(function(O){return v(O,c.uint8array?new Uint8Array(O.length):new Array(O.length))})(S))),S):d.Promise.reject(new Error("Can't read the data of '"+n+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(y,F,k){var c=y("./reader/readerFor"),i=y("./utils"),a=y("./signature"),d=y("./zipEntry"),b=y("./support");function v(m){this.files=[],this.loadOptions=m}v.prototype={checkSignature:function(m){if(!this.reader.readAndCheckSignature(m)){this.reader.index-=4;var g=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(g)+", expected "+i.pretty(m)+")")}},isSignature:function(m,g){var r=this.reader.index;this.reader.setIndex(m);var f=this.reader.readString(4)===g;return this.reader.setIndex(r),f},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var m=this.reader.readData(this.zipCommentLength),g=b.uint8array?"uint8array":"array",r=i.transformTo(g,m);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var m,g,r,f=this.zip64EndOfCentralSize-44;0<f;)m=this.reader.readInt(2),g=this.reader.readInt(4),r=this.reader.readData(g),this.zip64ExtensibleData[m]={id:m,length:g,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var m,g;for(m=0;m<this.files.length;m++)g=this.files[m],this.reader.setIndex(g.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),g.readLocalPart(this.reader),g.handleUTF8(),g.processAttributes()},readCentralDir:function(){var m;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(m=new d({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(m);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var m=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(m<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(m);var g=m;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(m=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(m),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var f=g-r;if(0<f)this.isSignature(g,a.CENTRAL_FILE_HEADER)||(this.reader.zero=f);else if(f<0)throw new Error("Corrupted zip: missing "+Math.abs(f)+" bytes.")},prepareReader:function(m){this.reader=c(m)},load:function(m){this.prepareReader(m),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},F.exports=v},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(y,F,k){var c=y("./reader/readerFor"),i=y("./utils"),a=y("./compressedObject"),d=y("./crc32"),b=y("./utf8"),v=y("./compressions"),m=y("./support");function g(r,f){this.options=r,this.loadOptions=f}g.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(r){var f,n;if(r.skip(22),this.fileNameLength=r.readInt(2),n=r.readInt(2),this.fileName=r.readData(this.fileNameLength),r.skip(n),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((f=(function(l){for(var o in v)if(Object.prototype.hasOwnProperty.call(v,o)&&v[o].magic===l)return v[o];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+i.pretty(this.compressionMethod)+" unknown (inner file : "+i.transformTo("string",this.fileName)+")");this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,f,r.readData(this.compressedSize))},readCentralPart:function(r){this.versionMadeBy=r.readInt(2),r.skip(2),this.bitFlag=r.readInt(2),this.compressionMethod=r.readString(2),this.date=r.readDate(),this.crc32=r.readInt(4),this.compressedSize=r.readInt(4),this.uncompressedSize=r.readInt(4);var f=r.readInt(2);if(this.extraFieldsLength=r.readInt(2),this.fileCommentLength=r.readInt(2),this.diskNumberStart=r.readInt(2),this.internalFileAttributes=r.readInt(2),this.externalFileAttributes=r.readInt(4),this.localHeaderOffset=r.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");r.skip(f),this.readExtraFields(r),this.parseZIP64ExtraField(r),this.fileComment=r.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var r=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),r==0&&(this.dosPermissions=63&this.externalFileAttributes),r==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var r=c(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=r.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=r.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=r.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=r.readInt(4))}},readExtraFields:function(r){var f,n,l,o=r.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});r.index+4<o;)f=r.readInt(2),n=r.readInt(2),l=r.readData(n),this.extraFields[f]={id:f,length:n,value:l};r.setIndex(o)},handleUTF8:function(){var r=m.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=b.utf8decode(this.fileName),this.fileCommentStr=b.utf8decode(this.fileComment);else{var f=this.findExtraFieldUnicodePath();if(f!==null)this.fileNameStr=f;else{var n=i.transformTo(r,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(n)}var l=this.findExtraFieldUnicodeComment();if(l!==null)this.fileCommentStr=l;else{var o=i.transformTo(r,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(o)}}},findExtraFieldUnicodePath:function(){var r=this.extraFields[28789];if(r){var f=c(r.value);return f.readInt(1)!==1||d(this.fileName)!==f.readInt(4)?null:b.utf8decode(f.readData(r.length-5))}return null},findExtraFieldUnicodeComment:function(){var r=this.extraFields[25461];if(r){var f=c(r.value);return f.readInt(1)!==1||d(this.fileComment)!==f.readInt(4)?null:b.utf8decode(f.readData(r.length-5))}return null}},F.exports=g},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(y,F,k){function c(f,n,l){this.name=f,this.dir=l.dir,this.date=l.date,this.comment=l.comment,this.unixPermissions=l.unixPermissions,this.dosPermissions=l.dosPermissions,this._data=n,this._dataBinary=l.binary,this.options={compression:l.compression,compressionOptions:l.compressionOptions}}var i=y("./stream/StreamHelper"),a=y("./stream/DataWorker"),d=y("./utf8"),b=y("./compressedObject"),v=y("./stream/GenericWorker");c.prototype={internalStream:function(f){var n=null,l="string";try{if(!f)throw new Error("No output type specified.");var o=(l=f.toLowerCase())==="string"||l==="text";l!=="binarystring"&&l!=="text"||(l="string"),n=this._decompressWorker();var p=!this._dataBinary;p&&!o&&(n=n.pipe(new d.Utf8EncodeWorker)),!p&&o&&(n=n.pipe(new d.Utf8DecodeWorker))}catch(x){(n=new v("error")).error(x)}return new i(n,l,"")},async:function(f,n){return this.internalStream(f).accumulate(n)},nodeStream:function(f,n){return this.internalStream(f||"nodebuffer").toNodejsStream(n)},_compressWorker:function(f,n){if(this._data instanceof b&&this._data.compression.magic===f.magic)return this._data.getCompressedWorker();var l=this._decompressWorker();return this._dataBinary||(l=l.pipe(new d.Utf8EncodeWorker)),b.createWorkerFrom(l,f,n)},_decompressWorker:function(){return this._data instanceof b?this._data.getContentWorker():this._data instanceof v?this._data:new a(this._data)}};for(var m=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],g=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},r=0;r<m.length;r++)c.prototype[m[r]]=g;F.exports=c},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(y,F,k){(function(c){var i,a,d=c.MutationObserver||c.WebKitMutationObserver;if(d){var b=0,v=new d(f),m=c.document.createTextNode("");v.observe(m,{characterData:!0}),i=function(){m.data=b=++b%2}}else if(c.setImmediate||c.MessageChannel===void 0)i="document"in c&&"onreadystatechange"in c.document.createElement("script")?function(){var n=c.document.createElement("script");n.onreadystatechange=function(){f(),n.onreadystatechange=null,n.parentNode.removeChild(n),n=null},c.document.documentElement.appendChild(n)}:function(){setTimeout(f,0)};else{var g=new c.MessageChannel;g.port1.onmessage=f,i=function(){g.port2.postMessage(0)}}var r=[];function f(){var n,l;a=!0;for(var o=r.length;o;){for(l=r,r=[],n=-1;++n<o;)l[n]();o=r.length}a=!1}F.exports=function(n){r.push(n)!==1||a||i()}}).call(this,typeof ve<"u"?ve:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(y,F,k){var c=y("immediate");function i(){}var a={},d=["REJECTED"],b=["FULFILLED"],v=["PENDING"];function m(o){if(typeof o!="function")throw new TypeError("resolver must be a function");this.state=v,this.queue=[],this.outcome=void 0,o!==i&&n(this,o)}function g(o,p,x){this.promise=o,typeof p=="function"&&(this.onFulfilled=p,this.callFulfilled=this.otherCallFulfilled),typeof x=="function"&&(this.onRejected=x,this.callRejected=this.otherCallRejected)}function r(o,p,x){c(function(){var S;try{S=p(x)}catch(_){return a.reject(o,_)}S===o?a.reject(o,new TypeError("Cannot resolve promise with itself")):a.resolve(o,S)})}function f(o){var p=o&&o.then;if(o&&(typeof o=="object"||typeof o=="function")&&typeof p=="function")return function(){p.apply(o,arguments)}}function n(o,p){var x=!1;function S(P){x||(x=!0,a.reject(o,P))}function _(P){x||(x=!0,a.resolve(o,P))}var O=l(function(){p(_,S)});O.status==="error"&&S(O.value)}function l(o,p){var x={};try{x.value=o(p),x.status="success"}catch(S){x.status="error",x.value=S}return x}(F.exports=m).prototype.finally=function(o){if(typeof o!="function")return this;var p=this.constructor;return this.then(function(x){return p.resolve(o()).then(function(){return x})},function(x){return p.resolve(o()).then(function(){throw x})})},m.prototype.catch=function(o){return this.then(null,o)},m.prototype.then=function(o,p){if(typeof o!="function"&&this.state===b||typeof p!="function"&&this.state===d)return this;var x=new this.constructor(i);return this.state!==v?r(x,this.state===b?o:p,this.outcome):this.queue.push(new g(x,o,p)),x},g.prototype.callFulfilled=function(o){a.resolve(this.promise,o)},g.prototype.otherCallFulfilled=function(o){r(this.promise,this.onFulfilled,o)},g.prototype.callRejected=function(o){a.reject(this.promise,o)},g.prototype.otherCallRejected=function(o){r(this.promise,this.onRejected,o)},a.resolve=function(o,p){var x=l(f,p);if(x.status==="error")return a.reject(o,x.value);var S=x.value;if(S)n(o,S);else{o.state=b,o.outcome=p;for(var _=-1,O=o.queue.length;++_<O;)o.queue[_].callFulfilled(p)}return o},a.reject=function(o,p){o.state=d,o.outcome=p;for(var x=-1,S=o.queue.length;++x<S;)o.queue[x].callRejected(p);return o},m.resolve=function(o){return o instanceof this?o:a.resolve(new this(i),o)},m.reject=function(o){var p=new this(i);return a.reject(p,o)},m.all=function(o){var p=this;if(Object.prototype.toString.call(o)!=="[object Array]")return this.reject(new TypeError("must be an array"));var x=o.length,S=!1;if(!x)return this.resolve([]);for(var _=new Array(x),O=0,P=-1,j=new this(i);++P<x;)I(o[P],P);return j;function I(W,$){p.resolve(W).then(function(h){_[$]=h,++O!==x||S||(S=!0,a.resolve(j,_))},function(h){S||(S=!0,a.reject(j,h))})}},m.race=function(o){var p=this;if(Object.prototype.toString.call(o)!=="[object Array]")return this.reject(new TypeError("must be an array"));var x=o.length,S=!1;if(!x)return this.resolve([]);for(var _=-1,O=new this(i);++_<x;)P=o[_],p.resolve(P).then(function(j){S||(S=!0,a.resolve(O,j))},function(j){S||(S=!0,a.reject(O,j))});var P;return O}},{immediate:36}],38:[function(y,F,k){var c={};(0,y("./lib/utils/common").assign)(c,y("./lib/deflate"),y("./lib/inflate"),y("./lib/zlib/constants")),F.exports=c},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(y,F,k){var c=y("./zlib/deflate"),i=y("./utils/common"),a=y("./utils/strings"),d=y("./zlib/messages"),b=y("./zlib/zstream"),v=Object.prototype.toString,m=0,g=-1,r=0,f=8;function n(o){if(!(this instanceof n))return new n(o);this.options=i.assign({level:g,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:r,to:""},o||{});var p=this.options;p.raw&&0<p.windowBits?p.windowBits=-p.windowBits:p.gzip&&0<p.windowBits&&p.windowBits<16&&(p.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new b,this.strm.avail_out=0;var x=c.deflateInit2(this.strm,p.level,p.method,p.windowBits,p.memLevel,p.strategy);if(x!==m)throw new Error(d[x]);if(p.header&&c.deflateSetHeader(this.strm,p.header),p.dictionary){var S;if(S=typeof p.dictionary=="string"?a.string2buf(p.dictionary):v.call(p.dictionary)==="[object ArrayBuffer]"?new Uint8Array(p.dictionary):p.dictionary,(x=c.deflateSetDictionary(this.strm,S))!==m)throw new Error(d[x]);this._dict_set=!0}}function l(o,p){var x=new n(p);if(x.push(o,!0),x.err)throw x.msg||d[x.err];return x.result}n.prototype.push=function(o,p){var x,S,_=this.strm,O=this.options.chunkSize;if(this.ended)return!1;S=p===~~p?p:p===!0?4:0,typeof o=="string"?_.input=a.string2buf(o):v.call(o)==="[object ArrayBuffer]"?_.input=new Uint8Array(o):_.input=o,_.next_in=0,_.avail_in=_.input.length;do{if(_.avail_out===0&&(_.output=new i.Buf8(O),_.next_out=0,_.avail_out=O),(x=c.deflate(_,S))!==1&&x!==m)return this.onEnd(x),!(this.ended=!0);_.avail_out!==0&&(_.avail_in!==0||S!==4&&S!==2)||(this.options.to==="string"?this.onData(a.buf2binstring(i.shrinkBuf(_.output,_.next_out))):this.onData(i.shrinkBuf(_.output,_.next_out)))}while((0<_.avail_in||_.avail_out===0)&&x!==1);return S===4?(x=c.deflateEnd(this.strm),this.onEnd(x),this.ended=!0,x===m):S!==2||(this.onEnd(m),!(_.avail_out=0))},n.prototype.onData=function(o){this.chunks.push(o)},n.prototype.onEnd=function(o){o===m&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=o,this.msg=this.strm.msg},k.Deflate=n,k.deflate=l,k.deflateRaw=function(o,p){return(p=p||{}).raw=!0,l(o,p)},k.gzip=function(o,p){return(p=p||{}).gzip=!0,l(o,p)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(y,F,k){var c=y("./zlib/inflate"),i=y("./utils/common"),a=y("./utils/strings"),d=y("./zlib/constants"),b=y("./zlib/messages"),v=y("./zlib/zstream"),m=y("./zlib/gzheader"),g=Object.prototype.toString;function r(n){if(!(this instanceof r))return new r(n);this.options=i.assign({chunkSize:16384,windowBits:0,to:""},n||{});var l=this.options;l.raw&&0<=l.windowBits&&l.windowBits<16&&(l.windowBits=-l.windowBits,l.windowBits===0&&(l.windowBits=-15)),!(0<=l.windowBits&&l.windowBits<16)||n&&n.windowBits||(l.windowBits+=32),15<l.windowBits&&l.windowBits<48&&(15&l.windowBits)==0&&(l.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new v,this.strm.avail_out=0;var o=c.inflateInit2(this.strm,l.windowBits);if(o!==d.Z_OK)throw new Error(b[o]);this.header=new m,c.inflateGetHeader(this.strm,this.header)}function f(n,l){var o=new r(l);if(o.push(n,!0),o.err)throw o.msg||b[o.err];return o.result}r.prototype.push=function(n,l){var o,p,x,S,_,O,P=this.strm,j=this.options.chunkSize,I=this.options.dictionary,W=!1;if(this.ended)return!1;p=l===~~l?l:l===!0?d.Z_FINISH:d.Z_NO_FLUSH,typeof n=="string"?P.input=a.binstring2buf(n):g.call(n)==="[object ArrayBuffer]"?P.input=new Uint8Array(n):P.input=n,P.next_in=0,P.avail_in=P.input.length;do{if(P.avail_out===0&&(P.output=new i.Buf8(j),P.next_out=0,P.avail_out=j),(o=c.inflate(P,d.Z_NO_FLUSH))===d.Z_NEED_DICT&&I&&(O=typeof I=="string"?a.string2buf(I):g.call(I)==="[object ArrayBuffer]"?new Uint8Array(I):I,o=c.inflateSetDictionary(this.strm,O)),o===d.Z_BUF_ERROR&&W===!0&&(o=d.Z_OK,W=!1),o!==d.Z_STREAM_END&&o!==d.Z_OK)return this.onEnd(o),!(this.ended=!0);P.next_out&&(P.avail_out!==0&&o!==d.Z_STREAM_END&&(P.avail_in!==0||p!==d.Z_FINISH&&p!==d.Z_SYNC_FLUSH)||(this.options.to==="string"?(x=a.utf8border(P.output,P.next_out),S=P.next_out-x,_=a.buf2string(P.output,x),P.next_out=S,P.avail_out=j-S,S&&i.arraySet(P.output,P.output,x,S,0),this.onData(_)):this.onData(i.shrinkBuf(P.output,P.next_out)))),P.avail_in===0&&P.avail_out===0&&(W=!0)}while((0<P.avail_in||P.avail_out===0)&&o!==d.Z_STREAM_END);return o===d.Z_STREAM_END&&(p=d.Z_FINISH),p===d.Z_FINISH?(o=c.inflateEnd(this.strm),this.onEnd(o),this.ended=!0,o===d.Z_OK):p!==d.Z_SYNC_FLUSH||(this.onEnd(d.Z_OK),!(P.avail_out=0))},r.prototype.onData=function(n){this.chunks.push(n)},r.prototype.onEnd=function(n){n===d.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=n,this.msg=this.strm.msg},k.Inflate=r,k.inflate=f,k.inflateRaw=function(n,l){return(l=l||{}).raw=!0,f(n,l)},k.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(y,F,k){var c=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";k.assign=function(d){for(var b=Array.prototype.slice.call(arguments,1);b.length;){var v=b.shift();if(v){if(typeof v!="object")throw new TypeError(v+"must be non-object");for(var m in v)v.hasOwnProperty(m)&&(d[m]=v[m])}}return d},k.shrinkBuf=function(d,b){return d.length===b?d:d.subarray?d.subarray(0,b):(d.length=b,d)};var i={arraySet:function(d,b,v,m,g){if(b.subarray&&d.subarray)d.set(b.subarray(v,v+m),g);else for(var r=0;r<m;r++)d[g+r]=b[v+r]},flattenChunks:function(d){var b,v,m,g,r,f;for(b=m=0,v=d.length;b<v;b++)m+=d[b].length;for(f=new Uint8Array(m),b=g=0,v=d.length;b<v;b++)r=d[b],f.set(r,g),g+=r.length;return f}},a={arraySet:function(d,b,v,m,g){for(var r=0;r<m;r++)d[g+r]=b[v+r]},flattenChunks:function(d){return[].concat.apply([],d)}};k.setTyped=function(d){d?(k.Buf8=Uint8Array,k.Buf16=Uint16Array,k.Buf32=Int32Array,k.assign(k,i)):(k.Buf8=Array,k.Buf16=Array,k.Buf32=Array,k.assign(k,a))},k.setTyped(c)},{}],42:[function(y,F,k){var c=y("./common"),i=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch{i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{a=!1}for(var d=new c.Buf8(256),b=0;b<256;b++)d[b]=252<=b?6:248<=b?5:240<=b?4:224<=b?3:192<=b?2:1;function v(m,g){if(g<65537&&(m.subarray&&a||!m.subarray&&i))return String.fromCharCode.apply(null,c.shrinkBuf(m,g));for(var r="",f=0;f<g;f++)r+=String.fromCharCode(m[f]);return r}d[254]=d[254]=1,k.string2buf=function(m){var g,r,f,n,l,o=m.length,p=0;for(n=0;n<o;n++)(64512&(r=m.charCodeAt(n)))==55296&&n+1<o&&(64512&(f=m.charCodeAt(n+1)))==56320&&(r=65536+(r-55296<<10)+(f-56320),n++),p+=r<128?1:r<2048?2:r<65536?3:4;for(g=new c.Buf8(p),n=l=0;l<p;n++)(64512&(r=m.charCodeAt(n)))==55296&&n+1<o&&(64512&(f=m.charCodeAt(n+1)))==56320&&(r=65536+(r-55296<<10)+(f-56320),n++),r<128?g[l++]=r:(r<2048?g[l++]=192|r>>>6:(r<65536?g[l++]=224|r>>>12:(g[l++]=240|r>>>18,g[l++]=128|r>>>12&63),g[l++]=128|r>>>6&63),g[l++]=128|63&r);return g},k.buf2binstring=function(m){return v(m,m.length)},k.binstring2buf=function(m){for(var g=new c.Buf8(m.length),r=0,f=g.length;r<f;r++)g[r]=m.charCodeAt(r);return g},k.buf2string=function(m,g){var r,f,n,l,o=g||m.length,p=new Array(2*o);for(r=f=0;r<o;)if((n=m[r++])<128)p[f++]=n;else if(4<(l=d[n]))p[f++]=65533,r+=l-1;else{for(n&=l===2?31:l===3?15:7;1<l&&r<o;)n=n<<6|63&m[r++],l--;1<l?p[f++]=65533:n<65536?p[f++]=n:(n-=65536,p[f++]=55296|n>>10&1023,p[f++]=56320|1023&n)}return v(p,f)},k.utf8border=function(m,g){var r;for((g=g||m.length)>m.length&&(g=m.length),r=g-1;0<=r&&(192&m[r])==128;)r--;return r<0||r===0?g:r+d[m[r]]>g?r:g}},{"./common":41}],43:[function(y,F,k){F.exports=function(c,i,a,d){for(var b=65535&c|0,v=c>>>16&65535|0,m=0;a!==0;){for(a-=m=2e3<a?2e3:a;v=v+(b=b+i[d++]|0)|0,--m;);b%=65521,v%=65521}return b|v<<16|0}},{}],44:[function(y,F,k){F.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(y,F,k){var c=(function(){for(var i,a=[],d=0;d<256;d++){i=d;for(var b=0;b<8;b++)i=1&i?3988292384^i>>>1:i>>>1;a[d]=i}return a})();F.exports=function(i,a,d,b){var v=c,m=b+d;i^=-1;for(var g=b;g<m;g++)i=i>>>8^v[255&(i^a[g])];return-1^i}},{}],46:[function(y,F,k){var c,i=y("../utils/common"),a=y("./trees"),d=y("./adler32"),b=y("./crc32"),v=y("./messages"),m=0,g=4,r=0,f=-2,n=-1,l=4,o=2,p=8,x=9,S=286,_=30,O=19,P=2*S+1,j=15,I=3,W=258,$=W+I+1,h=42,R=113,t=1,z=2,q=3,L=4;function X(e,T){return e.msg=v[T],T}function U(e){return(e<<1)-(4<e?9:0)}function J(e){for(var T=e.length;0<=--T;)e[T]=0}function A(e){var T=e.state,E=T.pending;E>e.avail_out&&(E=e.avail_out),E!==0&&(i.arraySet(e.output,T.pending_buf,T.pending_out,E,e.next_out),e.next_out+=E,T.pending_out+=E,e.total_out+=E,e.avail_out-=E,T.pending-=E,T.pending===0&&(T.pending_out=0))}function C(e,T){a._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,T),e.block_start=e.strstart,A(e.strm)}function V(e,T){e.pending_buf[e.pending++]=T}function H(e,T){e.pending_buf[e.pending++]=T>>>8&255,e.pending_buf[e.pending++]=255&T}function K(e,T){var E,u,s=e.max_chain_length,w=e.strstart,D=e.prev_length,B=e.nice_match,N=e.strstart>e.w_size-$?e.strstart-(e.w_size-$):0,M=e.window,Y=e.w_mask,G=e.prev,Z=e.strstart+W,ne=M[w+D-1],ee=M[w+D];e.prev_length>=e.good_match&&(s>>=2),B>e.lookahead&&(B=e.lookahead);do if(M[(E=T)+D]===ee&&M[E+D-1]===ne&&M[E]===M[w]&&M[++E]===M[w+1]){w+=2,E++;do;while(M[++w]===M[++E]&&M[++w]===M[++E]&&M[++w]===M[++E]&&M[++w]===M[++E]&&M[++w]===M[++E]&&M[++w]===M[++E]&&M[++w]===M[++E]&&M[++w]===M[++E]&&w<Z);if(u=W-(Z-w),w=Z-W,D<u){if(e.match_start=T,B<=(D=u))break;ne=M[w+D-1],ee=M[w+D]}}while((T=G[T&Y])>N&&--s!=0);return D<=e.lookahead?D:e.lookahead}function ae(e){var T,E,u,s,w,D,B,N,M,Y,G=e.w_size;do{if(s=e.window_size-e.lookahead-e.strstart,e.strstart>=G+(G-$)){for(i.arraySet(e.window,e.window,G,G,0),e.match_start-=G,e.strstart-=G,e.block_start-=G,T=E=e.hash_size;u=e.head[--T],e.head[T]=G<=u?u-G:0,--E;);for(T=E=G;u=e.prev[--T],e.prev[T]=G<=u?u-G:0,--E;);s+=G}if(e.strm.avail_in===0)break;if(D=e.strm,B=e.window,N=e.strstart+e.lookahead,M=s,Y=void 0,Y=D.avail_in,M<Y&&(Y=M),E=Y===0?0:(D.avail_in-=Y,i.arraySet(B,D.input,D.next_in,Y,N),D.state.wrap===1?D.adler=d(D.adler,B,Y,N):D.state.wrap===2&&(D.adler=b(D.adler,B,Y,N)),D.next_in+=Y,D.total_in+=Y,Y),e.lookahead+=E,e.lookahead+e.insert>=I)for(w=e.strstart-e.insert,e.ins_h=e.window[w],e.ins_h=(e.ins_h<<e.hash_shift^e.window[w+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[w+I-1])&e.hash_mask,e.prev[w&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=w,w++,e.insert--,!(e.lookahead+e.insert<I)););}while(e.lookahead<$&&e.strm.avail_in!==0)}function ie(e,T){for(var E,u;;){if(e.lookahead<$){if(ae(e),e.lookahead<$&&T===m)return t;if(e.lookahead===0)break}if(E=0,e.lookahead>=I&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,E=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),E!==0&&e.strstart-E<=e.w_size-$&&(e.match_length=K(e,E)),e.match_length>=I)if(u=a._tr_tally(e,e.strstart-e.match_start,e.match_length-I),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=I){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,E=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else u=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(u&&(C(e,!1),e.strm.avail_out===0))return t}return e.insert=e.strstart<I-1?e.strstart:I-1,T===g?(C(e,!0),e.strm.avail_out===0?q:L):e.last_lit&&(C(e,!1),e.strm.avail_out===0)?t:z}function Q(e,T){for(var E,u,s;;){if(e.lookahead<$){if(ae(e),e.lookahead<$&&T===m)return t;if(e.lookahead===0)break}if(E=0,e.lookahead>=I&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,E=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=I-1,E!==0&&e.prev_length<e.max_lazy_match&&e.strstart-E<=e.w_size-$&&(e.match_length=K(e,E),e.match_length<=5&&(e.strategy===1||e.match_length===I&&4096<e.strstart-e.match_start)&&(e.match_length=I-1)),e.prev_length>=I&&e.match_length<=e.prev_length){for(s=e.strstart+e.lookahead-I,u=a._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-I),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=s&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,E=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=I-1,e.strstart++,u&&(C(e,!1),e.strm.avail_out===0))return t}else if(e.match_available){if((u=a._tr_tally(e,0,e.window[e.strstart-1]))&&C(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return t}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(u=a._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<I-1?e.strstart:I-1,T===g?(C(e,!0),e.strm.avail_out===0?q:L):e.last_lit&&(C(e,!1),e.strm.avail_out===0)?t:z}function te(e,T,E,u,s){this.good_length=e,this.max_lazy=T,this.nice_length=E,this.max_chain=u,this.func=s}function se(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=p,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*P),this.dyn_dtree=new i.Buf16(2*(2*_+1)),this.bl_tree=new i.Buf16(2*(2*O+1)),J(this.dyn_ltree),J(this.dyn_dtree),J(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(j+1),this.heap=new i.Buf16(2*S+1),J(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*S+1),J(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function re(e){var T;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=o,(T=e.state).pending=0,T.pending_out=0,T.wrap<0&&(T.wrap=-T.wrap),T.status=T.wrap?h:R,e.adler=T.wrap===2?0:1,T.last_flush=m,a._tr_init(T),r):X(e,f)}function ue(e){var T=re(e);return T===r&&(function(E){E.window_size=2*E.w_size,J(E.head),E.max_lazy_match=c[E.level].max_lazy,E.good_match=c[E.level].good_length,E.nice_match=c[E.level].nice_length,E.max_chain_length=c[E.level].max_chain,E.strstart=0,E.block_start=0,E.lookahead=0,E.insert=0,E.match_length=E.prev_length=I-1,E.match_available=0,E.ins_h=0})(e.state),T}function le(e,T,E,u,s,w){if(!e)return f;var D=1;if(T===n&&(T=6),u<0?(D=0,u=-u):15<u&&(D=2,u-=16),s<1||x<s||E!==p||u<8||15<u||T<0||9<T||w<0||l<w)return X(e,f);u===8&&(u=9);var B=new se;return(e.state=B).strm=e,B.wrap=D,B.gzhead=null,B.w_bits=u,B.w_size=1<<B.w_bits,B.w_mask=B.w_size-1,B.hash_bits=s+7,B.hash_size=1<<B.hash_bits,B.hash_mask=B.hash_size-1,B.hash_shift=~~((B.hash_bits+I-1)/I),B.window=new i.Buf8(2*B.w_size),B.head=new i.Buf16(B.hash_size),B.prev=new i.Buf16(B.w_size),B.lit_bufsize=1<<s+6,B.pending_buf_size=4*B.lit_bufsize,B.pending_buf=new i.Buf8(B.pending_buf_size),B.d_buf=1*B.lit_bufsize,B.l_buf=3*B.lit_bufsize,B.level=T,B.strategy=w,B.method=E,ue(e)}c=[new te(0,0,0,0,function(e,T){var E=65535;for(E>e.pending_buf_size-5&&(E=e.pending_buf_size-5);;){if(e.lookahead<=1){if(ae(e),e.lookahead===0&&T===m)return t;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var u=e.block_start+E;if((e.strstart===0||e.strstart>=u)&&(e.lookahead=e.strstart-u,e.strstart=u,C(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-$&&(C(e,!1),e.strm.avail_out===0))return t}return e.insert=0,T===g?(C(e,!0),e.strm.avail_out===0?q:L):(e.strstart>e.block_start&&(C(e,!1),e.strm.avail_out),t)}),new te(4,4,8,4,ie),new te(4,5,16,8,ie),new te(4,6,32,32,ie),new te(4,4,16,16,Q),new te(8,16,32,32,Q),new te(8,16,128,128,Q),new te(8,32,128,256,Q),new te(32,128,258,1024,Q),new te(32,258,258,4096,Q)],k.deflateInit=function(e,T){return le(e,T,p,15,8,0)},k.deflateInit2=le,k.deflateReset=ue,k.deflateResetKeep=re,k.deflateSetHeader=function(e,T){return e&&e.state?e.state.wrap!==2?f:(e.state.gzhead=T,r):f},k.deflate=function(e,T){var E,u,s,w;if(!e||!e.state||5<T||T<0)return e?X(e,f):f;if(u=e.state,!e.output||!e.input&&e.avail_in!==0||u.status===666&&T!==g)return X(e,e.avail_out===0?-5:f);if(u.strm=e,E=u.last_flush,u.last_flush=T,u.status===h)if(u.wrap===2)e.adler=0,V(u,31),V(u,139),V(u,8),u.gzhead?(V(u,(u.gzhead.text?1:0)+(u.gzhead.hcrc?2:0)+(u.gzhead.extra?4:0)+(u.gzhead.name?8:0)+(u.gzhead.comment?16:0)),V(u,255&u.gzhead.time),V(u,u.gzhead.time>>8&255),V(u,u.gzhead.time>>16&255),V(u,u.gzhead.time>>24&255),V(u,u.level===9?2:2<=u.strategy||u.level<2?4:0),V(u,255&u.gzhead.os),u.gzhead.extra&&u.gzhead.extra.length&&(V(u,255&u.gzhead.extra.length),V(u,u.gzhead.extra.length>>8&255)),u.gzhead.hcrc&&(e.adler=b(e.adler,u.pending_buf,u.pending,0)),u.gzindex=0,u.status=69):(V(u,0),V(u,0),V(u,0),V(u,0),V(u,0),V(u,u.level===9?2:2<=u.strategy||u.level<2?4:0),V(u,3),u.status=R);else{var D=p+(u.w_bits-8<<4)<<8;D|=(2<=u.strategy||u.level<2?0:u.level<6?1:u.level===6?2:3)<<6,u.strstart!==0&&(D|=32),D+=31-D%31,u.status=R,H(u,D),u.strstart!==0&&(H(u,e.adler>>>16),H(u,65535&e.adler)),e.adler=1}if(u.status===69)if(u.gzhead.extra){for(s=u.pending;u.gzindex<(65535&u.gzhead.extra.length)&&(u.pending!==u.pending_buf_size||(u.gzhead.hcrc&&u.pending>s&&(e.adler=b(e.adler,u.pending_buf,u.pending-s,s)),A(e),s=u.pending,u.pending!==u.pending_buf_size));)V(u,255&u.gzhead.extra[u.gzindex]),u.gzindex++;u.gzhead.hcrc&&u.pending>s&&(e.adler=b(e.adler,u.pending_buf,u.pending-s,s)),u.gzindex===u.gzhead.extra.length&&(u.gzindex=0,u.status=73)}else u.status=73;if(u.status===73)if(u.gzhead.name){s=u.pending;do{if(u.pending===u.pending_buf_size&&(u.gzhead.hcrc&&u.pending>s&&(e.adler=b(e.adler,u.pending_buf,u.pending-s,s)),A(e),s=u.pending,u.pending===u.pending_buf_size)){w=1;break}w=u.gzindex<u.gzhead.name.length?255&u.gzhead.name.charCodeAt(u.gzindex++):0,V(u,w)}while(w!==0);u.gzhead.hcrc&&u.pending>s&&(e.adler=b(e.adler,u.pending_buf,u.pending-s,s)),w===0&&(u.gzindex=0,u.status=91)}else u.status=91;if(u.status===91)if(u.gzhead.comment){s=u.pending;do{if(u.pending===u.pending_buf_size&&(u.gzhead.hcrc&&u.pending>s&&(e.adler=b(e.adler,u.pending_buf,u.pending-s,s)),A(e),s=u.pending,u.pending===u.pending_buf_size)){w=1;break}w=u.gzindex<u.gzhead.comment.length?255&u.gzhead.comment.charCodeAt(u.gzindex++):0,V(u,w)}while(w!==0);u.gzhead.hcrc&&u.pending>s&&(e.adler=b(e.adler,u.pending_buf,u.pending-s,s)),w===0&&(u.status=103)}else u.status=103;if(u.status===103&&(u.gzhead.hcrc?(u.pending+2>u.pending_buf_size&&A(e),u.pending+2<=u.pending_buf_size&&(V(u,255&e.adler),V(u,e.adler>>8&255),e.adler=0,u.status=R)):u.status=R),u.pending!==0){if(A(e),e.avail_out===0)return u.last_flush=-1,r}else if(e.avail_in===0&&U(T)<=U(E)&&T!==g)return X(e,-5);if(u.status===666&&e.avail_in!==0)return X(e,-5);if(e.avail_in!==0||u.lookahead!==0||T!==m&&u.status!==666){var B=u.strategy===2?(function(N,M){for(var Y;;){if(N.lookahead===0&&(ae(N),N.lookahead===0)){if(M===m)return t;break}if(N.match_length=0,Y=a._tr_tally(N,0,N.window[N.strstart]),N.lookahead--,N.strstart++,Y&&(C(N,!1),N.strm.avail_out===0))return t}return N.insert=0,M===g?(C(N,!0),N.strm.avail_out===0?q:L):N.last_lit&&(C(N,!1),N.strm.avail_out===0)?t:z})(u,T):u.strategy===3?(function(N,M){for(var Y,G,Z,ne,ee=N.window;;){if(N.lookahead<=W){if(ae(N),N.lookahead<=W&&M===m)return t;if(N.lookahead===0)break}if(N.match_length=0,N.lookahead>=I&&0<N.strstart&&(G=ee[Z=N.strstart-1])===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]){ne=N.strstart+W;do;while(G===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]&&G===ee[++Z]&&Z<ne);N.match_length=W-(ne-Z),N.match_length>N.lookahead&&(N.match_length=N.lookahead)}if(N.match_length>=I?(Y=a._tr_tally(N,1,N.match_length-I),N.lookahead-=N.match_length,N.strstart+=N.match_length,N.match_length=0):(Y=a._tr_tally(N,0,N.window[N.strstart]),N.lookahead--,N.strstart++),Y&&(C(N,!1),N.strm.avail_out===0))return t}return N.insert=0,M===g?(C(N,!0),N.strm.avail_out===0?q:L):N.last_lit&&(C(N,!1),N.strm.avail_out===0)?t:z})(u,T):c[u.level].func(u,T);if(B!==q&&B!==L||(u.status=666),B===t||B===q)return e.avail_out===0&&(u.last_flush=-1),r;if(B===z&&(T===1?a._tr_align(u):T!==5&&(a._tr_stored_block(u,0,0,!1),T===3&&(J(u.head),u.lookahead===0&&(u.strstart=0,u.block_start=0,u.insert=0))),A(e),e.avail_out===0))return u.last_flush=-1,r}return T!==g?r:u.wrap<=0?1:(u.wrap===2?(V(u,255&e.adler),V(u,e.adler>>8&255),V(u,e.adler>>16&255),V(u,e.adler>>24&255),V(u,255&e.total_in),V(u,e.total_in>>8&255),V(u,e.total_in>>16&255),V(u,e.total_in>>24&255)):(H(u,e.adler>>>16),H(u,65535&e.adler)),A(e),0<u.wrap&&(u.wrap=-u.wrap),u.pending!==0?r:1)},k.deflateEnd=function(e){var T;return e&&e.state?(T=e.state.status)!==h&&T!==69&&T!==73&&T!==91&&T!==103&&T!==R&&T!==666?X(e,f):(e.state=null,T===R?X(e,-3):r):f},k.deflateSetDictionary=function(e,T){var E,u,s,w,D,B,N,M,Y=T.length;if(!e||!e.state||(w=(E=e.state).wrap)===2||w===1&&E.status!==h||E.lookahead)return f;for(w===1&&(e.adler=d(e.adler,T,Y,0)),E.wrap=0,Y>=E.w_size&&(w===0&&(J(E.head),E.strstart=0,E.block_start=0,E.insert=0),M=new i.Buf8(E.w_size),i.arraySet(M,T,Y-E.w_size,E.w_size,0),T=M,Y=E.w_size),D=e.avail_in,B=e.next_in,N=e.input,e.avail_in=Y,e.next_in=0,e.input=T,ae(E);E.lookahead>=I;){for(u=E.strstart,s=E.lookahead-(I-1);E.ins_h=(E.ins_h<<E.hash_shift^E.window[u+I-1])&E.hash_mask,E.prev[u&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=u,u++,--s;);E.strstart=u,E.lookahead=I-1,ae(E)}return E.strstart+=E.lookahead,E.block_start=E.strstart,E.insert=E.lookahead,E.lookahead=0,E.match_length=E.prev_length=I-1,E.match_available=0,e.next_in=B,e.input=N,e.avail_in=D,E.wrap=w,r},k.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(y,F,k){F.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(y,F,k){F.exports=function(c,i){var a,d,b,v,m,g,r,f,n,l,o,p,x,S,_,O,P,j,I,W,$,h,R,t,z;a=c.state,d=c.next_in,t=c.input,b=d+(c.avail_in-5),v=c.next_out,z=c.output,m=v-(i-c.avail_out),g=v+(c.avail_out-257),r=a.dmax,f=a.wsize,n=a.whave,l=a.wnext,o=a.window,p=a.hold,x=a.bits,S=a.lencode,_=a.distcode,O=(1<<a.lenbits)-1,P=(1<<a.distbits)-1;e:do{x<15&&(p+=t[d++]<<x,x+=8,p+=t[d++]<<x,x+=8),j=S[p&O];t:for(;;){if(p>>>=I=j>>>24,x-=I,(I=j>>>16&255)===0)z[v++]=65535&j;else{if(!(16&I)){if((64&I)==0){j=S[(65535&j)+(p&(1<<I)-1)];continue t}if(32&I){a.mode=12;break e}c.msg="invalid literal/length code",a.mode=30;break e}W=65535&j,(I&=15)&&(x<I&&(p+=t[d++]<<x,x+=8),W+=p&(1<<I)-1,p>>>=I,x-=I),x<15&&(p+=t[d++]<<x,x+=8,p+=t[d++]<<x,x+=8),j=_[p&P];n:for(;;){if(p>>>=I=j>>>24,x-=I,!(16&(I=j>>>16&255))){if((64&I)==0){j=_[(65535&j)+(p&(1<<I)-1)];continue n}c.msg="invalid distance code",a.mode=30;break e}if($=65535&j,x<(I&=15)&&(p+=t[d++]<<x,(x+=8)<I&&(p+=t[d++]<<x,x+=8)),r<($+=p&(1<<I)-1)){c.msg="invalid distance too far back",a.mode=30;break e}if(p>>>=I,x-=I,(I=v-m)<$){if(n<(I=$-I)&&a.sane){c.msg="invalid distance too far back",a.mode=30;break e}if(R=o,(h=0)===l){if(h+=f-I,I<W){for(W-=I;z[v++]=o[h++],--I;);h=v-$,R=z}}else if(l<I){if(h+=f+l-I,(I-=l)<W){for(W-=I;z[v++]=o[h++],--I;);if(h=0,l<W){for(W-=I=l;z[v++]=o[h++],--I;);h=v-$,R=z}}}else if(h+=l-I,I<W){for(W-=I;z[v++]=o[h++],--I;);h=v-$,R=z}for(;2<W;)z[v++]=R[h++],z[v++]=R[h++],z[v++]=R[h++],W-=3;W&&(z[v++]=R[h++],1<W&&(z[v++]=R[h++]))}else{for(h=v-$;z[v++]=z[h++],z[v++]=z[h++],z[v++]=z[h++],2<(W-=3););W&&(z[v++]=z[h++],1<W&&(z[v++]=z[h++]))}break}}break}}while(d<b&&v<g);d-=W=x>>3,p&=(1<<(x-=W<<3))-1,c.next_in=d,c.next_out=v,c.avail_in=d<b?b-d+5:5-(d-b),c.avail_out=v<g?g-v+257:257-(v-g),a.hold=p,a.bits=x}},{}],49:[function(y,F,k){var c=y("../utils/common"),i=y("./adler32"),a=y("./crc32"),d=y("./inffast"),b=y("./inftrees"),v=1,m=2,g=0,r=-2,f=1,n=852,l=592;function o(h){return(h>>>24&255)+(h>>>8&65280)+((65280&h)<<8)+((255&h)<<24)}function p(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new c.Buf16(320),this.work=new c.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function x(h){var R;return h&&h.state?(R=h.state,h.total_in=h.total_out=R.total=0,h.msg="",R.wrap&&(h.adler=1&R.wrap),R.mode=f,R.last=0,R.havedict=0,R.dmax=32768,R.head=null,R.hold=0,R.bits=0,R.lencode=R.lendyn=new c.Buf32(n),R.distcode=R.distdyn=new c.Buf32(l),R.sane=1,R.back=-1,g):r}function S(h){var R;return h&&h.state?((R=h.state).wsize=0,R.whave=0,R.wnext=0,x(h)):r}function _(h,R){var t,z;return h&&h.state?(z=h.state,R<0?(t=0,R=-R):(t=1+(R>>4),R<48&&(R&=15)),R&&(R<8||15<R)?r:(z.window!==null&&z.wbits!==R&&(z.window=null),z.wrap=t,z.wbits=R,S(h))):r}function O(h,R){var t,z;return h?(z=new p,(h.state=z).window=null,(t=_(h,R))!==g&&(h.state=null),t):r}var P,j,I=!0;function W(h){if(I){var R;for(P=new c.Buf32(512),j=new c.Buf32(32),R=0;R<144;)h.lens[R++]=8;for(;R<256;)h.lens[R++]=9;for(;R<280;)h.lens[R++]=7;for(;R<288;)h.lens[R++]=8;for(b(v,h.lens,0,288,P,0,h.work,{bits:9}),R=0;R<32;)h.lens[R++]=5;b(m,h.lens,0,32,j,0,h.work,{bits:5}),I=!1}h.lencode=P,h.lenbits=9,h.distcode=j,h.distbits=5}function $(h,R,t,z){var q,L=h.state;return L.window===null&&(L.wsize=1<<L.wbits,L.wnext=0,L.whave=0,L.window=new c.Buf8(L.wsize)),z>=L.wsize?(c.arraySet(L.window,R,t-L.wsize,L.wsize,0),L.wnext=0,L.whave=L.wsize):(z<(q=L.wsize-L.wnext)&&(q=z),c.arraySet(L.window,R,t-z,q,L.wnext),(z-=q)?(c.arraySet(L.window,R,t-z,z,0),L.wnext=z,L.whave=L.wsize):(L.wnext+=q,L.wnext===L.wsize&&(L.wnext=0),L.whave<L.wsize&&(L.whave+=q))),0}k.inflateReset=S,k.inflateReset2=_,k.inflateResetKeep=x,k.inflateInit=function(h){return O(h,15)},k.inflateInit2=O,k.inflate=function(h,R){var t,z,q,L,X,U,J,A,C,V,H,K,ae,ie,Q,te,se,re,ue,le,e,T,E,u,s=0,w=new c.Buf8(4),D=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!h||!h.state||!h.output||!h.input&&h.avail_in!==0)return r;(t=h.state).mode===12&&(t.mode=13),X=h.next_out,q=h.output,J=h.avail_out,L=h.next_in,z=h.input,U=h.avail_in,A=t.hold,C=t.bits,V=U,H=J,T=g;e:for(;;)switch(t.mode){case f:if(t.wrap===0){t.mode=13;break}for(;C<16;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(2&t.wrap&&A===35615){w[t.check=0]=255&A,w[1]=A>>>8&255,t.check=a(t.check,w,2,0),C=A=0,t.mode=2;break}if(t.flags=0,t.head&&(t.head.done=!1),!(1&t.wrap)||(((255&A)<<8)+(A>>8))%31){h.msg="incorrect header check",t.mode=30;break}if((15&A)!=8){h.msg="unknown compression method",t.mode=30;break}if(C-=4,e=8+(15&(A>>>=4)),t.wbits===0)t.wbits=e;else if(e>t.wbits){h.msg="invalid window size",t.mode=30;break}t.dmax=1<<e,h.adler=t.check=1,t.mode=512&A?10:12,C=A=0;break;case 2:for(;C<16;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(t.flags=A,(255&t.flags)!=8){h.msg="unknown compression method",t.mode=30;break}if(57344&t.flags){h.msg="unknown header flags set",t.mode=30;break}t.head&&(t.head.text=A>>8&1),512&t.flags&&(w[0]=255&A,w[1]=A>>>8&255,t.check=a(t.check,w,2,0)),C=A=0,t.mode=3;case 3:for(;C<32;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}t.head&&(t.head.time=A),512&t.flags&&(w[0]=255&A,w[1]=A>>>8&255,w[2]=A>>>16&255,w[3]=A>>>24&255,t.check=a(t.check,w,4,0)),C=A=0,t.mode=4;case 4:for(;C<16;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}t.head&&(t.head.xflags=255&A,t.head.os=A>>8),512&t.flags&&(w[0]=255&A,w[1]=A>>>8&255,t.check=a(t.check,w,2,0)),C=A=0,t.mode=5;case 5:if(1024&t.flags){for(;C<16;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}t.length=A,t.head&&(t.head.extra_len=A),512&t.flags&&(w[0]=255&A,w[1]=A>>>8&255,t.check=a(t.check,w,2,0)),C=A=0}else t.head&&(t.head.extra=null);t.mode=6;case 6:if(1024&t.flags&&(U<(K=t.length)&&(K=U),K&&(t.head&&(e=t.head.extra_len-t.length,t.head.extra||(t.head.extra=new Array(t.head.extra_len)),c.arraySet(t.head.extra,z,L,K,e)),512&t.flags&&(t.check=a(t.check,z,K,L)),U-=K,L+=K,t.length-=K),t.length))break e;t.length=0,t.mode=7;case 7:if(2048&t.flags){if(U===0)break e;for(K=0;e=z[L+K++],t.head&&e&&t.length<65536&&(t.head.name+=String.fromCharCode(e)),e&&K<U;);if(512&t.flags&&(t.check=a(t.check,z,K,L)),U-=K,L+=K,e)break e}else t.head&&(t.head.name=null);t.length=0,t.mode=8;case 8:if(4096&t.flags){if(U===0)break e;for(K=0;e=z[L+K++],t.head&&e&&t.length<65536&&(t.head.comment+=String.fromCharCode(e)),e&&K<U;);if(512&t.flags&&(t.check=a(t.check,z,K,L)),U-=K,L+=K,e)break e}else t.head&&(t.head.comment=null);t.mode=9;case 9:if(512&t.flags){for(;C<16;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(A!==(65535&t.check)){h.msg="header crc mismatch",t.mode=30;break}C=A=0}t.head&&(t.head.hcrc=t.flags>>9&1,t.head.done=!0),h.adler=t.check=0,t.mode=12;break;case 10:for(;C<32;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}h.adler=t.check=o(A),C=A=0,t.mode=11;case 11:if(t.havedict===0)return h.next_out=X,h.avail_out=J,h.next_in=L,h.avail_in=U,t.hold=A,t.bits=C,2;h.adler=t.check=1,t.mode=12;case 12:if(R===5||R===6)break e;case 13:if(t.last){A>>>=7&C,C-=7&C,t.mode=27;break}for(;C<3;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}switch(t.last=1&A,C-=1,3&(A>>>=1)){case 0:t.mode=14;break;case 1:if(W(t),t.mode=20,R!==6)break;A>>>=2,C-=2;break e;case 2:t.mode=17;break;case 3:h.msg="invalid block type",t.mode=30}A>>>=2,C-=2;break;case 14:for(A>>>=7&C,C-=7&C;C<32;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if((65535&A)!=(A>>>16^65535)){h.msg="invalid stored block lengths",t.mode=30;break}if(t.length=65535&A,C=A=0,t.mode=15,R===6)break e;case 15:t.mode=16;case 16:if(K=t.length){if(U<K&&(K=U),J<K&&(K=J),K===0)break e;c.arraySet(q,z,L,K,X),U-=K,L+=K,J-=K,X+=K,t.length-=K;break}t.mode=12;break;case 17:for(;C<14;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(t.nlen=257+(31&A),A>>>=5,C-=5,t.ndist=1+(31&A),A>>>=5,C-=5,t.ncode=4+(15&A),A>>>=4,C-=4,286<t.nlen||30<t.ndist){h.msg="too many length or distance symbols",t.mode=30;break}t.have=0,t.mode=18;case 18:for(;t.have<t.ncode;){for(;C<3;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}t.lens[D[t.have++]]=7&A,A>>>=3,C-=3}for(;t.have<19;)t.lens[D[t.have++]]=0;if(t.lencode=t.lendyn,t.lenbits=7,E={bits:t.lenbits},T=b(0,t.lens,0,19,t.lencode,0,t.work,E),t.lenbits=E.bits,T){h.msg="invalid code lengths set",t.mode=30;break}t.have=0,t.mode=19;case 19:for(;t.have<t.nlen+t.ndist;){for(;te=(s=t.lencode[A&(1<<t.lenbits)-1])>>>16&255,se=65535&s,!((Q=s>>>24)<=C);){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(se<16)A>>>=Q,C-=Q,t.lens[t.have++]=se;else{if(se===16){for(u=Q+2;C<u;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(A>>>=Q,C-=Q,t.have===0){h.msg="invalid bit length repeat",t.mode=30;break}e=t.lens[t.have-1],K=3+(3&A),A>>>=2,C-=2}else if(se===17){for(u=Q+3;C<u;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}C-=Q,e=0,K=3+(7&(A>>>=Q)),A>>>=3,C-=3}else{for(u=Q+7;C<u;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}C-=Q,e=0,K=11+(127&(A>>>=Q)),A>>>=7,C-=7}if(t.have+K>t.nlen+t.ndist){h.msg="invalid bit length repeat",t.mode=30;break}for(;K--;)t.lens[t.have++]=e}}if(t.mode===30)break;if(t.lens[256]===0){h.msg="invalid code -- missing end-of-block",t.mode=30;break}if(t.lenbits=9,E={bits:t.lenbits},T=b(v,t.lens,0,t.nlen,t.lencode,0,t.work,E),t.lenbits=E.bits,T){h.msg="invalid literal/lengths set",t.mode=30;break}if(t.distbits=6,t.distcode=t.distdyn,E={bits:t.distbits},T=b(m,t.lens,t.nlen,t.ndist,t.distcode,0,t.work,E),t.distbits=E.bits,T){h.msg="invalid distances set",t.mode=30;break}if(t.mode=20,R===6)break e;case 20:t.mode=21;case 21:if(6<=U&&258<=J){h.next_out=X,h.avail_out=J,h.next_in=L,h.avail_in=U,t.hold=A,t.bits=C,d(h,H),X=h.next_out,q=h.output,J=h.avail_out,L=h.next_in,z=h.input,U=h.avail_in,A=t.hold,C=t.bits,t.mode===12&&(t.back=-1);break}for(t.back=0;te=(s=t.lencode[A&(1<<t.lenbits)-1])>>>16&255,se=65535&s,!((Q=s>>>24)<=C);){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(te&&(240&te)==0){for(re=Q,ue=te,le=se;te=(s=t.lencode[le+((A&(1<<re+ue)-1)>>re)])>>>16&255,se=65535&s,!(re+(Q=s>>>24)<=C);){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}A>>>=re,C-=re,t.back+=re}if(A>>>=Q,C-=Q,t.back+=Q,t.length=se,te===0){t.mode=26;break}if(32&te){t.back=-1,t.mode=12;break}if(64&te){h.msg="invalid literal/length code",t.mode=30;break}t.extra=15&te,t.mode=22;case 22:if(t.extra){for(u=t.extra;C<u;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}t.length+=A&(1<<t.extra)-1,A>>>=t.extra,C-=t.extra,t.back+=t.extra}t.was=t.length,t.mode=23;case 23:for(;te=(s=t.distcode[A&(1<<t.distbits)-1])>>>16&255,se=65535&s,!((Q=s>>>24)<=C);){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if((240&te)==0){for(re=Q,ue=te,le=se;te=(s=t.distcode[le+((A&(1<<re+ue)-1)>>re)])>>>16&255,se=65535&s,!(re+(Q=s>>>24)<=C);){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}A>>>=re,C-=re,t.back+=re}if(A>>>=Q,C-=Q,t.back+=Q,64&te){h.msg="invalid distance code",t.mode=30;break}t.offset=se,t.extra=15&te,t.mode=24;case 24:if(t.extra){for(u=t.extra;C<u;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}t.offset+=A&(1<<t.extra)-1,A>>>=t.extra,C-=t.extra,t.back+=t.extra}if(t.offset>t.dmax){h.msg="invalid distance too far back",t.mode=30;break}t.mode=25;case 25:if(J===0)break e;if(K=H-J,t.offset>K){if((K=t.offset-K)>t.whave&&t.sane){h.msg="invalid distance too far back",t.mode=30;break}ae=K>t.wnext?(K-=t.wnext,t.wsize-K):t.wnext-K,K>t.length&&(K=t.length),ie=t.window}else ie=q,ae=X-t.offset,K=t.length;for(J<K&&(K=J),J-=K,t.length-=K;q[X++]=ie[ae++],--K;);t.length===0&&(t.mode=21);break;case 26:if(J===0)break e;q[X++]=t.length,J--,t.mode=21;break;case 27:if(t.wrap){for(;C<32;){if(U===0)break e;U--,A|=z[L++]<<C,C+=8}if(H-=J,h.total_out+=H,t.total+=H,H&&(h.adler=t.check=t.flags?a(t.check,q,H,X-H):i(t.check,q,H,X-H)),H=J,(t.flags?A:o(A))!==t.check){h.msg="incorrect data check",t.mode=30;break}C=A=0}t.mode=28;case 28:if(t.wrap&&t.flags){for(;C<32;){if(U===0)break e;U--,A+=z[L++]<<C,C+=8}if(A!==(4294967295&t.total)){h.msg="incorrect length check",t.mode=30;break}C=A=0}t.mode=29;case 29:T=1;break e;case 30:T=-3;break e;case 31:return-4;case 32:default:return r}return h.next_out=X,h.avail_out=J,h.next_in=L,h.avail_in=U,t.hold=A,t.bits=C,(t.wsize||H!==h.avail_out&&t.mode<30&&(t.mode<27||R!==4))&&$(h,h.output,h.next_out,H-h.avail_out)?(t.mode=31,-4):(V-=h.avail_in,H-=h.avail_out,h.total_in+=V,h.total_out+=H,t.total+=H,t.wrap&&H&&(h.adler=t.check=t.flags?a(t.check,q,H,h.next_out-H):i(t.check,q,H,h.next_out-H)),h.data_type=t.bits+(t.last?64:0)+(t.mode===12?128:0)+(t.mode===20||t.mode===15?256:0),(V==0&&H===0||R===4)&&T===g&&(T=-5),T)},k.inflateEnd=function(h){if(!h||!h.state)return r;var R=h.state;return R.window&&(R.window=null),h.state=null,g},k.inflateGetHeader=function(h,R){var t;return h&&h.state?(2&(t=h.state).wrap)==0?r:((t.head=R).done=!1,g):r},k.inflateSetDictionary=function(h,R){var t,z=R.length;return h&&h.state?(t=h.state).wrap!==0&&t.mode!==11?r:t.mode===11&&i(1,R,z,0)!==t.check?-3:$(h,R,z,z)?(t.mode=31,-4):(t.havedict=1,g):r},k.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(y,F,k){var c=y("../utils/common"),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],d=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],b=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];F.exports=function(v,m,g,r,f,n,l,o){var p,x,S,_,O,P,j,I,W,$=o.bits,h=0,R=0,t=0,z=0,q=0,L=0,X=0,U=0,J=0,A=0,C=null,V=0,H=new c.Buf16(16),K=new c.Buf16(16),ae=null,ie=0;for(h=0;h<=15;h++)H[h]=0;for(R=0;R<r;R++)H[m[g+R]]++;for(q=$,z=15;1<=z&&H[z]===0;z--);if(z<q&&(q=z),z===0)return f[n++]=20971520,f[n++]=20971520,o.bits=1,0;for(t=1;t<z&&H[t]===0;t++);for(q<t&&(q=t),h=U=1;h<=15;h++)if(U<<=1,(U-=H[h])<0)return-1;if(0<U&&(v===0||z!==1))return-1;for(K[1]=0,h=1;h<15;h++)K[h+1]=K[h]+H[h];for(R=0;R<r;R++)m[g+R]!==0&&(l[K[m[g+R]]++]=R);if(P=v===0?(C=ae=l,19):v===1?(C=i,V-=257,ae=a,ie-=257,256):(C=d,ae=b,-1),h=t,O=n,X=R=A=0,S=-1,_=(J=1<<(L=q))-1,v===1&&852<J||v===2&&592<J)return 1;for(;;){for(j=h-X,W=l[R]<P?(I=0,l[R]):l[R]>P?(I=ae[ie+l[R]],C[V+l[R]]):(I=96,0),p=1<<h-X,t=x=1<<L;f[O+(A>>X)+(x-=p)]=j<<24|I<<16|W|0,x!==0;);for(p=1<<h-1;A&p;)p>>=1;if(p!==0?(A&=p-1,A+=p):A=0,R++,--H[h]==0){if(h===z)break;h=m[g+l[R]]}if(q<h&&(A&_)!==S){for(X===0&&(X=q),O+=t,U=1<<(L=h-X);L+X<z&&!((U-=H[L+X])<=0);)L++,U<<=1;if(J+=1<<L,v===1&&852<J||v===2&&592<J)return 1;f[S=A&_]=q<<24|L<<16|O-n|0}}return A!==0&&(f[O+A]=h-X<<24|64<<16|0),o.bits=q,0}},{"../utils/common":41}],51:[function(y,F,k){F.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(y,F,k){var c=y("../utils/common"),i=0,a=1;function d(s){for(var w=s.length;0<=--w;)s[w]=0}var b=0,v=29,m=256,g=m+1+v,r=30,f=19,n=2*g+1,l=15,o=16,p=7,x=256,S=16,_=17,O=18,P=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],j=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],I=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],W=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],$=new Array(2*(g+2));d($);var h=new Array(2*r);d(h);var R=new Array(512);d(R);var t=new Array(256);d(t);var z=new Array(v);d(z);var q,L,X,U=new Array(r);function J(s,w,D,B,N){this.static_tree=s,this.extra_bits=w,this.extra_base=D,this.elems=B,this.max_length=N,this.has_stree=s&&s.length}function A(s,w){this.dyn_tree=s,this.max_code=0,this.stat_desc=w}function C(s){return s<256?R[s]:R[256+(s>>>7)]}function V(s,w){s.pending_buf[s.pending++]=255&w,s.pending_buf[s.pending++]=w>>>8&255}function H(s,w,D){s.bi_valid>o-D?(s.bi_buf|=w<<s.bi_valid&65535,V(s,s.bi_buf),s.bi_buf=w>>o-s.bi_valid,s.bi_valid+=D-o):(s.bi_buf|=w<<s.bi_valid&65535,s.bi_valid+=D)}function K(s,w,D){H(s,D[2*w],D[2*w+1])}function ae(s,w){for(var D=0;D|=1&s,s>>>=1,D<<=1,0<--w;);return D>>>1}function ie(s,w,D){var B,N,M=new Array(l+1),Y=0;for(B=1;B<=l;B++)M[B]=Y=Y+D[B-1]<<1;for(N=0;N<=w;N++){var G=s[2*N+1];G!==0&&(s[2*N]=ae(M[G]++,G))}}function Q(s){var w;for(w=0;w<g;w++)s.dyn_ltree[2*w]=0;for(w=0;w<r;w++)s.dyn_dtree[2*w]=0;for(w=0;w<f;w++)s.bl_tree[2*w]=0;s.dyn_ltree[2*x]=1,s.opt_len=s.static_len=0,s.last_lit=s.matches=0}function te(s){8<s.bi_valid?V(s,s.bi_buf):0<s.bi_valid&&(s.pending_buf[s.pending++]=s.bi_buf),s.bi_buf=0,s.bi_valid=0}function se(s,w,D,B){var N=2*w,M=2*D;return s[N]<s[M]||s[N]===s[M]&&B[w]<=B[D]}function re(s,w,D){for(var B=s.heap[D],N=D<<1;N<=s.heap_len&&(N<s.heap_len&&se(w,s.heap[N+1],s.heap[N],s.depth)&&N++,!se(w,B,s.heap[N],s.depth));)s.heap[D]=s.heap[N],D=N,N<<=1;s.heap[D]=B}function ue(s,w,D){var B,N,M,Y,G=0;if(s.last_lit!==0)for(;B=s.pending_buf[s.d_buf+2*G]<<8|s.pending_buf[s.d_buf+2*G+1],N=s.pending_buf[s.l_buf+G],G++,B===0?K(s,N,w):(K(s,(M=t[N])+m+1,w),(Y=P[M])!==0&&H(s,N-=z[M],Y),K(s,M=C(--B),D),(Y=j[M])!==0&&H(s,B-=U[M],Y)),G<s.last_lit;);K(s,x,w)}function le(s,w){var D,B,N,M=w.dyn_tree,Y=w.stat_desc.static_tree,G=w.stat_desc.has_stree,Z=w.stat_desc.elems,ne=-1;for(s.heap_len=0,s.heap_max=n,D=0;D<Z;D++)M[2*D]!==0?(s.heap[++s.heap_len]=ne=D,s.depth[D]=0):M[2*D+1]=0;for(;s.heap_len<2;)M[2*(N=s.heap[++s.heap_len]=ne<2?++ne:0)]=1,s.depth[N]=0,s.opt_len--,G&&(s.static_len-=Y[2*N+1]);for(w.max_code=ne,D=s.heap_len>>1;1<=D;D--)re(s,M,D);for(N=Z;D=s.heap[1],s.heap[1]=s.heap[s.heap_len--],re(s,M,1),B=s.heap[1],s.heap[--s.heap_max]=D,s.heap[--s.heap_max]=B,M[2*N]=M[2*D]+M[2*B],s.depth[N]=(s.depth[D]>=s.depth[B]?s.depth[D]:s.depth[B])+1,M[2*D+1]=M[2*B+1]=N,s.heap[1]=N++,re(s,M,1),2<=s.heap_len;);s.heap[--s.heap_max]=s.heap[1],(function(ee,de){var he,fe,be,oe,ye,we,pe=de.dyn_tree,Se=de.max_code,Ae=de.stat_desc.static_tree,Ee=de.stat_desc.has_stree,Ie=de.stat_desc.extra_bits,Ne=de.stat_desc.extra_base,ge=de.stat_desc.max_length,xe=0;for(oe=0;oe<=l;oe++)ee.bl_count[oe]=0;for(pe[2*ee.heap[ee.heap_max]+1]=0,he=ee.heap_max+1;he<n;he++)ge<(oe=pe[2*pe[2*(fe=ee.heap[he])+1]+1]+1)&&(oe=ge,xe++),pe[2*fe+1]=oe,Se<fe||(ee.bl_count[oe]++,ye=0,Ne<=fe&&(ye=Ie[fe-Ne]),we=pe[2*fe],ee.opt_len+=we*(oe+ye),Ee&&(ee.static_len+=we*(Ae[2*fe+1]+ye)));if(xe!==0){do{for(oe=ge-1;ee.bl_count[oe]===0;)oe--;ee.bl_count[oe]--,ee.bl_count[oe+1]+=2,ee.bl_count[ge]--,xe-=2}while(0<xe);for(oe=ge;oe!==0;oe--)for(fe=ee.bl_count[oe];fe!==0;)Se<(be=ee.heap[--he])||(pe[2*be+1]!==oe&&(ee.opt_len+=(oe-pe[2*be+1])*pe[2*be],pe[2*be+1]=oe),fe--)}})(s,w),ie(M,ne,s.bl_count)}function e(s,w,D){var B,N,M=-1,Y=w[1],G=0,Z=7,ne=4;for(Y===0&&(Z=138,ne=3),w[2*(D+1)+1]=65535,B=0;B<=D;B++)N=Y,Y=w[2*(B+1)+1],++G<Z&&N===Y||(G<ne?s.bl_tree[2*N]+=G:N!==0?(N!==M&&s.bl_tree[2*N]++,s.bl_tree[2*S]++):G<=10?s.bl_tree[2*_]++:s.bl_tree[2*O]++,M=N,ne=(G=0)===Y?(Z=138,3):N===Y?(Z=6,3):(Z=7,4))}function T(s,w,D){var B,N,M=-1,Y=w[1],G=0,Z=7,ne=4;for(Y===0&&(Z=138,ne=3),B=0;B<=D;B++)if(N=Y,Y=w[2*(B+1)+1],!(++G<Z&&N===Y)){if(G<ne)for(;K(s,N,s.bl_tree),--G!=0;);else N!==0?(N!==M&&(K(s,N,s.bl_tree),G--),K(s,S,s.bl_tree),H(s,G-3,2)):G<=10?(K(s,_,s.bl_tree),H(s,G-3,3)):(K(s,O,s.bl_tree),H(s,G-11,7));M=N,ne=(G=0)===Y?(Z=138,3):N===Y?(Z=6,3):(Z=7,4)}}d(U);var E=!1;function u(s,w,D,B){H(s,(b<<1)+(B?1:0),3),(function(N,M,Y,G){te(N),V(N,Y),V(N,~Y),c.arraySet(N.pending_buf,N.window,M,Y,N.pending),N.pending+=Y})(s,w,D)}k._tr_init=function(s){E||((function(){var w,D,B,N,M,Y=new Array(l+1);for(N=B=0;N<v-1;N++)for(z[N]=B,w=0;w<1<<P[N];w++)t[B++]=N;for(t[B-1]=N,N=M=0;N<16;N++)for(U[N]=M,w=0;w<1<<j[N];w++)R[M++]=N;for(M>>=7;N<r;N++)for(U[N]=M<<7,w=0;w<1<<j[N]-7;w++)R[256+M++]=N;for(D=0;D<=l;D++)Y[D]=0;for(w=0;w<=143;)$[2*w+1]=8,w++,Y[8]++;for(;w<=255;)$[2*w+1]=9,w++,Y[9]++;for(;w<=279;)$[2*w+1]=7,w++,Y[7]++;for(;w<=287;)$[2*w+1]=8,w++,Y[8]++;for(ie($,g+1,Y),w=0;w<r;w++)h[2*w+1]=5,h[2*w]=ae(w,5);q=new J($,P,m+1,g,l),L=new J(h,j,0,r,l),X=new J(new Array(0),I,0,f,p)})(),E=!0),s.l_desc=new A(s.dyn_ltree,q),s.d_desc=new A(s.dyn_dtree,L),s.bl_desc=new A(s.bl_tree,X),s.bi_buf=0,s.bi_valid=0,Q(s)},k._tr_stored_block=u,k._tr_flush_block=function(s,w,D,B){var N,M,Y=0;0<s.level?(s.strm.data_type===2&&(s.strm.data_type=(function(G){var Z,ne=4093624447;for(Z=0;Z<=31;Z++,ne>>>=1)if(1&ne&&G.dyn_ltree[2*Z]!==0)return i;if(G.dyn_ltree[18]!==0||G.dyn_ltree[20]!==0||G.dyn_ltree[26]!==0)return a;for(Z=32;Z<m;Z++)if(G.dyn_ltree[2*Z]!==0)return a;return i})(s)),le(s,s.l_desc),le(s,s.d_desc),Y=(function(G){var Z;for(e(G,G.dyn_ltree,G.l_desc.max_code),e(G,G.dyn_dtree,G.d_desc.max_code),le(G,G.bl_desc),Z=f-1;3<=Z&&G.bl_tree[2*W[Z]+1]===0;Z--);return G.opt_len+=3*(Z+1)+5+5+4,Z})(s),N=s.opt_len+3+7>>>3,(M=s.static_len+3+7>>>3)<=N&&(N=M)):N=M=D+5,D+4<=N&&w!==-1?u(s,w,D,B):s.strategy===4||M===N?(H(s,2+(B?1:0),3),ue(s,$,h)):(H(s,4+(B?1:0),3),(function(G,Z,ne,ee){var de;for(H(G,Z-257,5),H(G,ne-1,5),H(G,ee-4,4),de=0;de<ee;de++)H(G,G.bl_tree[2*W[de]+1],3);T(G,G.dyn_ltree,Z-1),T(G,G.dyn_dtree,ne-1)})(s,s.l_desc.max_code+1,s.d_desc.max_code+1,Y+1),ue(s,s.dyn_ltree,s.dyn_dtree)),Q(s),B&&te(s)},k._tr_tally=function(s,w,D){return s.pending_buf[s.d_buf+2*s.last_lit]=w>>>8&255,s.pending_buf[s.d_buf+2*s.last_lit+1]=255&w,s.pending_buf[s.l_buf+s.last_lit]=255&D,s.last_lit++,w===0?s.dyn_ltree[2*D]++:(s.matches++,w--,s.dyn_ltree[2*(t[D]+m+1)]++,s.dyn_dtree[2*C(w)]++),s.last_lit===s.lit_bufsize-1},k._tr_align=function(s){H(s,2,3),K(s,x,$),(function(w){w.bi_valid===16?(V(w,w.bi_buf),w.bi_buf=0,w.bi_valid=0):8<=w.bi_valid&&(w.pending_buf[w.pending++]=255&w.bi_buf,w.bi_buf>>=8,w.bi_valid-=8)})(s)}},{"../utils/common":41}],53:[function(y,F,k){F.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(y,F,k){(function(c){(function(i,a){if(!i.setImmediate){var d,b,v,m,g=1,r={},f=!1,n=i.document,l=Object.getPrototypeOf&&Object.getPrototypeOf(i);l=l&&l.setTimeout?l:i,d={}.toString.call(i.process)==="[object process]"?function(S){process.nextTick(function(){p(S)})}:(function(){if(i.postMessage&&!i.importScripts){var S=!0,_=i.onmessage;return i.onmessage=function(){S=!1},i.postMessage("","*"),i.onmessage=_,S}})()?(m="setImmediate$"+Math.random()+"$",i.addEventListener?i.addEventListener("message",x,!1):i.attachEvent("onmessage",x),function(S){i.postMessage(m+S,"*")}):i.MessageChannel?((v=new MessageChannel).port1.onmessage=function(S){p(S.data)},function(S){v.port2.postMessage(S)}):n&&"onreadystatechange"in n.createElement("script")?(b=n.documentElement,function(S){var _=n.createElement("script");_.onreadystatechange=function(){p(S),_.onreadystatechange=null,b.removeChild(_),_=null},b.appendChild(_)}):function(S){setTimeout(p,0,S)},l.setImmediate=function(S){typeof S!="function"&&(S=new Function(""+S));for(var _=new Array(arguments.length-1),O=0;O<_.length;O++)_[O]=arguments[O+1];var P={callback:S,args:_};return r[g]=P,d(g),g++},l.clearImmediate=o}function o(S){delete r[S]}function p(S){if(f)setTimeout(p,0,S);else{var _=r[S];if(_){f=!0;try{(function(O){var P=O.callback,j=O.args;switch(j.length){case 0:P();break;case 1:P(j[0]);break;case 2:P(j[0],j[1]);break;case 3:P(j[0],j[1],j[2]);break;default:P.apply(a,j)}})(_)}finally{o(S),f=!1}}}}function x(S){S.source===i&&typeof S.data=="string"&&S.data.indexOf(m)===0&&p(+S.data.slice(m.length))}})(typeof self>"u"?c===void 0?this:c:self)}).call(this,typeof ve<"u"?ve:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(_e)),_e.exports}var pt=ft();const mt=Pe(pt),ht=`import mercuryViewportPlugin from './client/mercury-viewport-plugin'
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { VitePWA } from "vite-plugin-pwa"
import path from "path"

// Pre-bundle deps at startup so Vite doesn't re-run esbuild mid-session when
// the agent writes code that imports a new lib — the re-optimize bumps the
// deps hash and 404s chunks the iframe just loaded → white screen.
//
// \`entries\` tells Vite's scanner to also crawl @vibe/ui's source tree during
// startup, so every Radix/clsx/etc. import inside the workspace package gets
// discovered and pre-bundled before the iframe ever mounts.
//
// \`include\` only lists deps that live in apps/vite/node_modules (direct deps
// of apps/vite/package.json). Workspace sub-deps (clsx, radix-*, vaul, cmdk,
// react-hook-form, etc.) are reached via the @vibe/ui entries crawl above.
export default defineConfig({
  // Absolute so the router basename and asset URLs resolve on deep links.
  // Publish and HTML export pass their own base.
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    mercuryViewportPlugin(),
    // Offline support: precaches the whole built app (including the lazy AI chunk)
    // and caches fonts, product lookups, product photos and the AI model at runtime.
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["icon.svg", "mercury-stock/*.jpg"],
      manifest: {
        name: "CarbonSight",
        short_name: "CarbonSight",
        description: "Know the carbon of anything. Scan, track and reduce your footprint.",
        theme_color: "#1e9a62",
        background_color: "#f6f6f8",
        display: "standalone",
        orientation: "portrait",
        start_url: ".",
        scope: ".",
        icons: [
          { src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
          { src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff2}"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: "index.html",
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "cs-fonts", expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            urlPattern: ({ url }) => /(tfhub\\.dev|kaggle\\.com|storage\\.googleapis\\.com)$/.test(url.hostname),
            handler: "CacheFirst",
            options: { cacheName: "cs-ai-model", expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            urlPattern: ({ url }) => /open(food|beauty|products|petfood)facts\\.org$/.test(url.hostname) && url.pathname.includes("/api/"),
            handler: "NetworkFirst",
            options: { cacheName: "cs-product-lookups", networkTimeoutSeconds: 6, expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 60 } },
          },
          {
            urlPattern: ({ url, request }) => request.destination === "image" && /openfoodfacts|openbeautyfacts|openproductsfacts|openpetfoodfacts|upcitemdb/.test(url.hostname),
            handler: "CacheFirst",
            options: { cacheName: "cs-product-images", expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 60 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
    },
  },
  optimizeDeps: {
    entries: [
      "index.html",
      "client/**/*.{ts,tsx}",
      "../../packages/ui/src/**/*.{ts,tsx}",
    ],
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react-router-dom",
      "@tanstack/react-query",
      "framer-motion",
      "lucide-react",
      "next-themes",
      "sonner",
      "zod",
    ],
  },
  server: {
    allowedHosts: true,
    port: 5173,
    hmr: {
      overlay: false,
    },
  },
})
`,bt=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#1e9a62" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="CarbonSight" />
    <link rel="icon" type="image/svg+xml" href="%BASE_URL%icon.svg" />
    <link rel="apple-touch-icon" href="%BASE_URL%icon.svg" />
    <title>CarbonSight — Know the carbon of anything</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/client/main.tsx"><\/script>
    <script type="module" src="./client/mercury-bridge.ts" data-mercury-bridge><\/script>
  </body>
</html>
`,gt='# CarbonSight: handoff for GitHub Copilot\n\nCopy the files listed in **Files to copy** into your `alexajunior/CarbonSight` repo, then paste the **Copilot prompt**\ninto Copilot Chat (Agent mode).\n\n---\n\n## Copilot prompt\n\n> Replace the current static `index.html` CarbonSight site with the React + Vite + TypeScript + Tailwind v4 app\n> whose source I\'ve added under `src/`. Do the following:\n>\n> 1. Create a Vite React-TS project at the repo root (keep `CNAME`, `manifest.json`, `sw.js`, the favicons and `README.md`).\n>    Move the old `index.html` to `legacy/index.html`.\n> 2. Install the dependencies:\n>    `npm i react@18 react-dom@18 react-router-dom@6 framer-motion lucide-react sonner next-themes tw-animate-css @supabase/supabase-js @zxing/browser @zxing/library @tensorflow/tfjs @tensorflow-models/mobilenet`\n>    and the dev dependencies:\n>    `npm i -D vite @vitejs/plugin-react @tailwindcss/vite tailwindcss typescript @types/react @types/react-dom`\n> 3. In `vite.config.ts` use the `react()` and `tailwindcss()` plugins.\n> 4. Use `src/main.tsx` as the entry point (`<script type="module" src="/src/main.tsx">` in the new `index.html`, with `<div id="root">`).\n>    Add `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` and link `manifest.json`.\n> 5. In `src/main.tsx`, delete the line `import \'./mercury-bridge\'`. In `src/global.css`, delete the `@source \'../../../packages/ui/src\';` line and its comment.\n> 6. Copy the `public/mercury-stock/*.jpg` images into `public/mercury-stock/`.\n> 7. Create `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public values only), and add `.env` to `.gitignore`.\n> 8. Make sure `npm run build` passes, then deploy `dist/` with a GitHub Pages workflow that runs `npm ci && npm run build` and uploads `dist`.\n>    Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as GitHub Actions secrets and pass them as env vars to the build step.\n> 9. Remove the old `sw.js` registration. Offline support now comes from `vite-plugin-pwa` (already configured in `vite.config.ts`;\n>    copy that file\'s `VitePWA({...})` block and `npm i -D vite-plugin-pwa`). Copy `public/icon.svg` too.\n\n---\n\n## Files to copy (from this project\'s `apps/vite/` folder into your repo)\n\n| From | To |\n|---|---|\n| `client/main.tsx`, `client/App.tsx`, `client/global.css`, `client/vite-env.d.ts` | `src/` |\n| `client/pages/Index.tsx`, `client/pages/NotFound.tsx` | `src/pages/` |\n| `client/lib/` → carbon, points, scan, detect, footprints, indiaFoods, auth, supabase, useOnline, assetPath, router, utils | `src/lib/` |\n| `client/components/` → ActivityIcon, AddMenu, AuthScreen, CelebrationModal, ChallengesScreen, HomeScreen, IntroSplash, LeaderboardScreen, LogSheet, ProductSheet, ProfileSheet, ProgressScreen, ScannerOverlay, TabBar, useCloudSync | `src/components/` |\n| `public/mercury-stock/*.jpg` | `public/mercury-stock/` |\n\nNot needed (older screens no longer used): `ScanScreen`, `SightScreen`, `InsightsScreen`, `BadgesScreen`, `TodayScreen`, `FoodDatabaseSheet`,\nplus every `mercury-*` file (builder tooling only).\n\nThe `data-oid="…"` attributes in the JSX are builder metadata. They do nothing in production and can stay or be deleted.\n\n---\n\n## Supabase setup (sign up / sign in + saved data)\n\n1. Create a project at supabase.com. In **Authentication → Providers**, keep **Email** enabled.\n   Under **Authentication → URL configuration**, add your site URL (for example `https://carbonsight.xyz`).\n2. Open **SQL Editor** and run:\n\n```sql\ncreate table if not exists public.profiles (\n  id uuid primary key references auth.users(id) on delete cascade,\n  name text,\n  created_at timestamptz default now()\n);\n\ncreate table if not exists public.user_data (\n  user_id uuid primary key references auth.users(id) on delete cascade,\n  entries jsonb not null default \'[]\'::jsonb,\n  points jsonb,\n  updated_at timestamptz default now()\n);\n\nalter table public.profiles enable row level security;\nalter table public.user_data enable row level security;\n\ncreate policy "own profile read"   on public.profiles for select using (auth.uid() = id);\ncreate policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);\ncreate policy "own profile update" on public.profiles for update using (auth.uid() = id);\n\ncreate policy "own data read"   on public.user_data for select using (auth.uid() = user_id);\ncreate policy "own data insert" on public.user_data for insert with check (auth.uid() = user_id);\ncreate policy "own data update" on public.user_data for update using (auth.uid() = user_id);\n\ncreate or replace function public.handle_new_user() returns trigger\nlanguage plpgsql security definer set search_path = public as $$\nbegin\n  insert into public.profiles (id, name) values (new.id, new.raw_user_meta_data->>\'name\')\n  on conflict (id) do nothing;\n  return new;\nend; $$;\n\ndrop trigger if exists on_auth_user_created on auth.users;\ncreate trigger on_auth_user_created after insert on auth.users\n  for each row execute function public.handle_new_user();\n```\n\n3. In **Project Settings → API**, copy the **Project URL** and the **anon / publishable** key into `.env`:\n   `VITE_SUPABASE_URL=…` and `VITE_SUPABASE_ANON_KEY=…`. Never use the `service_role` key in this app.\n4. Keep Row Level Security **on**. If a request is blocked, fix the policy instead of turning RLS off.\n\nWithout these two values the app runs in **demo mode**, and accounts and data stay on the device only.\n',yt=Object.assign({"../App.tsx":Te,"../components/ActivityIcon.tsx":ze,"../components/AddMenu.tsx":Oe,"../components/AuthScreen.tsx":De,"../components/CelebrationModal.tsx":Be,"../components/ChallengesScreen.tsx":Fe,"../components/DownloadSourceButton.tsx":Le,"../components/HomeScreen.tsx":je,"../components/IntroSplash.tsx":Ue,"../components/LeaderboardScreen.tsx":Me,"../components/LogSheet.tsx":We,"../components/ProductSheet.tsx":Ge,"../components/ProfileSheet.tsx":Ke,"../components/ProgressScreen.tsx":He,"../components/ScannerOverlay.tsx":Ye,"../components/TabBar.tsx":Ze,"../components/useCloudSync.ts":Ve,"../global.css":$e,"./assetPath.ts":Je,"./auth.tsx":qe,"./carbon.tsx":Xe,"./detect.ts":Qe,"./footprints.ts":et,"./indiaFoods.ts":tt,"./points.tsx":nt,"./router.tsx":at,"./scan.ts":rt,"./supabase.ts":ot,"./useOnline.ts":st,"./utils.ts":it,"../main.tsx":dt,"../pages/Index.tsx":lt,"../pages/NotFound.tsx":ct,"../vite-env.d.ts":ut}),xt=["icon.svg","mercury-stock/adobe-stock-1680585102-02fc28fdc9df.jpg","mercury-stock/adobe-stock-134796855-ad740112b37e.jpg","mercury-stock/adobe-stock-512842831-64c50522fe06.jpg"],vt={name:"carbonsight",private:!0,version:"1.0.0",type:"module",scripts:{dev:"vite",build:"vite build",preview:"vite preview"},dependencies:{"@supabase/supabase-js":"^2.120.0","@tensorflow-models/mobilenet":"^2.1.1","@tensorflow/tfjs":"^4.22.0","@zxing/browser":"^0.2.1","@zxing/library":"^0.23.0","framer-motion":"^12.0.0",jszip:"^3.10.2","lucide-react":"^0.460.0","next-themes":"^0.4.0",react:"^18.3.1","react-dom":"^18.3.1","react-router-dom":"^6.30.0",sonner:"^1.7.0","tw-animate-css":"^1.0.0"},devDependencies:{"@tailwindcss/vite":"^4.1.0","@types/node":"^22.0.0","@types/react":"^18.3.0","@types/react-dom":"^18.3.0","@vitejs/plugin-react":"^4.3.0",tailwindcss:"^4.1.0",typescript:"^5.6.0",vite:"^6.0.0","vite-plugin-pwa":"^2.0.0"}},kt={compilerOptions:{target:"ES2022",lib:["ES2022","DOM","DOM.Iterable"],module:"ESNext",moduleResolution:"bundler",jsx:"react-jsx",strict:!0,skipLibCheck:!0,noEmit:!0,isolatedModules:!0,resolveJsonModule:!0,types:["vite/client"],baseUrl:".",paths:{"@/*":["./client/*"]}},include:["client"]},wt=`# CarbonSight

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
`;function _t(me){return me.replace(/\s+data-oid[\w-]*(?:="[^"]*")?/g,"")}async function Nt(){const me=new mt,ce=me.folder("carbonsight");for(const[c,i]of Object.entries(yt)){const a=c.replace(/^\.\.\//,"");let d=_t(i);a==="main.tsx"&&(d=d.replace(/^import ['"]\.\/mercury-bridge['"]\s*\n/m,"")),a==="global.css"&&(d=d.replace(/\/\*[^*]*packages\/ui[\s\S]*?\*\/\s*\n@source[^\n]*\n/,"")),ce.file(`client/${a}`,d)}ce.file("vite.config.ts",ht.replace(/^import mercuryViewportPlugin[^\n]*\n/m,"").replace(/\s*mercuryViewportPlugin\(\),/,"").replace(/\s*"\.\.\/\.\.\/packages\/ui\/src\/\*\*\/\*\.\{ts,tsx\}",/,"")),ce.file("index.html",bt.replace(/\s*<script[^>]*mercury-bridge[^>]*><\/script>/,"")),ce.file("package.json",JSON.stringify(vt,null,2)+`
`),ce.file("tsconfig.json",JSON.stringify(kt,null,2)+`
`),ce.file("README.md",wt),ce.file("COPILOT_HANDOFF.md",gt),ce.file(".gitignore",`node_modules
dist
.env
`),await Promise.all(xt.map(async c=>{try{const i=await fetch(Re(c));i.ok&&ce.file(`public/${c}`,await i.blob())}catch{}}));const y=await me.generateAsync({type:"blob"}),F=URL.createObjectURL(y),k=document.createElement("a");k.href=F,k.download="carbonsight-source.zip",document.body.appendChild(k),k.click(),k.remove(),setTimeout(()=>URL.revokeObjectURL(F),2e3)}export{Nt as downloadSourceZip};
