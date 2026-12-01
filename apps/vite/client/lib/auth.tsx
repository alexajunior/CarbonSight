import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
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
