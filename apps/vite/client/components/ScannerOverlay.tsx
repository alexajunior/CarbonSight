import { useEffect, useRef, useState, type FormEvent } from "react"
import { BrowserMultiFormatReader, type IScannerControls } from "@zxing/browser"
import { BarcodeFormat, DecodeHintType } from "@zxing/library"
import { Barcode, Image as ImageIcon, Keyboard, Loader2, Sparkles, X } from "lucide-react"
import { toast } from "sonner"
import { OfflineError, lookupProduct, validBarcode, type ScanResult } from "../lib/scan"
import { detectProduct, loadModel, snapshot } from "../lib/detect"

type Status = "starting" | "live" | "blocked" | "timeout" | "looking" | "thinking"
type Mode = "ai" | "barcode"

const SCAN_SECONDS = 30

function makeReader() {
  const hints = new Map<DecodeHintType, unknown>()
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_8, BarcodeFormat.EAN_13, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E])
  hints.set(DecodeHintType.TRY_HARDER, true)
  return new BrowserMultiFormatReader(hints)
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

export function ScannerOverlay({
  open,
  startTyping,
  onClose,
  onResult,
}: {
  open: boolean
  startTyping?: boolean
  onClose: () => void
  onResult: (r: ScanResult) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const captureRef = useRef<HTMLInputElement>(null)
  const libraryRef = useRef<HTMLInputElement>(null)
  const controlsRef = useRef<IScannerControls | null>(null)
  const hitsRef = useRef({ code: "", count: 0 })
  const [mode, setMode] = useState<Mode>("ai")
  const [status, setStatus] = useState<Status>("starting")
  const [modelReady, setModelReady] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(SCAN_SECONDS)
  const [typing, setTyping] = useState(false)
  const [manual, setManual] = useState("")
  const [runId, setRunId] = useState(0)

  const stopCamera = () => {
    controlsRef.current?.stop()
    controlsRef.current = null
  }

  const lookup = async (code: string) => {
    stopCamera()
    setStatus("looking")
    try {
      const found = await lookupProduct(code)
      if (!found) {
        toast.error(`Barcode ${code} isn't in any open product database yet. Snap the product itself instead.`)
        setMode("ai")
        setRunId((n) => n + 1)
        return
      }
      onResult(found)
    } catch (e) {
      if (e instanceof OfflineError) {
        toast.error("You're offline and this barcode hasn't been scanned before. Use Any product: the AI works offline.")
        setMode("ai")
      } else {
        toast.error("Couldn't reach the product databases. Check your connection.")
      }
      setRunId((n) => n + 1)
    }
  }

  // Warm up the on-device AI as soon as the scanner opens.
  useEffect(() => {
    if (!open) return
    loadModel()
      .then(() => setModelReady(true))
      .catch(() => {
        setModelReady(false)
        if (!navigator.onLine) toast.error("Connect once to download the AI. After that it works offline.")
      })
  }, [open])

  // Turn the camera on as soon as the scanner opens. Barcodes are read automatically in both modes.
  useEffect(() => {
    if (!open) return
    setTyping(Boolean(startTyping))
    if (startTyping) setMode("barcode")
    let cancelled = false
    hitsRef.current = { code: "", count: 0 }
    setSecondsLeft(SCAN_SECONDS)
    setStatus("starting")

    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setStatus("blocked")
      return
    }

    makeReader()
      .decodeFromConstraints({ video: { facingMode: { ideal: "environment" } }, audio: false }, videoRef.current!, (res) => {
        if (!res) return
        const code = res.getText()
        if (code.length !== 8 && !validBarcode(code)) return
        if (hitsRef.current.code === code) hitsRef.current.count++
        else hitsRef.current = { code, count: 1 }
        if (hitsRef.current.count >= 3) void lookup(code)
      })
      .then((controls) => {
        if (cancelled) {
          controls.stop()
          return
        }
        controlsRef.current = controls
        setStatus("live")
      })
      .catch(() => {
        if (!cancelled) setStatus("blocked")
      })

    return () => {
      cancelled = true
      stopCamera()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, runId])

  useEffect(() => {
    if (status !== "live" || mode !== "barcode") return
    if (secondsLeft <= 0) {
      stopCamera()
      setStatus("timeout")
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [status, secondsLeft, mode])

  const detectLive = async () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return
    setStatus("thinking")
    try {
      const image = snapshot(video)
      const result = await detectProduct(video, image)
      stopCamera()
      onResult(result)
    } catch {
      toast.error("Couldn't recognise that. Fill the frame with the product and try again.")
      setStatus("live")
    }
  }

  const handlePhoto = async (file: File | undefined) => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setStatus("looking")
    try {
      const res = await makeReader().decodeFromImageUrl(url)
      URL.revokeObjectURL(url)
      await lookup(res.getText())
      return
    } catch {
      /* no barcode in the photo, so let the AI identify the product */
    }
    setStatus("thinking")
    try {
      const img = await loadImage(url)
      const reader = new FileReader()
      const dataUrl = await new Promise<string>((resolve) => {
        reader.onload = () => resolve(String(reader.result))
        reader.readAsDataURL(file)
      })
      const result = await detectProduct(img, dataUrl)
      stopCamera()
      onResult(result)
    } catch {
      toast.error("Couldn't recognise that photo. Try a closer, brighter shot.")
      setRunId((n) => n + 1)
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  const shutter = () => {
    if (mode === "ai" && status === "live") void detectLive()
    else captureRef.current?.click()
  }

  const submitManual = (e: FormEvent) => {
    e.preventDefault()
    const code = manual.replace(/\D/g, "")
    if (!validBarcode(code)) {
      toast.error("That barcode's check digit doesn't add up.")
      return
    }
    setTyping(false)
    void lookup(code)
  }

  if (!open) return null

  const busy = status === "looking" || status === "thinking"

  return (
    <div className="fixed inset-0 z-[60] mx-auto flex max-w-[430px] flex-col bg-foreground text-background lg:inset-6 lg:max-w-5xl lg:rounded-3xl" data-oid="b07f788b9c" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|element:div|element:div|element:div|expression:c5f5ce17490a|element:div|element:div|element:input|element:input">
      <video ref={videoRef} muted playsInline autoPlay className="absolute inset-0 h-full w-full object-cover" data-oid="f76e0e1d12" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(0_0_0/0.65)_80%)]" data-oid="141c9a600b" />

      <div className="relative z-10 flex items-center justify-between px-5 pt-14" data-oid="20757340ae">
        <button type="button" onClick={onClose} aria-label="Close scanner" className="flex size-11 items-center justify-center rounded-full bg-background/15 backdrop-blur" data-oid="addcb42d3b">
          <X className="size-5" strokeWidth={2.6} data-oid="e30d9cef10" />
        </button>
        <span className="flex items-center gap-1.5 rounded-full bg-background/15 px-3 py-1.5 text-xs font-bold backdrop-blur" data-oid="67c59dc687" data-oid-text-editable="false" data-oid-text-source="element:span|expression:43208b98a88c">
          <span data-ready={modelReady} className="size-2 rounded-full bg-haldi data-[ready=true]:bg-primary" data-oid="47da5713a3" />
          {modelReady ? "AI ready" : "Loading AI…"}
        </span>
        <span className="flex h-8 min-w-11 items-center justify-center rounded-full bg-background/15 px-3 text-xs font-bold backdrop-blur" data-oid="bfabfdc4cd">
          {status === "live" && mode === "barcode" ? `${secondsLeft}s` : ""}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-10" data-oid="0ab388b2d7" data-oid-text-editable="false" data-oid-text-source="element:div|element:p|expression:0826564e9d29">
        <div data-mode={mode} className="relative h-44 w-full max-w-[300px] transition-all duration-500 data-[mode=ai]:h-[300px]" data-oid="2015462eea" data-oid-text-editable="false" data-oid-text-source="element:span|element:span|element:span|element:span|element:span|expression:3a8d23e5f0e5">
          <span className="pointer-events-none absolute left-0 top-0 size-10 rounded-tl-3xl border-l-4 border-t-4 border-background" data-oid="bf92053bd7" />
          <span className="pointer-events-none absolute right-0 top-0 size-10 rounded-tr-3xl border-r-4 border-t-4 border-background" data-oid="26d9fdefdc" />
          <span className="pointer-events-none absolute bottom-0 left-0 size-10 rounded-bl-3xl border-b-4 border-l-4 border-background" data-oid="1574a7b127" />
          <span className="pointer-events-none absolute bottom-0 right-0 size-10 rounded-br-3xl border-b-4 border-r-4 border-background" data-oid="3f9e2bb535" />
          <span
            data-live={status === "live" || status === "thinking"}
            className="pointer-events-none absolute inset-x-4 top-1/2 h-0.5 rounded-full bg-primary opacity-0 shadow-[0_0_16px_3px_var(--primary)] data-[live=true]:animate-[scanline_1.6s_ease-in-out_infinite] data-[live=true]:opacity-100" data-oid="5d9016039f"
          />
          {busy && (
            <div className="absolute inset-0 flex items-center justify-center" data-oid="bb5cad4880">
              <span className="flex items-center gap-2 rounded-full bg-foreground/70 px-4 py-2 text-sm font-bold backdrop-blur" data-oid="f4d2ceb509" data-oid-text-editable="false">
                <Loader2 className="size-4 animate-spin" strokeWidth={2.8} data-oid="51185fef8c" />
                {status === "thinking" ? "Identifying…" : "Looking it up…"}
              </span>
            </div>
          )}
        </div>
        <p className="mt-6 max-w-[290px] text-center text-sm font-semibold text-background/85" data-oid="417dd8c267" data-oid-text-editable="false" data-oid-text-source="expression:05beaaaa091f|expression:90208a7424fd|expression:a5eabb7deeca|expression:47dbef440158|expression:b1d185711818|expression:a4e56ae5fc3a|expression:cccfd38c683f">
          {status === "starting" && "Turning on your camera…"}
          {status === "live" && mode === "ai" && "Point at any product and tap the shutter. Barcodes are read automatically."}
          {status === "live" && mode === "barcode" && "Centre the barcode inside the frame"}
          {status === "looking" && "Checking food, beauty, pet and product databases worldwide…"}
          {status === "thinking" && "On-device AI is working out what this is…"}
          {status === "timeout" && "Nothing caught in 30 seconds. Switch to Any product, or tap the shutter."}
          {status === "blocked" && "Live camera isn't available here. Tap the shutter to open your phone's camera."}
        </p>
        {status === "timeout" && (
          <button type="button" onClick={() => setRunId((n) => n + 1)} className="mt-3 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground" data-oid="183caa138c">
            Scan again
          </button>
        )}
      </div>

      {typing && (
        <form onSubmit={submitManual} className="relative z-10 mx-5 mb-4 flex gap-2 rounded-3xl bg-background p-2 text-foreground" data-oid="25b86662c6">
          <label htmlFor="overlay-code" className="sr-only" data-oid="c987e697ed">Barcode number</label>
          <input
            id="overlay-code"
            autoFocus
            inputMode="numeric"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            placeholder="Type the numbers under the barcode"
            className="h-12 min-w-0 flex-1 rounded-2xl bg-muted px-4 text-sm font-semibold outline-none placeholder:text-muted-foreground" data-oid="78e3df8540"
          />
          <button type="submit" className="h-12 rounded-2xl bg-foreground px-5 text-sm font-bold text-background" data-oid="23fae24009">
            Look up
          </button>
        </form>
      )}

      <div className="relative z-10 mx-auto mb-5 flex rounded-full bg-background/15 p-1 backdrop-blur" data-oid="5bd6f21fa1">
        <button
          type="button"
          onClick={() => setMode("ai")}
          aria-pressed={mode === "ai"}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold aria-pressed:bg-background aria-pressed:text-foreground" data-oid="0749281a65"
        >
          <Sparkles className="size-3.5" strokeWidth={2.8} data-oid="7633df6329" />
          Any product
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("barcode")
            setSecondsLeft(SCAN_SECONDS)
          }}
          aria-pressed={mode === "barcode"}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold aria-pressed:bg-background aria-pressed:text-foreground" data-oid="85315da172"
        >
          <Barcode className="size-3.5" strokeWidth={2.8} data-oid="b8655a51a6" />
          Barcode
        </button>
      </div>

      <div className="relative z-10 flex items-center justify-between px-10 pb-12" data-oid="b629f35b65">
        <button type="button" onClick={() => libraryRef.current?.click()} className="flex w-16 flex-col items-center gap-1.5 text-xs font-semibold" data-oid="fc68a7cfab">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-background/15 backdrop-blur" data-oid="319c7d10df">
            <ImageIcon className="size-5" strokeWidth={2.4} data-oid="85a123e3a8" />
          </span>
          Library
        </button>
        <button
          type="button"
          onClick={shutter}
          disabled={busy}
          aria-label={mode === "ai" ? "Identify the product" : "Take a photo of the barcode"}
          className="flex size-[78px] items-center justify-center rounded-full border-4 border-background/90 transition-transform active:scale-90 disabled:opacity-50" data-oid="89dbddae13"
        >
          <span className="flex size-[62px] items-center justify-center rounded-full bg-gradient-to-br from-haldi to-saffron text-background" data-oid="5db8c69c10">
            {mode === "ai" ? <Sparkles className="size-6" strokeWidth={2.4} data-oid="461a077467" /> : <Barcode className="size-6" strokeWidth={2.4} data-oid="0fb6adf48b" />}
          </span>
        </button>
        <button type="button" onClick={() => setTyping((t) => !t)} aria-pressed={typing} className="flex w-16 flex-col items-center gap-1.5 text-xs font-semibold" data-oid="1081e83c13">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-background/15 backdrop-blur" data-oid="813e7371e7">
            <Keyboard className="size-5" strokeWidth={2.4} data-oid="8cfcfd0bc9" />
          </span>
          Type code
        </button>
      </div>

      <input
        ref={captureRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          void handlePhoto(e.target.files?.[0])
          e.target.value = ""
        }} data-oid="7f7f24af2b"
      />
      <input
        ref={libraryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void handlePhoto(e.target.files?.[0])
          e.target.value = ""
        }} data-oid="3458a0064d"
      />
    </div>
  )
}
