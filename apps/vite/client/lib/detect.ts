import type { MobileNet } from "@tensorflow-models/mobilenet"
import { GENERIC_FOOTPRINT, footprintFor, prettyLabel } from "./footprints"
import { matchIndiaFood } from "./indiaFoods"
import { impactFor, type ScanResult } from "./scan"

let modelPromise: Promise<MobileNet> | null = null

const MODEL_KEY = "indexeddb://carbonsight-mobilenet-v2"
const MODEL_FLAG = "carbonsight:model-saved"

/**
 * Loads the MobileNet vision model once. The first time it downloads (~14 MB) and saves a copy
 * to IndexedDB, so the AI keeps working with no internet afterwards.
 */
export function loadModel() {
  if (!modelPromise) {
    modelPromise = (async () => {
      const tf = await import("@tensorflow/tfjs")
      await tf.ready()
      const mobilenet = await import("@tensorflow-models/mobilenet")
      if (localStorage.getItem(MODEL_FLAG)) {
        try {
          return await mobilenet.load({ version: 2, alpha: 1.0, modelUrl: MODEL_KEY })
        } catch {
          localStorage.removeItem(MODEL_FLAG)
        }
      }
      const model = await mobilenet.load({ version: 2, alpha: 1.0 })
      try {
        const graph = (model as unknown as { model?: { save: (url: string) => Promise<unknown> } }).model
        if (graph) {
          await graph.save(MODEL_KEY)
          localStorage.setItem(MODEL_FLAG, "1")
        }
      } catch {
        /* storage full or unavailable: the service worker cache still helps */
      }
      return model
    })()
    modelPromise.catch(() => {
      modelPromise = null
    })
  }
  return modelPromise
}

export function modelSavedOffline() {
  return Boolean(localStorage.getItem(MODEL_FLAG))
}

function toResult(label: string, probability: number, image?: string): ScanResult {
  const name = prettyLabel(label)
  const india = matchIndiaFood(label)
  const fp = footprintFor(label)
  const kg = fp?.kg ?? india?.kg ?? GENERIC_FOOTPRINT.kg
  return {
    code: `ai-${label}`,
    name,
    brand: fp ? `${fp.kind} · ${fp.name}` : india ? `Food · ${india.name}` : "General product",
    image,
    kg,
    reported: false,
    impact: impactFor(kg),
    scannedAt: Date.now(),
    source: "ai",
    kind: fp?.kind ?? (india ? "Food" : "General"),
    serving: fp?.unit ?? india?.serving ?? GENERIC_FOOTPRINT.unit,
    confidence: probability,
    tip: fp?.tip,
    database: "On-device AI",
  }
}

/** Identifies what's in the frame and returns the best guess plus alternatives. */
export async function detectProduct(source: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement, image?: string): Promise<ScanResult> {
  const model = await loadModel()
  const preds = await model.classify(source, 5)
  if (!preds.length) throw new Error("nothing detected")
  const results = preds.map((p) => toResult(p.className, p.probability, image))
  // Prefer the first guess we have a real footprint for, if it's reasonably likely.
  const best = results.find((r, i) => r.brand !== "General product" && preds[i].probability > preds[0].probability * 0.35) ?? results[0]
  const alternatives = results.filter((r) => r !== best)
  return { ...best, alternatives: [best, ...alternatives] }
}

/** Grabs the current video frame as a small JPEG for the result card. */
export function snapshot(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas")
  const w = 480
  const h = Math.round((video.videoHeight / Math.max(video.videoWidth, 1)) * w) || 480
  canvas.width = w
  canvas.height = h
  canvas.getContext("2d")?.drawImage(video, 0, 0, w, h)
  return canvas.toDataURL("image/jpeg", 0.8)
}
