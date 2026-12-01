import { useEffect, useState } from "react"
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
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:px-6 lg:py-8" data-oid="5e723d482e" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/50 animate-fade-in" data-oid="1cf24b2ecf" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Log an activity"
        className="relative max-h-[92vh] w-full max-w-[430px] overflow-y-auto rounded-t-[36px] border border-b-0 border-border bg-background px-5 pb-10 pt-3 animate-sheet-up lg:max-w-2xl lg:rounded-3xl lg:border-b" data-oid="6824167d6d" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:div|expression:7c777ba4a9e6|element:div|element:div|element:button"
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
            How much? ({activity.serving ? `servings · 1 = ${activity.serving}` : activity.unit})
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
