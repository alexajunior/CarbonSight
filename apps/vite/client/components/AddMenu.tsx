import { Activity, Keyboard, ScanBarcode, Target } from "lucide-react"

export function AddMenu({
  open,
  onClose,
  onScan,
  onType,
  onLog,
  onGoal,
}: {
  open: boolean
  onClose: () => void
  onScan: () => void
  onType: () => void
  onLog: () => void
  onGoal: () => void
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-30" data-oid="5a94d7b9be" data-oid-component-root="true">
      <button type="button" aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-background/70 backdrop-blur-sm animate-fade-in" data-oid="fbfb07fe10" />
      <div className="absolute inset-x-5 bottom-32 mx-auto grid max-w-[430px] grid-cols-2 gap-3 animate-fade-in lg:inset-x-8 lg:bottom-auto lg:top-1/2 lg:max-w-3xl lg:-translate-y-1/2 lg:grid-cols-4" data-oid="88099d0639">
        <button type="button" onClick={onScan} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="8de600e302">
          <ScanBarcode className="size-7" strokeWidth={2.2} data-oid="e6dbbc20e4" />
          <span className="text-sm font-bold" data-oid="e52e628807">Scan anything</span>
        </button>
        <button type="button" onClick={onLog} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="23c6d9beb4">
          <Activity className="size-7" strokeWidth={2.2} data-oid="01cfd30ac8" />
          <span className="text-sm font-bold" data-oid="6513dbe594">Log activity</span>
        </button>
        <button type="button" onClick={onType} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="88106fbd77">
          <Keyboard className="size-7" strokeWidth={2.2} data-oid="8a02af9352" />
          <span className="text-sm font-bold" data-oid="4dc9edfa62">Type a barcode</span>
        </button>
        <button type="button" onClick={onGoal} className="flex flex-col items-center gap-3 rounded-3xl bg-card px-4 py-6 shadow-pop-lg" data-oid="d489ebab3b">
          <Target className="size-7" strokeWidth={2.2} data-oid="49ddf52007" />
          <span className="text-sm font-bold" data-oid="042edafe4e">New challenge</span>
        </button>
      </div>
    </div>
  )
}
