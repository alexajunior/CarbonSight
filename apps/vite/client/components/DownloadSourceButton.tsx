import { useState } from "react"
import { Download, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function DownloadSourceButton() {
  const [busy, setBusy] = useState(false)

  const download = async () => {
    setBusy(true)
    try {
      const { downloadSourceZip } = await import("../lib/sourceZip")
      await downloadSourceZip()
      toast.success("carbonsight-source.zip downloaded")
    } catch {
      toast.error("Couldn't build the download. Try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="rounded-3xl border border-dashed border-border bg-card p-5" data-oid="41828a7503" data-oid-component-root="true">
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-oid="5c5d3b7f87">For developers</p>
      <h2 className="mt-1 text-lg font-extrabold" data-oid="1170f6c620">Get the source code</h2>
      <p className="mt-1 text-sm text-muted-foreground" data-oid="94edb94cd4">A ready-to-run Vite + React project (.zip) with a README and the Copilot handoff guide.</p>
      <button
        type="button"
        onClick={download}
        disabled={busy}
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground text-sm font-bold text-background disabled:opacity-60" data-oid="5faa300594" data-oid-text-editable="false" data-oid-text-source="expression:0b02e64c2dac|expression:17b5944fa001"
      >
        {busy ? <Loader2 className="size-4 animate-spin" data-oid="ff2ed73c82" /> : <Download className="size-4" strokeWidth={2.6} data-oid="d3bc6dc4c5" />}
        {busy ? "Packing files…" : "Download source (.zip)"}
      </button>
    </section>
  )
}
