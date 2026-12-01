import { Flame, Lightbulb, Star, TrendingDown, TrendingUp } from "lucide-react"
import { GLOBAL_AVG_DAILY, categoryTotals, formatKg, lastNDays, todayKey, totalForDay, useCarbon, type CategoryId } from "../lib/carbon"
import { usePoints } from "../lib/points"
import { DownloadSourceButton } from "./DownloadSourceButton"

const DAY_NAMES = ["S", "M", "T", "W", "T", "F", "S"]

const TIPS: Record<CategoryId, { title: string; body: string }> = {
  travel: { title: "Pedal the short hops", body: "Swap two 10 km car trips for the bike and you'll skip about 3.4 kg." },
  food: { title: "Beef out, beans in", body: "Trade one beef dinner for a veggie one and save about 6 kg in one meal." },
  energy: { title: "Turn it down a notch", body: "Drop the thermostat by 1°C and keep showers to 5 minutes. That's an easy 2 kg a day." },
  stuff: { title: "Thrift before you buy", body: "A secondhand tee saves around 9 kg compared with a new one." },
}

const CAT_LABEL: Record<CategoryId, string> = { travel: "Travel", food: "Food", energy: "Energy", stuff: "Stuff" }

export function ProgressScreen() {
  const { entries, budget, streak } = useCarbon()
  const { myPoints } = usePoints()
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
    <div className="progress-dashboard" data-oid="3341a3cc3f" data-oid-component-root="true">
      <h1 className="progress-heading text-3xl font-extrabold tracking-tight" data-oid="e07cec32f8">Progress</h1>

      <section className="progress-stats grid grid-cols-2 gap-3" data-oid="cc169aae4c">
        <div className="rounded-3xl bg-card p-5 shadow-pop" data-oid="dcb5852698">
          <Flame className="size-6 text-sun" strokeWidth={2.6} data-oid="98ebb00db5" />
          <p className="mt-3 text-4xl font-extrabold" data-oid="0a6c0be921">{streak}</p>
          <p className="text-sm font-semibold text-muted-foreground" data-oid="274f2d7b89">Day streak under budget</p>
        </div>
        <div className="rounded-3xl bg-card p-5 shadow-pop" data-oid="66dea28bd3">
          <Star className="size-6 text-grape" strokeWidth={2.6} data-oid="b310f22847" />
          <p className="mt-3 text-4xl font-extrabold" data-oid="1e9e8c3e21">{myPoints}</p>
          <p className="text-sm font-semibold text-muted-foreground" data-oid="dd1e88d9d2">Challenge points</p>
        </div>
      </section>

      <section className="progress-week rounded-3xl bg-card p-5 shadow-pop" data-oid="7477fcc9d1">
        <div className="flex items-end justify-between" data-oid="5892519804">
          <div data-oid="052e2f6298">
            <h2 className="font-bold" data-oid="0d7f836e01">This week</h2>
            <p className="text-sm text-muted-foreground" data-oid="b74b706500" data-oid-text-editable="false" data-oid-text-source="text|expression:81e4a5523e4e|text">Dashed line is your {budget} kg budget</p>
          </div>
          <p className="text-2xl font-extrabold" data-oid="9a2eef987a" data-oid-text-editable="false" data-oid-text-source="expression:f4fbde91c180|element:span">
            {formatKg(weekTotal)}
            <span className="ml-1 text-sm font-semibold text-muted-foreground" data-oid="343687711f">kg</span>
          </p>
        </div>
        <div className="relative mt-5 h-40" data-oid="85875f303c">
          <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/60" style={{ bottom: `${(budget / scale) * 100}%` }} data-oid="be48bd6498" data-oid-style-dynamic="bottom" />
          <div className="flex h-full items-end gap-3" data-oid="0da2df54b1">
            {days.map((d, index) => (
              <div key={d} className="flex h-full flex-1 flex-col items-center justify-end" data-oid="fceacc58f0" data-oid-shared="true">
                <div
                  data-over={totals[index] > budget}
                  className="w-full rounded-lg bg-foreground transition-all duration-700 data-[over=true]:bg-coral"
                  style={{ height: `${Math.max((totals[index] / scale) * 100, 3)}%` }} data-oid="e8d7f086df" data-oid-shared="true" data-oid-style-dynamic="height"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex gap-3" data-oid="0d58a5a491">
          {days.map((d) => (
            <span key={d} data-today={d === today} className="flex-1 text-center text-xs font-semibold text-muted-foreground data-[today=true]:text-foreground" data-oid="50239c7f55" data-oid-shared="true">
              {DAY_NAMES[new Date(`${d}T12:00:00`).getDay()]}
            </span>
          ))}
        </div>
      </section>

      <section className="progress-average flex items-center gap-4 rounded-3xl bg-card p-5 shadow-pop" data-oid="9c236d1aa2">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary" data-oid="8b496e1ce5">
          {vsAvg >= 0 ? <TrendingDown className="size-6" strokeWidth={2.6} data-oid="c148fbb792" /> : <TrendingUp className="size-6" strokeWidth={2.6} data-oid="b79515b3a7" />}
        </span>
        <div data-oid="9cef71c470">
          <p className="text-sm font-semibold text-muted-foreground" data-oid="7323a44316">Daily average</p>
          <p className="text-2xl font-extrabold" data-oid="d0b3a7b824" data-oid-text-editable="false" data-oid-text-source="expression:60eee497a25d|text">{formatKg(avg)} kg</p>
          <p className="text-sm font-medium text-muted-foreground" data-oid="207c53d193">
            {vsAvg >= 0 ? `${vsAvg}% below the global average of ${GLOBAL_AVG_DAILY} kg` : `${Math.abs(vsAvg)}% above the global average of ${GLOBAL_AVG_DAILY} kg`}
          </p>
        </div>
      </section>

      <section className="progress-breakdown rounded-3xl bg-card p-5 shadow-pop" data-oid="13fcfc0cce">
        <h2 className="font-bold" data-oid="3c1d5e68e6">Breakdown</h2>
        <div className="mt-3 flex h-3 gap-1 overflow-hidden rounded-full" data-oid="a3a1ce8bd9">
          <div className="rounded-full bg-sky" style={{ width: `${(cats.travel / catSum) * 100}%` }} data-oid="e08136aeb1" data-oid-style-dynamic="width" />
          <div className="rounded-full bg-coral" style={{ width: `${(cats.food / catSum) * 100}%` }} data-oid="96e73ccee3" data-oid-style-dynamic="width" />
          <div className="rounded-full bg-sun" style={{ width: `${(cats.energy / catSum) * 100}%` }} data-oid="20611b7d5e" data-oid-style-dynamic="width" />
          <div className="rounded-full bg-grape" style={{ width: `${(cats.stuff / catSum) * 100}%` }} data-oid="9417d75dba" data-oid-style-dynamic="width" />
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold" data-oid="72a8c380b7">
          <li className="flex items-center gap-2" data-oid="f9f3f6c2a6" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:97e968dc19b2|text">
            <span className="size-2.5 rounded-full bg-sky" data-oid="b15d880724" />
            Travel · {formatKg(cats.travel)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="248cc3c294" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:925054af2ba5|text">
            <span className="size-2.5 rounded-full bg-coral" data-oid="f8b9d08432" />
            Food · {formatKg(cats.food)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="99d43ba07c" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:0f02c3f14a01|text">
            <span className="size-2.5 rounded-full bg-sun" data-oid="950c5f75b0" />
            Energy · {formatKg(cats.energy)} kg
          </li>
          <li className="flex items-center gap-2" data-oid="7e72af54a6" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:87876ecaeaf9|text">
            <span className="size-2.5 rounded-full bg-grape" data-oid="eb8efa748b" />
            Stuff · {formatKg(cats.stuff)} kg
          </li>
        </ul>
      </section>

      <section className="progress-tip flex gap-4 rounded-3xl bg-foreground p-5 text-background shadow-pop" data-oid="6f3e167795">
        <Lightbulb className="mt-0.5 size-6 shrink-0 text-sun" strokeWidth={2.4} data-oid="e04e9025e7" />
        <div data-oid="77cd559223">
          <p className="text-xs font-bold uppercase tracking-wider text-background/60" data-oid="98974bd753">Swap of the week</p>
          <h3 className="mt-1 text-lg font-extrabold" data-oid="6d4693149f">{tip.title}</h3>
          <p className="mt-1 text-sm font-medium text-background/80" data-oid="8a990106da" data-oid-text-editable="false" data-oid-text-source="expression:099ff0e9588a|text|expression:6aa0031c5faa">
            {CAT_LABEL[top]} is your biggest source this week. {tip.body}
          </p>
        </div>
      </section>
      <DownloadSourceButton />
    </div>
  )
}
