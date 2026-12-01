export type Impact = "low" | "medium" | "high"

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
  if (!/^\d+$/.test(code)) return false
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
  const res = await fetch(`https://${host}/api/v2/product/${code}.json?fields=${OFF_FIELDS}`)
  if (!res.ok) return null
  const data = (await res.json()) as { status?: number; product?: OffProduct }
  return data.status === 1 && data.product ? data.product : null
}

type UpcItem = { title?: string; brand?: string; category?: string; images?: string[] }

async function fetchUpcItemDb(code: string): Promise<UpcItem | null> {
  const res = await fetch(`https://api.upcitemdb.com/prod/trial/lookup?upc=${code}`)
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
  const res = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?${params}`, { signal })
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
  const text = `${item.title} ${item.category ?? ""}`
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
  const text = `${name} ${(p.categories_tags ?? []).join(" ")}`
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
