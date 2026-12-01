import { useEffect, useState } from "react"
import { ArrowLeft, Globe, Loader2, Search } from "lucide-react"
import { formatKg } from "../lib/carbon"
import { INDIA_CATEGORIES, INDIA_FOODS, searchIndiaFoods, type IndiaCategory, type IndiaFood } from "../lib/indiaFoods"
import { impactFor, searchIndiaProducts, type ScanResult } from "../lib/scan"

function toResult(f: IndiaFood): ScanResult {
  return {
    code: f.id,
    name: f.name,
    brand: f.hindi ? `${f.category} · ${f.hindi}` : f.category,
    kg: f.kg,
    reported: false,
    impact: impactFor(f.kg),
    scannedAt: Date.now(),
    source: "local",
    serving: f.serving,
  }
}

export function FoodDatabaseSheet({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (r: ScanResult) => void }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<IndiaCategory | "All">("All")
  const [market, setMarket] = useState<ScanResult[]>([])
  const [marketState, setMarketState] = useState<"idle" | "loading" | "error">("idle")

  useEffect(() => {
    const q = query.trim()
    if (!open || q.length < 3) {
      setMarket([])
      setMarketState("idle")
      return
    }
    const ctrl = new AbortController()
    setMarketState("loading")
    const t = setTimeout(() => {
      searchIndiaProducts(q, ctrl.signal)
        .then((list) => {
          setMarket(list)
          setMarketState("idle")
        })
        .catch((e: unknown) => {
          if ((e as Error).name !== "AbortError") setMarketState("error")
        })
    }, 500)
    return () => {
      clearTimeout(t)
      ctrl.abort()
    }
  }, [query, open])

  if (!open) return null

  const local = searchIndiaFoods(query, category)

  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-[430px] flex-col bg-background animate-fade-in lg:inset-y-6 lg:max-w-3xl lg:rounded-3xl" data-oid="520b31ea87" data-oid-component-root="true">
      <div className="px-5 pb-3 pt-14" data-oid="8ca88f194c">
        <div className="flex items-center gap-3" data-oid="c13617f2e6">
          <button type="button" onClick={onClose} aria-label="Back" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card shadow-pop-sm" data-oid="476ac95dca">
            <ArrowLeft className="size-5" strokeWidth={2.6} data-oid="74b45cc803" />
          </button>
          <div data-oid="4f69356328">
            <h2 className="text-xl font-extrabold" data-oid="8e8583b411">Indian food database</h2>
            <p className="text-xs font-medium text-muted-foreground" data-oid="6ab551cfb2" data-oid-text-editable="false" data-oid-text-source="expression:ac81aedd5a26|text">{INDIA_FOODS.length} dishes & staples, plus live Open Food Facts India products</p>
          </div>
        </div>
        <div className="mt-4 flex h-12 items-center gap-2 rounded-2xl bg-card px-4 shadow-pop-sm" data-oid="f775b2295a">
          <Search className="size-4 shrink-0 text-muted-foreground" strokeWidth={2.6} data-oid="3ef16300a9" />
          <label htmlFor="food-search" className="sr-only" data-oid="f4a9ec60f2">Search foods and products</label>
          <input
            id="food-search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search biryani, paneer, Amul, Maggi…"
            className="h-full w-full bg-transparent text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="5baeac31e5"
          />
        </div>
        <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1" data-oid="bbb7978078" data-oid-text-editable="false" data-oid-text-source="element:button|expression:9637f1a1df9d">
          <button
            type="button"
            onClick={() => setCategory("All")}
            aria-pressed={category === "All"}
            className="shrink-0 rounded-full bg-card px-4 py-2 text-xs font-bold shadow-pop-sm aria-pressed:bg-foreground aria-pressed:text-background" data-oid="eb5c25c919"
          >
            All
          </button>
          {INDIA_CATEGORIES.map((c, index) => (
            <button
              key={c}
              type="button"
              data-index={index}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className="shrink-0 rounded-full bg-card px-4 py-2 text-xs font-bold shadow-pop-sm aria-pressed:bg-foreground aria-pressed:text-background" data-oid="e8f349b7e1" data-oid-shared="true"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-5 pb-12" data-oid="c34f904993" data-oid-text-editable="false" data-oid-text-source="expression:bda153353c1a|element:section">
        {query.trim().length >= 3 && (
          <section data-oid="56de341ea4" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:f40870aed8a6|expression:f04a41bd79a5|expression:801dadecfacb|element:ul">
            <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-muted-foreground" data-oid="c25acc1bfc">
              <Globe className="size-4" strokeWidth={2.6} data-oid="36a604045a" />
              Market products in India
            </h3>
            {marketState === "loading" && (
              <p className="flex items-center gap-2 rounded-2xl bg-card p-4 text-sm font-semibold shadow-pop-sm" data-oid="6577a17fbf">
                <Loader2 className="size-4 animate-spin" data-oid="044eceb02b" />
                Searching Open Food Facts India…
              </p>
            )}
            {marketState === "error" && <p className="rounded-2xl bg-card p-4 text-sm font-semibold shadow-pop-sm" data-oid="8f62d4a9ab">Couldn't reach Open Food Facts. The dishes below still work offline.</p>}
            {marketState === "idle" && market.length === 0 && <p className="rounded-2xl bg-card p-4 text-sm font-semibold text-muted-foreground shadow-pop-sm" data-oid="f8b9537ddf" data-oid-text-editable="false" data-oid-text-source="text|expression:2b8a5af0ee8b|text">No packaged products found for "{query.trim()}".</p>}
            <ul className="space-y-2" data-oid="60dda3a58f">
              {market.map((p, index) => (
                <li key={p.code} data-index={index} data-oid="6bc0d0caa6" data-oid-shared="true">
                  <button type="button" onClick={() => onPick(p)} className="flex w-full items-center gap-3 rounded-2xl bg-card p-3 text-left shadow-pop-sm" data-oid="5ee34614b1" data-oid-shared="true">
                    <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted" data-oid="855b9ed626" data-oid-shared="true">
                      {p.image && (
                        <img
                          src={p.image}
                          alt=""
                          className="h-full w-full object-contain"
                          onError={(event) => {
                            event.currentTarget.hidden = true
                          }} data-oid="aa67517e34" data-oid-shared="true"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1" data-oid="a05d9143f0" data-oid-shared="true">
                      <span className="block truncate font-bold" data-oid="4af19194b3" data-oid-shared="true">{p.name}</span>
                      <span className="block truncate text-xs font-medium text-muted-foreground" data-oid="dee335a34b" data-oid-shared="true">{p.brand || p.code}</span>
                    </span>
                    <span className="text-sm font-extrabold" data-oid="6ae4a829c9" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:962408d486ff|text">{formatKg(p.kg)} kg</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section data-oid="4c6d0dd098">
          <h3 className="mb-2 text-sm font-bold text-muted-foreground" data-oid="06992aa419" data-oid-text-editable="false" data-oid-text-source="text|expression:a05e8ff84326">Dishes & staples · {local.length}</h3>
          <ul className="space-y-2" data-oid="d7e4a8c0d8" data-oid-text-editable="false" data-oid-text-source="expression:ac004fad42ac|expression:a45bd15ac48e">
            {local.map((f, index) => (
              <li key={f.id} data-index={index} data-oid="3552aeb69c" data-oid-shared="true">
                <button type="button" onClick={() => onPick(toResult(f))} className="flex w-full items-center gap-3 rounded-2xl bg-card p-3 text-left shadow-pop-sm" data-oid="ab8e859257" data-oid-shared="true">
                  <span
                    data-impact={impactFor(f.kg)}
                    className="size-2.5 shrink-0 rounded-full bg-primary data-[impact=high]:bg-coral data-[impact=medium]:bg-sun" data-oid="4942f252a9" data-oid-shared="true"
                  />
                  <span className="min-w-0 flex-1" data-oid="ea4c5c9d8d" data-oid-shared="true">
                    <span className="block truncate font-bold" data-oid="29c9296da9" data-oid-shared="true">{f.name}</span>
                    <span className="block truncate text-xs font-medium text-muted-foreground" data-oid="3a58083153" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:f3a9a72eb508|expression:f6bc524a8e8b">
                      {f.serving}
                      {f.hindi ? ` · ${f.hindi}` : ""}
                    </span>
                  </span>
                  <span className="text-sm font-extrabold" data-oid="8f9d83e708" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:9040c1c5542c|text">{formatKg(f.kg)} kg</span>
                </button>
              </li>
            ))}
            {local.length === 0 && <li className="rounded-2xl bg-card p-4 text-center text-sm font-semibold text-muted-foreground shadow-pop-sm" data-oid="b102e9f4af">No dishes match. Try a simpler word like "dal" or "roti".</li>}
          </ul>
        </section>
      </div>
    </div>
  )
}
