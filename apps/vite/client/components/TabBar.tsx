import { BarChart3, Home, Plus, Target, Trophy } from "lucide-react"

export type Tab = "home" | "progress" | "goals" | "ranks"

export function TabBar({ tab, onTab, onAdd, adding }: { tab: Tab; onTab: (t: Tab) => void; onAdd: () => void; adding: boolean }) {
  return (
    <nav className="app-tabbar fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] px-4 pb-8" data-oid="e7d267ec53" data-oid-component-root="true">
      <div className="flex items-center gap-3" data-oid="63f68ba731">
        <div className="flex flex-1 items-center rounded-[28px] bg-card p-1.5 shadow-pop-lg" data-oid="d9a5f27768">
          <button
            type="button"
            onClick={() => onTab("home")}
            aria-selected={tab === "home"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="4046b1c99a"
          >
            <Home className="size-5" strokeWidth={2.2} data-oid="8cd02f67a0" />
            Home
          </button>
          <button
            type="button"
            onClick={() => onTab("progress")}
            aria-selected={tab === "progress"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="206822ff9c"
          >
            <BarChart3 className="size-5" strokeWidth={2.2} data-oid="d549fe6837" />
            Progress
          </button>
          <button
            type="button"
            onClick={() => onTab("goals")}
            aria-selected={tab === "goals"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="565af83fa2"
          >
            <Target className="size-5" strokeWidth={2.2} data-oid="7e9474d5a5" />
            Goals
          </button>
          <button
            type="button"
            onClick={() => onTab("ranks")}
            aria-selected={tab === "ranks"}
            className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[10px] font-bold text-muted-foreground transition-colors aria-selected:bg-foreground aria-selected:text-background" data-oid="39ebeb0626"
          >
            <Trophy className="size-5" strokeWidth={2.2} data-oid="d89d74e2ec" />
            Ranks
          </button>
        </div>
        <button
          type="button"
          onClick={onAdd}
          aria-label="Add"
          aria-expanded={adding}
          className="flex size-[60px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-haldi to-primary text-primary-foreground shadow-[0_14px_30px_-10px_var(--primary)] transition-transform active:scale-95 aria-expanded:rotate-45" data-oid="7635e2bd6c"
        >
          <Plus className="size-7" strokeWidth={2.6} data-oid="1d5457f4ea" />
        </button>
      </div>
    </nav>
  )
}
