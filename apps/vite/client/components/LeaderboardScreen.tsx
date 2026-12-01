import { Crown, RotateCcw } from "lucide-react"
import { usePoints } from "../lib/points"

export function LeaderboardScreen() {
  const { players, myPoints, clearPoints } = usePoints()
  const myRank = players.findIndex((p) => p.name === "You") + 1

  return (
    <div className="space-y-6" data-oid="8eaa63d7ef" data-oid-component-root="true">
      <div data-oid="a961854838">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="b6d3d4ec43">Who's lightest on the planet?</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="25c25982cc">Points come from finished challenges.</p>
      </div>

      <section className="flex items-center justify-between rounded-[28px] border border-border bg-foreground p-5 text-background shadow-pop-lg" data-oid="7fa8a45928">
        <div data-oid="dbe353a6f8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-background/70" data-oid="89a11da001">Your rank</p>
          <p className="font-display text-5xl font-extrabold" data-oid="ab1b53df1e" data-oid-text-editable="false" data-oid-text-source="text|expression:96b49c8e4c65">#{myRank}</p>
        </div>
        <div className="text-right" data-oid="3ce964b7b0">
          <p className="text-xs font-extrabold uppercase tracking-wider text-background/70" data-oid="43276447c3">Points</p>
          <p className="font-display text-5xl font-extrabold text-primary" data-oid="de9fb8e97d">{myPoints}</p>
        </div>
      </section>

      <ol className="space-y-2" data-oid="8dcf11e13b">
        {players.map((p, index) => (
          <li
            key={p.name}
            data-me={p.name === "You"}
            data-top={index === 0}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 data-[me=true]:bg-mint data-[me=true]:border-primary data-[me=true]:shadow-pop-sm" data-oid="aa31e04986" data-oid-shared="true"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted font-display text-lg font-extrabold" data-oid="cfab981994" data-oid-shared="true">
              {index === 0 ? <Crown className="size-5" strokeWidth={2.8} data-oid="0a8d100bf5" data-oid-shared="true" /> : index + 1}
            </span>
            <span className="flex-1 font-bold" data-oid="22bda629ef" data-oid-shared="true">{p.name}</span>
            <span className="font-display text-xl font-extrabold" data-oid="0960f11b1c" data-oid-shared="true">{p.points}</span>
            <span className="text-xs font-bold text-muted-foreground" data-oid="b1dcf2e126" data-oid-shared="true">pts</span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => {
          if (window.confirm("Reset your points to 0?")) clearPoints()
        }}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-extrabold" data-oid="a6fe03f573"
      >
        <RotateCcw className="size-4" strokeWidth={2.8} data-oid="0187852785" />
        Clear my points
      </button>
    </div>
  )
}
