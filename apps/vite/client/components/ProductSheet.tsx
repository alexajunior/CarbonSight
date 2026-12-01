import { Car, Leaf, Lightbulb, ScanBarcode, Sparkles, Utensils, X } from "lucide-react"
import { formatKg } from "../lib/carbon"
import type { ScanResult } from "../lib/scan"

export function planetScore(kg: number) {
  return Math.max(1, Math.min(10, Math.round(10 - Math.log10(kg + 1) * 4)))
}

function sourceNote(p: ScanResult) {
  if (p.source === "ai") return "Identified on your device by AI vision. The footprint is an average for this type of product, per item, not this exact brand."
  if (p.source === "local") return "Estimate per serving from CarbonSight's Indian food database, based on average lifecycle data for the main ingredients."
  if (p.reported) return `Reported footprint per kg of product, from ${p.database ?? "Open Food Facts"}.`
  return `Product found in ${p.database ?? "Open Food Facts"}. No footprint was published, so this is a CarbonSight estimate for its category.`
}

export function ProductSheet({
  product,
  onClose,
  onLog,
  onScanAgain,
  onPick,
}: {
  product: ScanResult | null
  onClose: () => void
  onLog: (p: ScanResult) => void
  onScanAgain: () => void
  onPick: (p: ScanResult) => void
}) {
  if (!product) return null
  const score = planetScore(product.kg)
  const kmDriven = Math.max(1, Math.round(product.kg / 0.17))

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:px-6 lg:py-8" data-oid="e66b37d635" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/40 animate-fade-in" data-oid="c85b878518" />
      <div role="dialog" aria-modal="true" aria-label={product.name} className="relative max-h-[92vh] w-full max-w-[430px] overflow-y-auto rounded-t-[32px] bg-background pb-10 animate-sheet-up lg:max-w-2xl lg:rounded-3xl" data-oid="8b2e7bf3b9">
        <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gradient-to-br from-haldi/25 via-muted to-saffron/20" data-oid="5a52c73391" data-oid-text-editable="false" data-oid-text-source="expression:d8126fa1823a|expression:11601eafd9ad|expression:aab940d67f71|element:button">
          {product.source === "local" ? (
            <Utensils className="absolute size-14 text-muted-foreground/50" strokeWidth={1.8} data-oid="5091bf463a" />
          ) : (
            <ScanBarcode className="absolute size-12 text-muted-foreground/50" strokeWidth={1.8} data-oid="1f06c1a9d1" />
          )}
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              data-ai={product.source === "ai"}
              className="relative h-full w-full object-contain p-6 data-[ai=true]:object-cover data-[ai=true]:p-0"
              onError={(event) => {
                event.currentTarget.hidden = true
              }} data-oid="86c886cad4"
            />
          )}
          {product.source === "ai" && product.confidence !== undefined && (
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-foreground/75 px-3 py-1.5 text-xs font-bold text-background backdrop-blur" data-oid="195d80c3d1" data-oid-text-editable="false">
              <Sparkles className="size-3.5 text-haldi" strokeWidth={2.8} data-oid="ce09f97323" />
              AI match · {Math.round(product.confidence * 100)}%
            </span>
          )}
          <button type="button" onClick={onClose} aria-label="Close product" className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-card shadow-pop-sm" data-oid="0d7f497762">
            <X className="size-5" strokeWidth={2.6} data-oid="5cd0f6c792" />
          </button>
        </div>

        <div className="space-y-4 px-5 pt-5" data-oid="9bd5675a65" data-oid-text-editable="false" data-oid-text-source="element:div|expression:e24bcdd0a0fb|element:div|element:div|element:div|expression:402455da5db7|element:p|element:div">
          <div data-oid="609c3179e4" data-oid-text-editable="false" data-oid-text-source="element:p|element:h2|expression:799dd058a2d2">
            <p className="text-sm font-semibold text-muted-foreground" data-oid="00e9778136">{product.brand || `Barcode ${product.code}`}</p>
            <h2 className="mt-1 text-3xl font-extrabold leading-tight tracking-tight" data-oid="b26bc83cae">{product.name}</h2>
            {product.serving && <p className="mt-1 text-sm font-semibold" data-oid="ca008a156b" data-oid-text-editable="false" data-oid-text-source="text|expression:a3289e98f55c">Footprint {product.serving.startsWith("per") ? product.serving : `per serving: ${product.serving}`}</p>}
          </div>

          {product.alternatives && product.alternatives.length > 1 && (
            <div data-oid="b2e00db28b">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground" data-oid="82d015148c">Not quite? Pick what it is</p>
              <div className="flex flex-wrap gap-2" data-oid="a571121000">
                {product.alternatives.map((alt, index) => (
                  <button
                    key={alt.code}
                    type="button"
                    data-index={index}
                    aria-pressed={alt.code === product.code}
                    onClick={() => onPick({ ...alt, alternatives: product.alternatives })}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background" data-oid="a77bb26f6b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:d147a807cbca|text|expression:4bb333480258|text"
                  >
                    {alt.name} · {Math.round((alt.confidence ?? 0) * 100)}%
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-pop" data-oid="1a1f2b445c">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary" data-oid="68ebf4758d">
              <Leaf className="size-7" strokeWidth={2.4} data-oid="1b191b7c2f" />
            </span>
            <div className="min-w-0 flex-1" data-oid="416b14f385">
              <p className="text-sm font-semibold text-muted-foreground" data-oid="1d2486052e">{product.reported ? "Carbon footprint" : "Estimated carbon footprint"}</p>
              <p className="text-4xl font-extrabold tracking-tight" data-oid="d1df696ef9" data-oid-text-editable="false" data-oid-text-source="expression:95a388994b36|element:span">
                {formatKg(product.kg)}
                <span className="ml-1.5 text-base font-bold text-muted-foreground" data-oid="69061803d4">kg CO₂e</span>
              </p>
            </div>
            <span
              data-impact={product.impact}
              className="rounded-full bg-mint px-3 py-1 text-xs font-bold capitalize text-primary data-[impact=high]:bg-coral/15 data-[impact=high]:text-coral data-[impact=medium]:bg-sun/20 data-[impact=medium]:text-sun" data-oid="fe5d74a916"
            >
              {product.impact}
            </span>
          </div>

          <div className="rounded-3xl bg-card p-5 shadow-pop" data-oid="e40d8c4a84">
            <div className="flex items-center justify-between" data-oid="7cf417f152">
              <h3 className="font-bold" data-oid="2cbb3bc403">Planet score</h3>
              <p className="font-extrabold" data-oid="65bdfe2793" data-oid-text-editable="false" data-oid-text-source="expression:75ebcb361c65|text">{score}/10</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" data-oid="d553671dfa">
              <div
                data-impact={product.impact}
                className="h-full rounded-full bg-primary transition-all duration-700 data-[impact=high]:bg-coral data-[impact=medium]:bg-sun"
                style={{ width: `${score * 10}%` }} data-oid="675900fb1d" data-oid-style-dynamic="width"
              />
            </div>
            <p className="mt-3 text-sm font-medium text-muted-foreground" data-oid="89b78247c6">
              {product.impact === "low" ? "Low impact. Nice pick." : product.impact === "medium" ? "Medium impact. Fine now and then." : "High impact. Make it last, or look for a refurbished or secondhand option."}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-3xl bg-card p-4 shadow-pop" data-oid="cb8f2a932e">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky/15 text-sky" data-oid="f1f0a4f92e">
              <Car className="size-5" strokeWidth={2.4} data-oid="da07888704" />
            </span>
            <p className="text-sm font-semibold" data-oid="b22a4c6b8a" data-oid-text-editable="false" data-oid-text-source="text|expression:ffc945b6ff98|text">About the same as driving {kmDriven.toLocaleString()} km in a petrol car</p>
          </div>

          {product.tip && (
            <div className="flex items-start gap-3 rounded-3xl bg-foreground p-4 text-background shadow-pop" data-oid="09e8fd9c4f">
              <Lightbulb className="mt-0.5 size-5 shrink-0 text-haldi" strokeWidth={2.4} data-oid="1c2447dc59" />
              <p className="text-sm font-semibold" data-oid="6754a86d71">{product.tip}</p>
            </div>
          )}

          <p className="text-xs font-medium text-muted-foreground" data-oid="0740972b79">{sourceNote(product)}</p>

          <div className="flex gap-3 pt-2" data-oid="48c6df74fe">
            <button type="button" onClick={onScanAgain} className="h-14 flex-1 rounded-full border border-border bg-card text-base font-bold" data-oid="6516e474d9">
              Scan another
            </button>
            <button type="button" onClick={() => onLog(product)} className="h-14 flex-[1.4] rounded-full bg-foreground text-base font-bold text-background" data-oid="ee3406aaf8">
              Log it
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
