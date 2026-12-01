import { useState, type FormEvent } from "react"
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
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("That email doesn't look right.")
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
