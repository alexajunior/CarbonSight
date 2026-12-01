import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { assetPath } from "../lib/assetPath"

// 3 scenes × 2.5s + 2s logo + 0.5s fade-out = exactly 10 seconds.
const SCENE_MS = 2500
const LOGO_MS = 2000
const FADE_MS = 500

const kenBurns = {
  initial: { opacity: 0, scale: 1.18 },
  animate: { opacity: 1, scale: 1.02, transition: { opacity: { duration: 0.7 }, scale: { duration: 3.4, ease: [0.16, 1, 0.3, 1] as const } } },
  exit: { opacity: 0, transition: { duration: 0.6 } },
}

const caption = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.35 } },
}

export function IntroSplash({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setStarted(true))
    return () => cancelAnimationFrame(t)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      if (step < 3) setStep(step + 1)
      else setLeaving(true)
    }, step < 3 ? SCENE_MS : LOGO_MS)
    return () => clearTimeout(t)
  }, [step])

  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(onDone, FADE_MS)
    return () => clearTimeout(t)
  }, [leaving, onDone])

  return (
    <motion.div
      className="intro-splash fixed inset-0 z-[100] mx-auto max-w-[430px] overflow-hidden bg-foreground"
      animate={leaving ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
      transition={{ duration: FADE_MS / 1000, ease: [0.16, 1, 0.3, 1] as const }} data-oid="30e2a146f9" data-oid-component-root="true" data-oid-text-editable="false"
    >
      <div className="intro-film">
      <AnimatePresence>
        {step === 0 && (
          <motion.div key="s0" className="absolute inset-0" data-oid="1b68dea981" {...kenBurns} data-oid-component="1b68dea981" data-oid-attr-dynamic="placeholder">
            <img src={assetPath("mercury-stock/adobe-stock-1680585102-02fc28fdc9df.jpg")} alt="A pot simmering on the stove" className="h-full w-full object-cover" data-oid="64a96fd3b2" />
          </motion.div>
        )}
        {step === 1 && (
          <motion.div key="s1" className="absolute inset-0" data-oid="f5560621ac" {...kenBurns} data-oid-component="f5560621ac" data-oid-attr-dynamic="placeholder">
            <img src={assetPath("mercury-stock/adobe-stock-134796855-ad740112b37e.jpg")} alt="A mother serving food to her family" className="h-full w-full object-cover" data-oid="6e9480604b" />
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="s2" className="absolute inset-0" data-oid="c275128f8a" {...kenBurns} data-oid-component="c275128f8a" data-oid-attr-dynamic="placeholder">
            <img src={assetPath("mercury-stock/adobe-stock-512842831-64c50522fe06.jpg")} alt="Children enjoying a home-cooked meal" className="h-full w-full object-cover" data-oid="fa461f010f" />
          </motion.div>
        )}
      </AnimatePresence>

      {step === 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[38%] flex justify-center gap-6" data-oid="eac615e665">
          <span className="steam-wisp h-24 w-10 rounded-full bg-background/70" data-oid="1246870bce" />
          <span className="steam-wisp h-28 w-12 rounded-full bg-background/60 [animation-delay:0.9s]" data-oid="63521c1cf0" />
          <span className="steam-wisp h-24 w-9 rounded-full bg-background/70 [animation-delay:1.7s]" data-oid="2afc9ac857" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/50 via-transparent to-foreground/90" data-oid="65351c0e18" />
      <div className="grain pointer-events-none absolute inset-0 opacity-40" data-oid="ea3149960d" />

      <div className="absolute inset-x-5 top-14 z-10 flex gap-1.5" data-oid="50fa0f5422">
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-background/30" data-oid="3d5a23b0bf">
          <span data-on={started && step >= 0} className="block h-full w-0 rounded-full bg-background transition-[width] duration-[2500ms] ease-linear data-[on=true]:w-full" data-oid="21ad402ba5" />
        </span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-background/30" data-oid="4103322f18">
          <span data-on={step >= 1} className="block h-full w-0 rounded-full bg-background transition-[width] duration-[2500ms] ease-linear data-[on=true]:w-full" data-oid="14d5376546" />
        </span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-background/30" data-oid="5c993c4536">
          <span data-on={step >= 2} className="block h-full w-0 rounded-full bg-background transition-[width] duration-[2500ms] ease-linear data-[on=true]:w-full" data-oid="05bfb7caf3" />
        </span>
      </div>

      <div className="absolute inset-x-6 bottom-20 z-10 text-background" data-oid="611d405b2b">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="c0" data-oid="bdf00909d3" {...caption} data-oid-component="bdf00909d3" data-oid-attr-dynamic="placeholder">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-haldi" data-oid="51abc2a283">Ghar ka khana</p>
              <h1 className="mt-3 text-[40px] font-extrabold leading-[1.02] tracking-tight" data-oid="2904e8dd4b">Every meal begins with Maa's care.</h1>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="c1" data-oid="8fb8adba6c" {...caption} data-oid-component="8fb8adba6c" data-oid-attr-dynamic="placeholder">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-haldi" data-oid="69b33617c9">Made with love</p>
              <h1 className="mt-3 text-[40px] font-extrabold leading-[1.02] tracking-tight" data-oid="6b557af64a">She cooks for their health.</h1>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="c2" data-oid="4a7c2cf2d4" {...caption} data-oid-component="4a7c2cf2d4" data-oid-attr-dynamic="placeholder">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-haldi" data-oid="45d99a9a90">Shared together</p>
              <h1 className="mt-3 text-[40px] font-extrabold leading-[1.02] tracking-tight" data-oid="c70d533d7d">We help keep it light for the planet.</h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {step === 3 && (
          <motion.div
            key="logo"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,var(--haldi)_0%,var(--saffron)_45%,hsl(160_65%_14%)_100%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }} data-oid="398c3b4444"
          >
            <div className="grain pointer-events-none absolute inset-0 opacity-50" data-oid="99e13e269a" />
            <motion.div
              initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.15 }} data-oid="f8ad7f8b0d"
            >
              <img src={assetPath("icon.svg")} alt="CarbonSight logo" className="size-24 rounded-[32px] shadow-pop-lg" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} data-oid="0aa2ba92f2">
              <h2 className="mt-6 text-center text-5xl font-extrabold tracking-tight text-background" data-oid="c576bb28eb">CarbonSight</h2>
              <p className="mt-2 text-center text-base font-semibold text-background/85" data-oid="cb47105273">See. Scan. Get Healthy.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      <aside className="intro-about" aria-label="About CarbonSight">
        <div className="intro-about-brand">
          <img src={assetPath("icon.svg")} alt="" />
          <span>
            <strong>CarbonSight</strong>
            <small>See. Scan. Get Healthy.</small>
          </span>
        </div>

        <div className="intro-about-copy">
          <p className="intro-about-eyebrow">BETTER CHOICES START WITH CLARITY</p>
          <h2>A little more good in every meal.</h2>
          <p>Understand what you eat and its impact, then make healthier choices for you and the planet.</p>
        </div>

        <div className="intro-about-footer">
          <p aria-live="polite">{step < 3 ? `Story ${step + 1} of 3` : "Opening your dashboard"}</p>
          <button type="button" onClick={() => setLeaving(true)}>
            Skip intro <span aria-hidden="true">→</span>
          </button>
        </div>
      </aside>
    </motion.div>
  )
}
