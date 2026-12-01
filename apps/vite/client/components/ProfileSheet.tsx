import { Cloud, CloudOff, Loader2, LogOut, X } from "lucide-react"
import { useAuth } from "../lib/auth"
import { usePoints } from "../lib/points"
import { useCarbon } from "../lib/carbon"
import type { SyncState } from "./useCloudSync"

export function ProfileSheet({ open, onClose, sync }: { open: boolean; onClose: () => void; sync: SyncState }) {
  const { user, signOut, cloud } = useAuth()
  const { myPoints } = usePoints()
  const { entries, streak } = useCarbon()
  if (!open || !user) return null
  const initial = (user.name || user.email || "G").charAt(0).toUpperCase()

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:px-6 lg:py-8" data-oid="e8d0723ae9" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/40 animate-fade-in" data-oid="092473b909" />
      <div role="dialog" aria-modal="true" aria-label="Your profile" className="relative w-full max-w-[430px] rounded-t-[32px] bg-background px-5 pb-12 pt-5 animate-sheet-up lg:max-w-xl lg:rounded-3xl" data-oid="377166fb0e">
        <button type="button" onClick={onClose} aria-label="Close profile" className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-card shadow-pop-sm" data-oid="923124b862">
          <X className="size-5" strokeWidth={2.6} data-oid="756c03768c" />
        </button>
        <div className="flex items-center gap-4" data-oid="9d35bc0ea6">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-haldi to-saffron text-2xl font-extrabold text-background shadow-pop" data-oid="390243f44d">{initial}</span>
          <div className="min-w-0" data-oid="9e5c5c5524">
            <h2 className="truncate text-2xl font-extrabold" data-oid="23b2bd1ad0">{user.name || "Your account"}</h2>
            <p className="truncate text-sm font-semibold text-muted-foreground" data-oid="45163ad014">{user.guest ? "Guest · data stays on this device" : user.email}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3" data-oid="42e7c8e72c">
          <div className="rounded-2xl bg-card p-4 text-center shadow-pop-sm" data-oid="dcd5eb6879">
            <p className="text-2xl font-extrabold" data-oid="c5818431dc">{myPoints}</p>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="ac19b1af17">Points</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-pop-sm" data-oid="4e7d3b5994">
            <p className="text-2xl font-extrabold" data-oid="527efa7f0f">{streak}</p>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="684a5d778c">Day streak</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-pop-sm" data-oid="8c765efe8d">
            <p className="text-2xl font-extrabold" data-oid="d9094d6e6f">{entries.length}</p>
            <p className="text-xs font-semibold text-muted-foreground" data-oid="454984abd8">Logs</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-pop-sm" data-oid="9bc224ccc5" data-oid-text-editable="false" data-oid-text-source="expression:26f86b661d56|element:p">
          {sync === "saving" || sync === "loading" ? (
            <Loader2 className="size-5 animate-spin text-saffron" data-oid="b775624e50" />
          ) : sync === "saved" ? (
            <Cloud className="size-5 text-saffron" strokeWidth={2.4} data-oid="c919921601" />
          ) : (
            <CloudOff className="size-5 text-muted-foreground" strokeWidth={2.4} data-oid="801da89e54" />
          )}
          <p className="text-sm font-semibold" data-oid="a287623c5d" data-oid-text-editable="false" data-oid-text-source="expression:9ec55a239024|expression:092843e8e486|expression:f22f454e6092|expression:aa96d87bb685|expression:686a5df8f7d7|expression:12dddd170575">
            {sync === "saved" && "Synced to your CarbonSight account"}
            {sync === "saving" && "Saving your latest changes…"}
            {sync === "loading" && "Loading your data…"}
            {sync === "offline" && "Offline. Changes are saved on this phone and will sync when you're back online."}
            {sync === "error" && "Couldn't sync. Check the database setup."}
            {sync === "off" && (cloud ? "Sign in with an account to sync across devices" : "Saved on this device (cloud database not connected)")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose()
            void signOut()
          }}
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-base font-bold" data-oid="a8dc6f6ce6" data-oid-text-editable="false"
        >
          <LogOut className="size-5" strokeWidth={2.4} data-oid="0c9a84cf24" />
          {user.guest ? "Exit guest mode" : "Sign out"}
        </button>
      </div>
    </div>
  )
}
