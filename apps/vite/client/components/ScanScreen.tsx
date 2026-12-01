import { useEffect, useRef, useState, type FormEvent } from "react"
import { BrowserMultiFormatReader, type IScannerControls } from "@zxing/browser"
import { BarcodeFormat, DecodeHintType } from "@zxing/library"
import { Camera, CameraOff, Car, Loader2, Plus, ScanBarcode, Search } from "lucide-react"
import { toast } from "sonner"
import { formatKg, useCarbon } from "../lib/carbon"
import { loadHistory, lookupProduct, saveHistory, validBarcode, type ScanResult } from "../lib/scan"

type Status = "idle" | "scanning" | "looking" | "error" | "notfound" | "timeout"

const SCAN_SECONDS = 30

export function ScanScreen() {
  const { addEntry } = useCarbon()
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsRef = useRef<IScannerControls | null>(null)
  const hitsRef = useRef({ code: "", count: 0 })
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")
  const [secondsLeft, setSecondsLeft] = useState(SCAN_SECONDS)
  const [manual, setManual] = useState("")
  const [result, setResult] = useState<ScanResult | null>(null)
  const [history, setHistory] = useState<ScanResult[]>(loadHistory)

  const stopCamera = () => {
    controlsRef.current?.stop()
    controlsRef.current = null
  }

  useEffect(() => () => stopCamera(), [])

  useEffect(() => {
    if (status !== "scanning") return
    if (secondsLeft <= 0) {
      stopCamera()
      setStatus("timeout")
      setMessage("No barcode caught in 30 seconds. Try better light, or type the number below.")
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [status, secondsLeft])

  const lookup = async (code: string) => {
    setStatus("looking")
    setMessage(`Looking up ${code} on Open Food Facts…`)
    try {
      const found = await lookupProduct(code)
      if (!found) {
        setStatus("notfound")
        setMessage(`Barcode ${code} isn't on Open Food Facts yet.`)
        return
      }
      setResult(found)
      setHistory((prev) => {
        const next = [found, ...prev.filter((p) => p.code !== found.code)]
        saveHistory(next)
        return next
      })
      setStatus("idle")
      setMessage("")
    } catch {
      setStatus("error")
      setMessage("Couldn't reach Open Food Facts. Check your connection and try again.")
    }
  }

  const startScanner = async () => {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setStatus("error")
      setMessage("The camera only works over HTTPS in a browser that allows it. You can type the barcode below.")
      return
    }
    hitsRef.current = { code: "", count: 0 }
    setSecondsLeft(SCAN_SECONDS)
    setStatus("scanning")
    setMessage("Centre the barcode in the frame")
    try {
      const hints = new Map<DecodeHintType, unknown>()
      hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_8, BarcodeFormat.EAN_13, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E])
      const reader = new BrowserMultiFormatReader(hints)
      controlsRef.current = await reader.decodeFromConstraints(
        { video: { facingMode: "environment" } },
        videoRef.current!,
        (res) => {
          if (!res) return
          const code = res.getText()
          if (code.length !== 8 && !validBarcode(code)) return
          const hits = hitsRef.current
          if (hits.code === code) hits.count++
          else hitsRef.current = { code, count: 1 }
          if (hitsRef.current.count >= 3) {
            stopCamera()
            void lookup(code)
          }
        },
      )
    } catch {
      stopCamera()
      setStatus("error")
      setMessage("Couldn't open the camera. Allow camera access, or type the barcode below.")
    }
  }

  const cancelScanner = () => {
    stopCamera()
    setStatus("idle")
    setMessage("")
  }

  const submitManual = (e: FormEvent) => {
    e.preventDefault()
    const code = manual.replace(/\D/g, "")
    if (!validBarcode(code)) {
      toast.error("That barcode's check digit doesn't add up. Double-check the number.")
      return
    }
    stopCamera()
    void lookup(code)
  }

  const logResult = (r: ScanResult) => {
    addEntry("scan", r.kg)
    toast.success(`${r.name} added to today · ${formatKg(r.kg)} kg CO₂e`)
  }

  return (
    <div className="space-y-6" data-oid="de9dcfa53d" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:section|element:form|element:div|expression:5c9f87805992|expression:367aea50e668">
      <div data-oid="69c9cfb77d">
        <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight" data-oid="2cad6e4c63">Scan it. See its carbon.</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground" data-oid="cf71c7c34a">Scan products to track their carbon footprint, using live data from Open Food Facts.</p>
      </div>

      <section className="rounded-[28px] border-2 border-foreground bg-foreground p-3 text-background shadow-pop-lg" data-oid="4e02959a09" data-oid-text-editable="false" data-oid-text-source="element:div|expression:77ab0050a38a">
        <div className="relative h-64 overflow-hidden rounded-[20px] bg-foreground" data-oid="016c9b66d8" data-oid-text-editable="false" data-oid-text-source="element:video|element:div|element:span|expression:d5d83225253a|expression:a33ecbb1395f">
          <video
            ref={videoRef}
            muted
            playsInline
            data-live={status === "scanning"}
            className="absolute inset-0 h-full w-full object-cover opacity-0 data-[live=true]:opacity-100" data-oid="b308432c3e"
          />
          <div className="pointer-events-none absolute inset-x-8 top-1/2 h-28 -translate-y-1/2 rounded-2xl border-[3px] border-dashed border-primary" data-oid="15a1356b36" />
          <span
            data-live={status === "scanning"}
            className="pointer-events-none absolute inset-x-10 top-1/2 h-1 rounded-full bg-primary opacity-0 shadow-[0_0_18px_4px_var(--primary)] data-[live=true]:animate-[scanline_1.6s_ease-in-out_infinite] data-[live=true]:opacity-100" data-oid="f00fa8169c"
          />
          {status !== "scanning" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-8 text-center" data-oid="7911e46481" data-oid-text-editable="false" data-oid-text-source="expression:8107c4f4d7fd|element:p">
              {status === "looking" ? (
                <Loader2 className="size-9 animate-spin text-primary" strokeWidth={2.6} data-oid="2ebb815754" />
              ) : status === "error" ? (
                <CameraOff className="size-9 text-coral" strokeWidth={2.4} data-oid="cffd87b5d3" />
              ) : (
                <ScanBarcode className="size-10 text-primary" strokeWidth={2.4} data-oid="c966252dd5" />
              )}
              <p className="text-sm font-semibold text-background/80" data-oid="6be6dbe9a8">{message || "EAN-8, EAN-13, UPC-A and UPC-E barcodes"}</p>
            </div>
          )}
          {status === "scanning" && (
            <span className="absolute right-3 top-3 rounded-full border-2 border-background bg-foreground/70 px-3 py-1 text-xs font-extrabold" data-oid="914dabc1d1" data-oid-text-editable="false" data-oid-text-source="expression:27189e92839b|text">
              {secondsLeft}s
            </span>
          )}
        </div>
        {status === "scanning" ? (
          <button
            type="button"
            onClick={cancelScanner}
            className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-background bg-transparent font-display text-lg font-extrabold" data-oid="004c38a3fa"
          >
            Stop scanner
          </button>
        ) : (
          <button
            type="button"
            onClick={startScanner}
            disabled={status === "looking"}
            className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-foreground bg-primary font-display text-lg font-extrabold text-foreground disabled:opacity-60" data-oid="5aec6f4f00"
          >
            <Camera className="size-5" strokeWidth={2.8} data-oid="795052eb27" />
            Start Scanner
          </button>
        )}
      </section>

      <form onSubmit={submitManual} className="flex gap-2" data-oid="5a3927ba59">
        <label htmlFor="manual-code" className="sr-only" data-oid="a9cff0d850">Barcode number</label>
        <div className="flex h-12 flex-1 items-center gap-2 rounded-full border-2 border-foreground bg-card px-4" data-oid="a1876cd62b">
          <Search className="size-4 shrink-0" strokeWidth={2.8} data-oid="e38b7a1114" />
          <input
            id="manual-code"
            inputMode="numeric"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            placeholder="Or type a barcode"
            className="h-full w-full bg-transparent text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="b2b2a4f536"
          />
        </div>
        <button type="submit" className="h-12 rounded-full border-2 border-foreground bg-sky px-5 text-sm font-extrabold shadow-pop-sm" data-oid="0d4ac124f7">
          Look up
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2" data-oid="bf174b7c2f">
        <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground" data-oid="6bd4dadc57">Try</span>
        <button type="button" onClick={() => lookup("3017620422003")} className="rounded-full border-2 border-foreground bg-card px-3 py-1.5 text-xs font-bold" data-oid="0a5bc15d8d">
          Nutella
        </button>
        <button type="button" onClick={() => lookup("5449000000996")} className="rounded-full border-2 border-foreground bg-card px-3 py-1.5 text-xs font-bold" data-oid="0777cd834a">
          Coca-Cola
        </button>
        <button type="button" onClick={() => lookup("8076800195057")} className="rounded-full border-2 border-foreground bg-card px-3 py-1.5 text-xs font-bold" data-oid="b306967228">
          Barilla spaghetti
        </button>
      </div>

      {result && (
        <section
          data-impact={result.impact}
          className="relative rounded-[28px] border-2 border-foreground bg-primary p-5 shadow-pop data-[impact=high]:bg-coral data-[impact=medium]:bg-sun" data-oid="4bd56d667e" data-oid-text-editable="false" data-oid-text-source="element:span|element:div|element:div|element:p|element:p|expression:b6ba47422fb1|element:button"
        >
          <span className="absolute -top-3 left-5 -rotate-2 rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-extrabold uppercase tracking-wider" data-oid="a6465f3ba1">
            {result.reported ? "Carbon Footprint" : "Estimated Carbon Footprint"}
          </span>
          <div className="flex items-start gap-4 pt-1" data-oid="ca86ed39b6">
            <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-foreground bg-card" data-oid="d6b899f0e1" data-oid-text-editable="false">
              <ScanBarcode className="absolute size-7 text-muted-foreground" strokeWidth={2.2} data-oid="bad59f81f6" />
              {result.image && (
                <img
                  src={result.image}
                  alt={result.name}
                  className="relative h-full w-full object-contain"
                  onError={(event) => {
                    event.currentTarget.hidden = true
                  }} data-oid="d14412881a"
                />
              )}
            </div>
            <div className="min-w-0 flex-1" data-oid="64952e6144">
              <h2 className="font-display text-2xl font-extrabold leading-tight" data-oid="b97e22b504">{result.name}</h2>
              <p className="text-sm font-semibold" data-oid="ca4145218a">{result.brand || `Barcode ${result.code}`}</p>
            </div>
          </div>
          <div className="mt-4 flex items-end gap-2" data-oid="1e4807c234">
            <span className="font-display text-6xl font-extrabold leading-none" data-oid="ac76ac8216">{formatKg(result.kg)}</span>
            <span className="pb-1 text-sm font-bold" data-oid="23c7cdda15" data-oid-text-editable="false" data-oid-text-source="text|expression:f1542cd3afdc">kg CO₂e {result.reported ? "per kg" : "per unit"}</span>
          </div>
          <p className="mt-3 text-base font-extrabold" data-oid="d72c8a1a08">
            {result.impact === "low" ? "Low impact. Nice pick." : result.impact === "medium" ? "Medium impact. Fine now and then." : "High impact. Worth looking for a swap."}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold" data-oid="ba3dc320aa" data-oid-text-editable="false">
            <Car className="size-4" strokeWidth={2.6} data-oid="7a8783324e" />
            About the same as driving {Math.max(1, Math.round(result.kg / 0.17))} km
          </p>
          {!result.reported && (
            <p className="mt-2 text-xs font-semibold" data-oid="0a3893509b">Open Food Facts has no footprint for this one, so this is a rough estimate based on its category.</p>
          )}
          <button
            type="button"
            onClick={() => logResult(result)}
            className="mt-4 flex h-12 w-full items-center justify-center gap-1.5 rounded-full border-2 border-foreground bg-foreground text-sm font-extrabold text-background" data-oid="72b0a5f276"
          >
            <Plus className="size-4" strokeWidth={3} data-oid="3a56e70c96" />
            Add to today
          </button>
        </section>
      )}

      {history.length > 0 && (
        <section data-oid="49035f00e0">
          <h3 className="mb-3 font-display text-xl font-extrabold" data-oid="85ffd47953">Recent scans</h3>
          <ul className="space-y-2" data-oid="08cbd23547">
            {history.map((h, index) => (
              <li key={h.code} data-index={index} data-oid="e54cfafff0" data-oid-shared="true">
                <button
                  type="button"
                  onClick={() => {
                    setResult(h)
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  aria-current={result?.code === h.code}
                  className="flex w-full items-center gap-3 rounded-2xl border-2 border-foreground bg-card p-3 text-left aria-[current=true]:bg-muted" data-oid="9a149ea3b0" data-oid-shared="true"
                >
                  <span
                    data-impact={h.impact}
                    className="size-4 shrink-0 rounded-full border-2 border-foreground bg-primary data-[impact=high]:bg-coral data-[impact=medium]:bg-sun" data-oid="fc848fb782" data-oid-shared="true"
                  />
                  <span className="min-w-0 flex-1 truncate font-bold" data-oid="876530d505" data-oid-shared="true">{h.name}</span>
                  <span className="text-sm font-extrabold" data-oid="cb6cba7d9b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:8688aeebf129|text">{formatKg(h.kg)} kg</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
