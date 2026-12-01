import { useState, type FormEvent } from "react"
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from "lucide-react"
import { customPoints, usePoints } from "../lib/points"

export function ChallengesScreen() {
  const { challenges, complete, addCustom, remove, move } = usePoints()
  const [draft, setDraft] = useState("")
  const builtIns = challenges.filter((c) => c.builtIn)
  const custom = challenges.filter((c) => !c.builtIn)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    addCustom(draft)
    setDraft("")
  }

  return (
    <div className="challenges-dashboard" data-oid="dd3f6b4f2c" data-oid-component-root="true">
      <div className="challenges-heading" data-oid="07bad297fd">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="ad1c4f12df">Small goals, real points.</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="c4b7216c1a">Finish a challenge to earn points and climb the leaderboard.</p>
      </div>

      <section className="challenges-featured space-y-3" data-oid="aa0863d6c9">
        <h2 className="font-display text-xl font-extrabold" data-oid="15939734d4">Featured challenges</h2>
        <div className="flex items-center gap-3 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-4 shadow-pop-sm" data-oid="5130367fe1">
          <div className="min-w-0 flex-1" data-oid="6ac9e0d511">
            <h3 className="font-bold" data-oid="94163096a0">{builtIns[0].title}</h3>
            <p className="text-sm font-extrabold text-muted-foreground" data-oid="4ed90139ad" data-oid-text-editable="false" data-oid-text-source="text|expression:494edbb19c5e|text">+{builtIns[0].points} points</p>
          </div>
          <button type="button" onClick={() => complete(builtIns[0].id)} className="h-11 rounded-full border border-border bg-foreground px-4 text-sm font-extrabold text-background" data-oid="4460615160">
            Complete
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-4 shadow-pop-sm" data-oid="5fafebf92f">
          <div className="min-w-0 flex-1" data-oid="5d42b88003">
            <h3 className="font-bold" data-oid="fae9ec0f14">{builtIns[1].title}</h3>
            <p className="text-sm font-extrabold text-muted-foreground" data-oid="eefd979f0e" data-oid-text-editable="false" data-oid-text-source="text|expression:ebad3ce61143|text">+{builtIns[1].points} points</p>
          </div>
          <button type="button" onClick={() => complete(builtIns[1].id)} className="h-11 rounded-full border border-border bg-foreground px-4 text-sm font-extrabold text-background" data-oid="149a5a1178">
            Complete
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-4 shadow-pop-sm" data-oid="7e16da9a98">
          <div className="min-w-0 flex-1" data-oid="e26a6c19a6">
            <h3 className="font-bold" data-oid="1bf4aa6ca3">{builtIns[2].title}</h3>
            <p className="text-sm font-extrabold text-muted-foreground" data-oid="1037c52530" data-oid-text-editable="false" data-oid-text-source="text|expression:0909620135cd|text">+{builtIns[2].points} points</p>
          </div>
          <button type="button" onClick={() => complete(builtIns[2].id)} className="h-11 rounded-full border border-border bg-foreground px-4 text-sm font-extrabold text-background" data-oid="7e0e2e0317">
            Complete
          </button>
        </div>
      </section>

      <section className="challenges-custom space-y-3" data-oid="7d4a142fec">
        <h2 className="font-display text-xl font-extrabold" data-oid="3274d211c6">Your own goals</h2>
        <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-4 shadow-pop" data-oid="0194748e9c">
          <label htmlFor="goal" className="text-xs font-extrabold uppercase tracking-wider" data-oid="2ff7bcc92c">New goal</label>
          <div className="mt-2 flex gap-2" data-oid="4bf1d08775">
            <input
              id="goal"
              value={draft}
              maxLength={100}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="e.g. Walk to class every day this week"
              className="h-12 min-w-0 flex-1 rounded-full border border-border bg-card px-4 text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="8c59523504"
            />
            <button type="submit" aria-label="Add goal" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-foreground text-background" data-oid="1440a3759f">
              <Plus className="size-5" strokeWidth={3} data-oid="78db4703dd" />
            </button>
          </div>
          <p className="mt-2 text-xs font-bold" data-oid="2d23b27f11">
            {draft.trim() ? `Worth about ${customPoints(draft.trim())} points · ${draft.length}/100` : "Bigger, greener goals earn more, up to 100 points."}
          </p>
        </form>

        <ul className="space-y-2" data-oid="a0c327e408" data-oid-text-editable="false" data-oid-text-source="expression:52081636120d|expression:177671255392">
          {custom.map((c, index) => (
            <li
              key={c.id}
              data-done={c.done}
              className="flex items-center gap-2 rounded-3xl border border-l-4 border-border border-l-foreground bg-card p-3 data-[done=true]:border-l-primary data-[done=true]:bg-muted" data-oid="cbee5dd1b2" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:aa97a3ce6cea"
            >
              <div className="flex flex-col" data-oid="13083b5385" data-oid-shared="true">
                <button type="button" aria-label="Move up" disabled={index === 0} onClick={() => move(c.id, -1)} className="p-1 disabled:opacity-25" data-oid="f6642bbd66" data-oid-shared="true">
                  <ArrowUp className="size-4" strokeWidth={3} data-oid="3ca11d180f" data-oid-shared="true" />
                </button>
                <button type="button" aria-label="Move down" disabled={index === custom.length - 1} onClick={() => move(c.id, 1)} className="p-1 disabled:opacity-25" data-oid="f3a5a74f7b" data-oid-shared="true">
                  <ArrowDown className="size-4" strokeWidth={3} data-oid="44877953fd" data-oid-shared="true" />
                </button>
              </div>
              <div className="min-w-0 flex-1" data-oid="70b82b53cf" data-oid-shared="true">
                <h3 data-done={c.done} className="font-bold data-[done=true]:line-through" data-oid="e456b0995f" data-oid-shared="true">{c.title}</h3>
                <p className="text-sm font-extrabold text-muted-foreground" data-oid="48a3359765" data-oid-shared="true">{c.done ? `Earned ${c.points} points` : `+${c.points} points`}</p>
              </div>
              {c.done ? (
                <button type="button" aria-label={`Delete ${c.title}`} onClick={() => remove(c.id)} className="flex size-11 items-center justify-center rounded-full border border-border bg-card" data-oid="d6b4a940ac" data-oid-shared="true">
                  <Trash2 className="size-4" strokeWidth={2.6} data-oid="211524670f" data-oid-shared="true" />
                </button>
              ) : (
                <button type="button" aria-label={`Complete ${c.title}`} onClick={() => complete(c.id)} className="flex size-11 items-center justify-center rounded-full border border-border bg-primary" data-oid="48f18aaa2f" data-oid-shared="true">
                  <Check className="size-5" strokeWidth={3} data-oid="6b97cf656a" data-oid-shared="true" />
                </button>
              )}
            </li>
          ))}
          {custom.length === 0 && <li className="rounded-3xl border-2 border-dashed border-foreground p-4 text-center text-sm font-bold" data-oid="e03bb1e3b1">No goals yet. Add one above.</li>}
        </ul>
      </section>
    </div>
  )
}
