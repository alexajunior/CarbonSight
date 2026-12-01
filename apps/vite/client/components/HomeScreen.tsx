import { useEffect, useState } from "react"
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
    <div className="home-dashboard" data-oid="b16bc23337" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:section|element:button|expression:7b7a1fe9c65c|element:section">
      <div className="home-intro" data-oid="d8ab83ebd3">
        <p className="text-sm font-semibold text-muted-foreground" data-oid="611f7071e0">{greeting(hour)}</p>
        <h1 className="font-display text-[30px] font-bold leading-tight tracking-tight" data-oid="37ef72cd6d">Your footprint today</h1>
      </div>

      <div className="home-week flex justify-between rounded-[22px] bg-card p-1.5 shadow-pop-sm" data-oid="2171e3dbd5">
        {week.map((d, index) => {
          const dayTotal = totalForDay(entries, d)
          const date = new Date(`${d}T12:00:00`)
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

      <section className="home-summary rounded-[32px] bg-card p-5 shadow-pop-lg" data-oid="ff69f5ade0">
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
                style={{ width: ready ? `${pct * 100}%` : "0%" }} data-oid="13bb0e567e" data-oid-style-dynamic="width"
              />
            </div>
            <p
              data-over={over}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-primary data-[over=true]:bg-coral/12 data-[over=true]:text-coral" data-oid="e88ed32ace" data-oid-text-editable="false" data-oid-text-source="element:span|expression:fa1aeece4b12"
            >
              <span data-over={over} className="size-1.5 rounded-full bg-primary data-[over=true]:bg-coral" data-oid="cc3adab578" />
              {over ? `${formatKg(total - budget)} kg over` : `${formatKg(budget - total)} kg left`}
            </p>
          </div>

          <svg viewBox="0 0 176 176" className="size-[156px] shrink-0 -rotate-90" data-oid="3797e05995" data-oid-text-editable="false" data-oid-text-source="expression:71f6267b3e54|element:circle|element:circle|element:circle|element:circle">
            {RINGS.map((ring, index) => (
              <circle key={`t-${ring.key}`} data-index={index} cx="88" cy="88" r={ring.r} fill="none" strokeWidth="12" className="stroke-muted" />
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
        className="home-scan group relative block w-full overflow-hidden rounded-[32px] bg-foreground p-5 text-left text-background shadow-pop-lg transition-transform active:scale-[0.98]" data-oid="5712d3cb6b"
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
        <section className="home-meals" data-oid="2059644d31">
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
                  toast.success(`${a.label} added · ${formatKg(a.factor)} kg CO₂e`)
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

      <section className="home-activity" data-oid="d1b8049d2b" data-oid-text-editable="false" data-oid-text-source="element:div|expression:31a989e2b5f4">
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
                      {timeLabel(e.createdAt)} · {e.activityId.startsWith("scan") ? "Scanned" : `${e.amount} ${a.unit}${a.unit === "serving" && e.amount > 1 ? "s" : ""}`}
                    </span>
                  </span>
                  <span className="font-display text-sm font-bold" data-oid="aef34931d1" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:801061d43962|text">{formatKg(e.kg)} kg</span>
                  <button
                    type="button"
                    onClick={() => removeEntry(e.id)}
                    aria-label={`Remove ${e.label ?? a.label}`}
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
