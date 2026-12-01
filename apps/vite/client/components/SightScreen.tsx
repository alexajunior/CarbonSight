import { useEffect, useState } from "react"
import { ArrowRight, Car, Check, Search, ScanBarcode, Smartphone } from "lucide-react"
import { toast } from "sonner"
import { AISLES, PRODUCTS, PRODUCT_MAP, formatKg, useCarbon, type Aisle, type Product } from "../lib/carbon"

const GRADE_BG: Record<string, string> = {
  A: "bg-primary",
  B: "bg-sky",
  C: "bg-sun",
  D: "bg-coral",
  E: "bg-destructive text-background",
}

export function SightScreen() {
  const { addEntry } = useCarbon()
  const [aisle, setAisle] = useState<Aisle | "all">("all")
  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState("p-dairymilk")
  const [scanning, setScanning] = useState(false)

  useEffect(() => {
    if (!scanning) return
    const t = setTimeout(() => {
      const heavy = PRODUCTS.filter((p) => p.swapId && p.id !== selectedId)
      setSelectedId(heavy[Math.floor(Math.random() * heavy.length)].id)
      setScanning(false)
    }, 1300)
    return () => clearTimeout(t)
  }, [scanning, selectedId])

  const product = PRODUCT_MAP[selectedId]
  const swap: Product | undefined = product.swapId ? PRODUCT_MAP[product.swapId] : undefined
  const saved = swap ? product.kg - swap.kg : 0
  const savedPct = swap ? Math.round((saved / product.kg) * 100) : 0

  const q = query.trim().toLowerCase()
  const list = PRODUCTS.filter((p) => (aisle === "all" || p.aisle === aisle) && (!q || p.name.toLowerCase().includes(q)))

  const logProduct = (p: Product) => {
    addEntry(p.id, 1)
    toast.success(`${p.name} logged · ${formatKg(p.kg)} kg CO₂e`)
  }

  return (
    <div className="space-y-6" data-oid="d9bb6d9f6c" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:button|element:section|expression:a17a4f21812b|element:section">
      <div data-oid="3f38eae80b">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="ccf45e0e1c">See the carbon behind the label.</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="a79a1feb0c">Scan or search a product to get its footprint and a lighter swap.</p>
      </div>

      <button
        type="button"
        onClick={() => setScanning(true)}
        disabled={scanning}
        className="relative flex h-36 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[28px] border-2 border-foreground bg-foreground text-background shadow-pop-lg transition-transform active:translate-x-[2px] active:translate-y-[2px]" data-oid="d7f4e7f51d"
      >
        <span className="pointer-events-none absolute inset-4 rounded-2xl border-2 border-dashed border-background/40" data-oid="cf533c9aba" />
        <span
          data-scanning={scanning}
          className="pointer-events-none absolute inset-x-6 top-1/2 h-1 rounded-full bg-primary opacity-0 shadow-[0_0_18px_4px_var(--primary)] transition-opacity data-[scanning=true]:animate-[scanline_1.3s_ease-in-out] data-[scanning=true]:opacity-100" data-oid="5a38ed83c8"
        />
        <ScanBarcode className="size-9 text-primary" strokeWidth={2.4} data-oid="e7991257a6" />
        <span className="font-display text-xl font-extrabold" data-oid="d08e09a063">{scanning ? "Reading the label…" : "Tap to scan a barcode"}</span>
      </button>

      <section className="relative rounded-[28px] border-2 border-foreground bg-card p-5 shadow-pop" data-oid="547b6926a3">
        <div className="flex items-start gap-4" data-oid="f7acaf4d47">
          <span className={`flex size-16 shrink-0 -rotate-3 items-center justify-center rounded-2xl border-2 border-foreground font-display text-4xl font-extrabold shadow-pop-sm ${GRADE_BG[product.grade]}`} data-oid="3b269f8ca1" data-oid-classname-dynamic="true">
            {product.grade}
          </span>
          <div className="min-w-0 flex-1" data-oid="30f8e6937f">
            <h2 className="font-display text-2xl font-extrabold leading-tight" data-oid="2a1df1497e">{product.name}</h2>
            <p className="text-sm font-semibold text-muted-foreground" data-oid="f9c57be0ce">{product.detail}</p>
          </div>
        </div>
        <div className="mt-4 flex items-end gap-2" data-oid="97ea355996">
          <span className="font-display text-5xl font-extrabold" data-oid="1e80944463">{formatKg(product.kg)}</span>
          <span className="pb-1.5 text-sm font-bold" data-oid="ad5dea8ad5">kg CO₂e</span>
        </div>
        <p className="mt-2 text-sm font-medium leading-snug" data-oid="ab9c1aa8d4">{product.why}</p>
        <ul className="mt-4 grid grid-cols-2 gap-2" data-oid="bc66171215">
          <li className="flex items-center gap-2 rounded-2xl border-2 border-foreground bg-sky px-3 py-2 text-xs font-bold" data-oid="5e9166c137" data-oid-text-editable="false">
            <Car className="size-4 shrink-0" strokeWidth={2.6} data-oid="408c290787" />
            {Math.max(1, Math.round(product.kg / 0.17))} km driven
          </li>
          <li className="flex items-center gap-2 rounded-2xl border-2 border-foreground bg-sun px-3 py-2 text-xs font-bold" data-oid="877da9e1ff" data-oid-text-editable="false">
            <Smartphone className="size-4 shrink-0" strokeWidth={2.6} data-oid="a237f7e0d3" />
            {Math.max(1, Math.round(product.kg / 0.008))} phone charges
          </li>
        </ul>
        <button
          type="button"
          onClick={() => logProduct(product)}
          className="mt-4 h-12 w-full rounded-full border-2 border-foreground bg-card text-sm font-extrabold shadow-pop-sm active:translate-x-[1px] active:translate-y-[1px]" data-oid="152774b596"
        >
          Log this product
        </button>
      </section>

      {swap && (
        <section className="relative rotate-1 rounded-[28px] border-2 border-foreground bg-primary p-5 shadow-pop" data-oid="72d83d9ec0">
          <span className="absolute -top-3 left-5 -rotate-2 rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-extrabold uppercase tracking-wider" data-oid="1c8a02828b" data-oid-text-editable="false" data-oid-text-source="text|expression:793c4d6284e3|text">
            Lighter swap · −{savedPct}%
          </span>
          <div className="flex items-center gap-3 pt-1" data-oid="8c69464b55">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-card font-display text-2xl font-extrabold" data-oid="463b5a29aa">
              {swap.grade}
            </span>
            <div className="min-w-0 flex-1" data-oid="666ac2155a">
              <h3 className="font-display text-xl font-extrabold leading-tight" data-oid="e2281cfd54">{swap.name}</h3>
              <p className="text-sm font-bold" data-oid="17b84f49a6" data-oid-text-editable="false" data-oid-text-source="expression:8f502495e914|text|expression:c27d9a044ef0|text">{formatKg(swap.kg)} kg · saves {formatKg(saved)} kg</p>
            </div>
          </div>
          <div className="mt-4 flex gap-2" data-oid="61e5a136c9">
            <button
              type="button"
              onClick={() => logProduct(swap)}
              className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-foreground bg-foreground text-sm font-extrabold text-background" data-oid="30c0670ad5"
            >
              <Check className="size-4" strokeWidth={3} data-oid="29f48aeee3" />
              I made the swap
            </button>
            <button
              type="button"
              onClick={() => setSelectedId(swap.id)}
              aria-label={`View ${swap.name}`}
              className="flex size-12 items-center justify-center rounded-full border-2 border-foreground bg-card" data-oid="e5e78178c1"
            >
              <ArrowRight className="size-5" strokeWidth={3} data-oid="bc43c974c4" />
            </button>
          </div>
        </section>
      )}

      <section data-oid="dfb1dbc131">
        <h3 className="mb-3 font-display text-xl font-extrabold" data-oid="4bb761221b">Browse the aisles</h3>
        <div className="flex h-12 items-center gap-2 rounded-full border-2 border-foreground bg-card px-4" data-oid="252567a42a">
          <Search className="size-4 shrink-0" strokeWidth={2.8} data-oid="b3ac637144" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search oat milk, jeans, laptop…"
            className="h-full w-full bg-transparent text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="f522e1446e"
          />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" data-oid="3974b8c079" data-oid-text-editable="false" data-oid-text-source="element:button|expression:90b798c81453">
          <button
            type="button"
            onClick={() => setAisle("all")}
            aria-pressed={aisle === "all"}
            className="shrink-0 rounded-full border-2 border-foreground bg-card px-4 py-2 text-sm font-extrabold aria-pressed:bg-foreground aria-pressed:text-background" data-oid="4f79dbe586"
          >
            All
          </button>
          {AISLES.map((a, index) => (
            <button
              key={a.id}
              type="button"
              data-index={index}
              onClick={() => setAisle(a.id)}
              aria-pressed={aisle === a.id}
              className="shrink-0 rounded-full border-2 border-foreground bg-card px-4 py-2 text-sm font-extrabold aria-pressed:bg-foreground aria-pressed:text-background" data-oid="214075b47a" data-oid-shared="true"
            >
              {a.label}
            </button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" data-oid="11a2ed7e13" data-oid-text-editable="false" data-oid-text-source="expression:8a137fd9a123|expression:010b3bd46f48">
          {list.map((p, index) => (
            <li key={p.id} data-index={index} data-oid="2342891b47" data-oid-shared="true">
              <button
                type="button"
                onClick={() => {
                  setSelectedId(p.id)
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
                aria-current={p.id === selectedId}
                className="flex w-full items-center gap-3 rounded-2xl border-2 border-foreground bg-card p-3 text-left aria-[current=true]:shadow-pop-sm aria-[current=true]:bg-muted" data-oid="fbe4ac42af" data-oid-shared="true"
              >
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-foreground font-display text-lg font-extrabold ${GRADE_BG[p.grade]}`} data-oid="83e6d21be2" data-oid-shared="true" data-oid-classname-dynamic="true">
                  {p.grade}
                </span>
                <span className="min-w-0 flex-1" data-oid="f92c4c8d04" data-oid-shared="true">
                  <span className="block truncate font-bold" data-oid="190e335aa5" data-oid-shared="true">{p.name}</span>
                  <span className="block text-xs font-semibold text-muted-foreground" data-oid="854180c4f0" data-oid-shared="true">{p.detail}</span>
                </span>
                <span className="text-sm font-extrabold" data-oid="384687282f" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:962408d486ff|text">{formatKg(p.kg)} kg</span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="rounded-2xl border-2 border-dashed border-foreground p-4 text-center text-sm font-bold" data-oid="04593a9b00">No match yet. Try "milk" or "phone".</li>}
        </ul>
      </section>
    </div>
  )
}
