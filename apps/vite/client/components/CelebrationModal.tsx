import { PartyPopper } from "lucide-react"
import { usePoints } from "../lib/points"

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 41) % 100,
  delay: (i % 8) * 0.12,
  color: ["bg-primary", "bg-sun", "bg-coral", "bg-sky", "bg-grape"][i % 5],
  rotate: (i * 37) % 360,
}))

export function CelebrationModal() {
  const { celebration, dismiss } = usePoints()
  if (!celebration) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6" data-oid="8c62c13403" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={dismiss} className="absolute inset-0 bg-foreground/60 animate-fade-in" data-oid="a88fe09927" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" data-oid="c5609ce344">
        {CONFETTI.map((c, index) => (
          <span
            key={index}
            className={`absolute -top-4 h-3 w-2 rounded-sm animate-[confetti_1.8s_ease-in_forwards] ${c.color}`}
            style={{ left: `${c.left}%`, animationDelay: `${c.delay}s`, rotate: `${c.rotate}deg` }} data-oid="337a118c37" data-oid-shared="true" data-oid-style-dynamic="left,animationDelay,rotate" data-oid-classname-dynamic="true"
          />
        ))}
      </div>
      <div role="dialog" aria-modal="true" aria-label="Challenge complete" className="relative w-full max-w-[360px] animate-fade-in rounded-[32px] border border-border bg-card p-6 text-center shadow-pop-lg" data-oid="a11b347394">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-border bg-mint shadow-pop-sm" data-oid="95d1ab374e">
          <PartyPopper className="size-8" strokeWidth={2.4} data-oid="a17019b7eb" />
        </div>
        <h2 className="mt-4 font-display text-4xl font-extrabold" data-oid="4e6ea041c3">Good job!</h2>
        <p className="mt-1 text-sm font-semibold" data-oid="f830d0e10b">{celebration.title}</p>
        <p className="mt-3 font-display text-5xl font-extrabold text-foreground" data-oid="00b3923644" data-oid-text-editable="false" data-oid-text-source="text|expression:83d40a0ddf0b|text">+{celebration.points} points</p>
        <button type="button" onClick={dismiss} className="mt-6 h-12 w-full rounded-full border border-border bg-foreground text-sm font-extrabold text-background" data-oid="7357a7d2ab">
          Keep going
        </button>
      </div>
    </div>
  )
}
