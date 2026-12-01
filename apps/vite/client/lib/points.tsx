import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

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
  const num = t.match(/\d+/)
  if (num) pts += Math.min(Number(num[0]), 30)
  if (t.includes("month")) pts += 30
  else if (t.includes("week")) pts += 20
  else if (t.includes("day")) pts += 5
  if (/\b(every|all|entire|whole)\b/.test(t)) pts += 10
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
      custom: [{ id: `c-${Date.now()}`, title: clean, points: customPoints(clean), builtIn: false, done: false }, ...s.custom],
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
