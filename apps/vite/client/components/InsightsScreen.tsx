import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react"
import { GLOBAL_AVG_DAILY, categoryTotals, formatKg, lastNDays, todayKey, totalForDay, useCarbon, type CategoryId } from "../lib/carbon"

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

const TIPS: Record<CategoryId, { title: string; body: string }> = {
  travel: { title: "Pedal the short hops", body: "Swap two 10 km car trips for the bike this week and you'll skip about 3.4 kg." },
  food: { title: "Beef out, beans in", body: "Trade one beef dinner for a veggie one — that's 6 kg saved in a single meal." },
  energy: { title: "Turn it down a notch", body: "Drop the thermostat by 1°C and cut showers to 5 minutes. Easy 2 kg a day." },
  stuff: { title: "Thrift before you buy", body: "A secondhand tee saves around 9 kg versus new. Your wardrobe, but greener." },
}

const CAT_LABEL: Record<CategoryId, string> = { travel: "Travel", food: "Food", energy: "Energy", stuff: "Stuff" }

export function InsightsScreen() {
  const { entries, budget } = useCarbon()
  const days = lastNDays(7)
  const today = todayKey()
  const totals = days.map((d) => totalForDay(entries, d))
  const weekEntries = entries.filter((e) => days.includes(e.date))
  const weekTotal = totals.reduce((s, n) => s + n, 0)
  const loggedDays = totals.filter((t, i) => t > 0 || days[i] === today).length || 1
  const avg = weekTotal / loggedDays
  const scale = Math.max(budget * 1.5, ...totals)
  const cats = categoryTotals(weekEntries)
  const catSum = weekTotal || 1
  const top = (Object.keys(cats) as CategoryId[]).reduce((a, b) => (cats[b] > cats[a] ? b : a), "travel")
  const vsAvg = Math.round((1 - avg / GLOBAL_AVG_DAILY) * 100)
  const tip = TIPS[top]

  return (
    <div className="space-y-6" data-oid="6bc983e8ca" data-oid-component-root="true">
      <div data-oid="f59cf772c6">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="5f30029677">Your week, in carbon.</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="109edaa895" data-oid-text-editable="false" data-oid-text-source="text|expression:81e4a5523e4e|text">Last 7 days · dashed line is your {budget} kg budget</p>
      </div>

      <section className="rounded-[28px] border-2 border-foreground bg-card p-4 shadow-pop-lg" data-oid="fddfb16b0e">
        <div className="relative h-48" data-oid="59d2e7f51a">
          <div
            className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-foreground/60"
            style={{ bottom: `${(budget / scale) * 100}%` }} data-oid="27290cd0cd" data-oid-style-dynamic="bottom"
          />
          <div className="flex h-full items-end gap-2" data-oid="888d8d37e8">
            {days.map((d, index) => {
              const t = totals[index]
              return (
                <div key={d} className="flex h-full flex-1 flex-col items-center justify-end" data-oid="0d95db78d4" data-oid-shared="true">
                  <span className="mb-1 text-[11px] font-extrabold" data-oid="5bc79ba85c" data-oid-shared="true">{t > 0 ? formatKg(t) : ""}</span>
                  <div
                    data-over={t > budget}
                    className="w-full rounded-t-xl border-2 border-foreground bg-primary transition-all duration-700 data-[over=true]:bg-coral"
                    style={{ height: `${Math.max((t / scale) * 100, 3)}%` }} data-oid="66cf158ac0" data-oid-shared="true" data-oid-style-dynamic="height"
                  />
                </div>
              )
            })}
          </div>
        </div>
        <div className="mt-2 flex gap-2" data-oid="4a823c6a05">
          {days.map((d) => (
            <span key={d} data-today={d === today} className="flex-1 text-center text-xs font-bold text-muted-foreground data-[today=true]:text-foreground" data-oid="dac15ffd5a" data-oid-shared="true">
              {d === today ? "Today" : DAY_NAMES[new Date(`${d}T12:00:00`).getDay()]}
            </span>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3" data-oid="3dbe97abed">
        <div className="-rotate-1 rounded-3xl border-2 border-foreground bg-sky p-4 shadow-pop" data-oid="5d1c2b037b">
          <p className="text-xs font-extrabold uppercase tracking-wider" data-oid="2ad4d5478b">Week total</p>
          <p className="mt-2 font-display text-4xl font-extrabold" data-oid="fec3084194">{formatKg(weekTotal)}</p>
          <p className="text-sm font-semibold" data-oid="56baaa5bd0">kg CO₂e</p>
        </div>
        <div className="rotate-1 rounded-3xl border-2 border-foreground bg-grape p-4 shadow-pop" data-oid="4b275ef4ae">
          <p className="text-xs font-extrabold uppercase tracking-wider" data-oid="8136d845c3">Daily avg</p>
          <p className="mt-2 font-display text-4xl font-extrabold" data-oid="827c4f3f66">{formatKg(avg)}</p>
          <p className="text-sm font-semibold" data-oid="37ce1244c9">kg per day</p>
        </div>
      </section>

      <section className="flex items-center gap-3 rounded-3xl border-2 border-foreground bg-foreground p-4 text-background" data-oid="f69edd9b06">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-foreground" data-oid="3a25b7756a">
          {vsAvg >= 0 ? <TrendingDown className="size-6" strokeWidth={3} data-oid="faaa4cc64c" /> : <TrendingUp className="size-6" strokeWidth={3} data-oid="32aa53cf45" />}
        </div>
        <p className="text-sm font-semibold leading-snug" data-oid="a00e47bc73">
          {vsAvg >= 0
            ? `You're running ${vsAvg}% below the average human (${GLOBAL_AVG_DAILY} kg/day). Big flex.`
            : `You're ${Math.abs(vsAvg)}% above the average human (${GLOBAL_AVG_DAILY} kg/day). Let's chip away.`}
        </p>
      </section>

      <section data-oid="6dccb86762">
        <h3 className="mb-3 font-display text-xl font-extrabold" data-oid="691d74f4ba">The breakdown</h3>
        <div className="flex h-6 overflow-hidden rounded-full border-2 border-foreground" data-oid="c78930b2c6">
          <div className="bg-sky" style={{ width: `${(cats.travel / catSum) * 100}%` }} data-oid="007166d388" data-oid-style-dynamic="width" />
          <div className="border-l-2 border-foreground bg-coral" style={{ width: `${(cats.food / catSum) * 100}%` }} data-oid="051aaa2dfd" data-oid-style-dynamic="width" />
          <div className="border-l-2 border-foreground bg-sun" style={{ width: `${(cats.energy / catSum) * 100}%` }} data-oid="27b7f31ce6" data-oid-style-dynamic="width" />
          <div className="border-l-2 border-foreground bg-grape" style={{ width: `${(cats.stuff / catSum) * 100}%` }} data-oid="5ae3a7aefd" data-oid-style-dynamic="width" />
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold" data-oid="fac96ff02d">
          <li className="flex items-center gap-2" data-oid="2463ce9bc9" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:97e968dc19b2|text">
            <span className="size-3 rounded-full border-2 border-foreground bg-sky" data-oid="dcd6db0511" />
            Travel · {formatKg(cats.travel)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="6a78539b13" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:925054af2ba5|text">
            <span className="size-3 rounded-full border-2 border-foreground bg-coral" data-oid="4ab4f8d046" />
            Food · {formatKg(cats.food)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="119bbe930d" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:0f02c3f14a01|text">
            <span className="size-3 rounded-full border-2 border-foreground bg-sun" data-oid="212ec61d8f" />
            Energy · {formatKg(cats.energy)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="1c4838c72e" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:87876ecaeaf9|text">
            <span className="size-3 rounded-full border-2 border-foreground bg-grape" data-oid="102c6e6553" />
            Stuff · {formatKg(cats.stuff)} kg
          </li>
        </ul>
      </section>

      <section className="relative rounded-3xl border-2 border-foreground bg-sun p-5 shadow-pop" data-oid="54efeb534a">
        <span className="absolute -top-3 left-5 -rotate-2 rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-extrabold uppercase tracking-wider" data-oid="299f09d5f5">
          Swap of the week
        </span>
        <div className="flex gap-3 pt-1" data-oid="a73482fb03">
          <Lightbulb className="mt-1 size-6 shrink-0" strokeWidth={2.6} data-oid="35d2f4b234" />
          <div data-oid="4ca6fa1a18">
            <h3 className="font-display text-xl font-extrabold" data-oid="316a8e26b9">{tip.title}</h3>
            <p className="mt-1 text-sm font-medium leading-snug" data-oid="bc632cd148" data-oid-text-editable="false" data-oid-text-source="expression:099ff0e9588a|text|expression:6aa0031c5faa">
              {CAT_LABEL[top]} is your biggest source this week. {tip.body}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
