import { Bike, Car, Feather, Flame, Footprints, Lock, Recycle, Salad, Trophy, type LucideIcon } from "lucide-react"
import { formatKg, totalForDay, useCarbon, type Entry } from "../lib/carbon"

type Badge = {
  id: string
  name: string
  desc: string
  icon: LucideIcon
  tile: string
  tilt: string
  check: (entries: Entry[], streak: number) => boolean
}

function days(entries: Entry[]) {
  return Array.from(new Set(entries.map((e) => e.date)))
}

const BADGES: Badge[] = [
  { id: "first", name: "First Step", desc: "Log your very first activity", icon: Footprints, tile: "bg-sky", tilt: "-rotate-2", check: (e) => e.length > 0 },
  { id: "roll", name: "On a Roll", desc: "3 days in a row under budget", icon: Flame, tile: "bg-coral", tilt: "rotate-1", check: (_, s) => s >= 3 },
  { id: "week", name: "Week Warrior", desc: "7 days in a row under budget", icon: Trophy, tile: "bg-sun", tilt: "rotate-2", check: (_, s) => s >= 7 },
  { id: "plant", name: "Plant Power", desc: "Eat 5 veggie or vegan meals", icon: Salad, tile: "bg-primary", tilt: "-rotate-1", check: (e) => e.filter((x) => x.activityId === "veggie" || x.activityId === "vegan").reduce((s, x) => s + x.amount, 0) >= 5 },
  { id: "pedal", name: "Pedal Pusher", desc: "Bike or walk instead of driving", icon: Bike, tile: "bg-grape", tilt: "rotate-1", check: (e) => e.some((x) => x.activityId === "bike") },
  { id: "carfree", name: "Car-Free Day", desc: "A logged day with no car or flight", icon: Car, tile: "bg-sky", tilt: "-rotate-2", check: (e) => days(e).some((d) => !e.some((x) => x.date === d && (x.activityId === "car" || x.activityId === "flight"))) },
  { id: "thrift", name: "Thrift Hero", desc: "Choose secondhand over new", icon: Recycle, tile: "bg-coral", tilt: "rotate-2", check: (e) => e.some((x) => x.activityId === "secondhand") },
  { id: "feather", name: "Featherweight", desc: "Finish a day under 3 kg", icon: Feather, tile: "bg-sun", tilt: "-rotate-1", check: (e) => days(e).some((d) => totalForDay(e, d) < 3) },
]

export function BadgesScreen() {
  const { entries, streak } = useCarbon()
  const unlocked = BADGES.filter((b) => b.check(entries, streak)).length
  const totalKg = entries.reduce((s, e) => s + e.kg, 0)
  const loggedDays = days(entries).length

  return (
    <div className="space-y-6" data-oid="e8d8a51720" data-oid-component-root="true">
      <div data-oid="afd54d35da">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="a2f2cc995d">Badge wall.</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="12f839db6b" data-oid-text-editable="false" data-oid-text-source="expression:9bb5a73dfd4d|text|expression:20532948bfed|text">
          {unlocked} of {BADGES.length} unlocked — keep logging to collect them all.
        </p>
      </div>

      <div className="h-4 overflow-hidden rounded-full border-2 border-foreground bg-card" data-oid="3049015046">
        <div className="h-full bg-primary transition-all duration-700" style={{ width: `${(unlocked / BADGES.length) * 100}%` }} data-oid="0adf8f01b0" data-oid-style-dynamic="width" />
      </div>

      <ul className="grid grid-cols-2 gap-4" data-oid="e1ce35f7ee">
        {BADGES.map((b, index) => {
          const ok = b.check(entries, streak)
          const Icon = b.icon
          return (
            <li
              key={b.id}
              data-index={index}
              data-unlocked={ok}
              className={`rounded-3xl border-2 border-dashed border-foreground/40 bg-card/50 p-4 data-[unlocked=true]:border-solid data-[unlocked=true]:border-foreground data-[unlocked=true]:bg-card data-[unlocked=true]:shadow-pop ${ok ? b.tilt : ""}`} data-oid="fbc3315d63" data-oid-shared="true" data-oid-classname-dynamic="true"
            >
              <div
                className={`flex size-14 items-center justify-center rounded-2xl border-2 border-foreground ${ok ? b.tile : "bg-muted"}`} data-oid="2835746436" data-oid-shared="true" data-oid-classname-dynamic="true"
              >
                {ok ? <Icon className="size-7" strokeWidth={2.6} /> : <Lock className="size-6 text-muted-foreground" strokeWidth={2.6} data-oid="2b8cb00a96" data-oid-shared="true" />}
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold leading-tight" data-oid="a08377f5af" data-oid-shared="true">{b.name}</h3>
              <p className="mt-1 text-xs font-medium leading-snug text-muted-foreground" data-oid="e5344c5eda" data-oid-shared="true">{b.desc}</p>
            </li>
          )
        })}
      </ul>

      <section className="grid grid-cols-3 gap-2 rounded-3xl border-2 border-foreground bg-foreground p-4 text-background" data-oid="c3ecd6557a">
        <div data-oid="785678fd29">
          <p className="font-display text-3xl font-extrabold text-primary" data-oid="2889ea16ac">{entries.length}</p>
          <p className="text-xs font-semibold" data-oid="3b29cb8216">activities logged</p>
        </div>
        <div data-oid="f068fd2620">
          <p className="font-display text-3xl font-extrabold text-sun" data-oid="e1c7d58382">{loggedDays}</p>
          <p className="text-xs font-semibold" data-oid="27b1413c0b">days tracked</p>
        </div>
        <div data-oid="0d203ec6bb">
          <p className="font-display text-3xl font-extrabold text-coral" data-oid="0300743420">{formatKg(totalKg)}</p>
          <p className="text-xs font-semibold" data-oid="2023bc3983">kg CO₂e total</p>
        </div>
      </section>
    </div>
  )
}
