import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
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
  return `${y}-${m}-${day}`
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
    id: `${date}-${activityId}-${counter}-${Math.random().toString(36).slice(2, 7)}`,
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
