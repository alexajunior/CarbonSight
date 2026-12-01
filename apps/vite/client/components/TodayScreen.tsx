import { Plus, Sparkles, Trash2 } from "lucide-react"
import { ACTIVITY_MAP, categoryTotals, formatKg, todayKey, useCarbon } from "../lib/carbon"
import { ActivityIcon } from "./ActivityIcon"

const R = 78
const C = 2 * Math.PI * R

function moodFor(ratio: number) {
  if (ratio === 0) return "Fresh day, clean slate. Log your first move."
  if (ratio < 0.5) return "Featherlight so far. Keep floating."
  if (ratio < 0.85) return "Nice and steady. Room for a treat."
  if (ratio <= 1) return "Close to the line. Go green from here!"
  return "Over budget today. Tomorrow's a reset."
}

export function TodayScreen({ onLog }: { onLog: () => void }) {
  const { entries, budget, removeEntry } = useCarbon()
  const today = todayKey()
  const todays = entries.filter((e) => e.date === today).sort((a, b) => b.createdAt - a.createdAt)
  const total = todays.reduce((s, e) => s + e.kg, 0)
  const ratio = total / budget
  const over = total > budget
  const left = Math.max(budget - total, 0)
  const cats = categoryTotals(todays)

  return (
    <div className="space-y-6" data-oid="934659b440" data-oid-component-root="true">
      <section className="relative rounded-[32px] border-2 border-foreground bg-sun p-5 shadow-pop-lg" data-oid="b53e51546f">
        <span className="absolute -top-3 right-5 rotate-3 rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-extrabold uppercase tracking-wider" data-oid="db6fb8fe0c" data-oid-text-editable="false" data-oid-text-source="text|expression:81e4a5523e4e|text">
          Daily budget {budget} kg
        </span>
        <div className="flex items-center gap-4" data-oid="f423b7f11f">
          <div className="relative size-[180px] shrink-0" data-oid="81d0562321">
            <svg viewBox="0 0 180 180" className="size-full -rotate-90" data-oid="096e10269c">
              <circle cx="90" cy="90" r={R} fill="none" strokeWidth="20" className="stroke-card" />
              <circle cx="90" cy="90" r={R} fill="none" strokeWidth="22" className="stroke-foreground" strokeDasharray={`${C}`} strokeDashoffset={C} />
              <circle
                cx="90"
                cy="90"
                r={R}
                fill="none"
                strokeWidth="20"
                strokeLinecap="round"
                data-over={over}
                className="stroke-primary transition-all duration-700 data-[over=true]:stroke-coral"
                strokeDasharray={`${C}`}
                strokeDashoffset={C * (1 - Math.min(ratio, 1))}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center" data-oid="1d248ebc86">
              <p className="font-display text-[52px] font-extrabold leading-none tracking-tight" data-oid="20d00a4aa9">{formatKg(total)}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider" data-oid="79a2612b8a">kg CO₂e</p>
            </div>
          </div>
          <div className="min-w-0" data-oid="da5d64b9e2">
            <h2 className="font-display text-2xl font-extrabold leading-tight" data-oid="bf24ca7537">{over ? "Oops!" : `${formatKg(left)} kg left`}</h2>
            <p className="mt-2 text-sm font-medium leading-snug" data-oid="73c926f788">{moodFor(ratio)}</p>
          </div>
        </div>
      </section>

      <section data-oid="3f39b48e40">
        <h3 className="mb-3 font-display text-xl font-extrabold" data-oid="c1fa9784af">Where it came from</h3>
        <div className="grid grid-cols-4 gap-2" data-oid="84bec48c48">
          <div className="rounded-2xl border-2 border-foreground bg-sky p-2.5 shadow-pop-sm" data-oid="88e544e369">
            <p className="text-[11px] font-bold uppercase" data-oid="d3143957d0">Travel</p>
            <p className="mt-3 font-display text-xl font-extrabold" data-oid="2faed3c466">{formatKg(cats.travel)}</p>
          </div>
          <div className="rounded-2xl border-2 border-foreground bg-coral p-2.5 shadow-pop-sm" data-oid="ec1a578410">
            <p className="text-[11px] font-bold uppercase" data-oid="b47593d338">Food</p>
            <p className="mt-3 font-display text-xl font-extrabold" data-oid="8ec60e1300">{formatKg(cats.food)}</p>
          </div>
          <div className="rounded-2xl border-2 border-foreground bg-sun p-2.5 shadow-pop-sm" data-oid="8f77a8337b">
            <p className="text-[11px] font-bold uppercase" data-oid="f93faa3982">Energy</p>
            <p className="mt-3 font-display text-xl font-extrabold" data-oid="bc4d9fc8d5">{formatKg(cats.energy)}</p>
          </div>
          <div className="rounded-2xl border-2 border-foreground bg-grape p-2.5 shadow-pop-sm" data-oid="e4486e9389">
            <p className="text-[11px] font-bold uppercase" data-oid="90aaa17a7e">Stuff</p>
            <p className="mt-3 font-display text-xl font-extrabold" data-oid="4309065e00">{formatKg(cats.stuff)}</p>
          </div>
        </div>
      </section>

      <section data-oid="838344a7e1" data-oid-text-editable="false" data-oid-text-source="element:div|expression:79761bf8496b">
        <div className="mb-3 flex items-end justify-between" data-oid="a003741a1b">
          <h3 className="font-display text-xl font-extrabold" data-oid="7093b56360">Today's log</h3>
          <p className="text-sm font-semibold text-muted-foreground" data-oid="a7bf192e37" data-oid-text-editable="false" data-oid-text-source="expression:b74dbca226f9|text">{todays.length} items</p>
        </div>
        {todays.length === 0 ? (
          <button
            type="button"
            onClick={onLog}
            className="flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-foreground bg-card/60 px-6 py-8 text-center" data-oid="25b25812ba"
          >
            <Plus className="size-8" strokeWidth={3} data-oid="fdb144585d" />
            <span className="font-display text-lg font-extrabold" data-oid="dd2be30356">Nothing logged yet</span>
            <span className="text-sm text-muted-foreground" data-oid="70a98441ee">Tap here to add your first ride, meal or kWh.</span>
          </button>
        ) : (
          <ul className="space-y-2.5" data-oid="7e61f7fa59">
            {todays.map((e, index) => {
              const a = ACTIVITY_MAP[e.activityId]
              if (!a) return null
              return (
                <li key={e.id} data-index={index} className="flex items-center gap-3 rounded-2xl border-2 border-foreground bg-card p-3 shadow-pop-sm" data-oid="e3484d677b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:a4eee97f49d4|element:button">
                  <div
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-foreground ${
                      a.categoryId === "travel" ? "bg-sky" : a.categoryId === "food" ? "bg-coral" : a.categoryId === "energy" ? "bg-sun" : "bg-grape"
                    }`} data-oid="00017d735a" data-oid-shared="true" data-oid-classname-dynamic="true"
                  >
                    <ActivityIcon id={a.id} className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1" data-oid="6e741ff9f5" data-oid-shared="true">
                    <p className="truncate font-bold" data-oid="3b53f79ba2" data-oid-shared="true">{a.label}</p>
                    <p className="text-sm text-muted-foreground" data-oid="2d9f1b7b91" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:7c597d76f5e4|expression:dc99d799f0a2">
                      {e.amount} {a.unit}
                    </p>
                  </div>
                  {a.green ? (
                    <span className="flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-extrabold" data-oid="2eaa3f080d" data-oid-shared="true" data-oid-text-editable="false">
                      <Sparkles className="size-3" strokeWidth={3} data-oid="961061e2e3" data-oid-shared="true" />
                      {formatKg(e.kg)} kg
                    </span>
                  ) : (
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-extrabold" data-oid="70683985ed" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:801061d43962|text">{formatKg(e.kg)} kg</span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeEntry(e.id)}
                    aria-label={`Remove ${a.label}`}
                    className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground" data-oid="9e7344aad2" data-oid-shared="true"
                  >
                    <Trash2 className="size-4" data-oid="611012bd15" data-oid-shared="true" />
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
