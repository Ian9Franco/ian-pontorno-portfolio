"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Globe, Moon, Sun } from "lucide-react"
import { LanguageToggle } from "./language-toggle"
import { ThemeToggle } from "./theme-toggle"
import { useLanguage } from "./language-context"
import { useTheme } from "./theme-context"
import styles from "./site-controls.module.css"

const springLang = { type: "spring" as const, stiffness: 480, damping: 28, mass: 0.78 }
const springOrb = { type: "spring" as const, stiffness: 520, damping: 32, mass: 0.7 }
const springDrip = { type: "spring" as const, stiffness: 240, damping: 14, mass: 1.05 }

const GOO_MS = 580

export function SiteControls() {
  const { language } = useLanguage()
  const { theme, themeLocked } = useTheme()
  const hubRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [liquidGoo, setLiquidGoo] = useState(false)
  const open = hovered || pinned

  const closePinned = useCallback(() => setPinned(false), [])

  useEffect(() => {
    if (!open) {
      setLiquidGoo(false)
      return
    }
    setLiquidGoo(true)
    const timer = window.setTimeout(() => setLiquidGoo(false), GOO_MS)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!pinned) return
    const onPointerDown = (event: PointerEvent) => {
      const hub = hubRef.current
      if (hub && !hub.contains(event.target as Node)) {
        closePinned()
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePinned()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [pinned, closePinned])

  const orbLabel = themeLocked
    ? language === "es"
      ? open
        ? "Cerrar idioma"
        : "Abrir idioma"
      : open
        ? "Close language"
        : "Open language"
    : language === "es"
      ? open
        ? "Cerrar controles del sitio"
        : "Abrir idioma y tema"
      : open
        ? "Close site controls"
        : "Open language and theme"

  return (
    <>
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="control-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
          <filter id="orb-lens" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" result="noise">
              <animate attributeName="baseFrequency" dur="5.5s" values="0.045;0.075;0.045" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="orb-lens-icon" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
            <feTurbulence type="turbulence" baseFrequency="0.08" numOctaves="2" seed="9" result="noise">
              <animate attributeName="baseFrequency" dur="4s" values="0.07;0.11;0.07" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div
        ref={hubRef}
        className={styles.hub}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={`${styles.gooLayer} ${open && liquidGoo ? styles.gooLayerGoo : ""}`}>
          <div className={`${styles.anchor} ${open && !themeLocked ? styles.anchorOpen : ""}`}>
            <AnimatePresence mode="wait">
              {!open ? (
                <motion.button
                  key="orb"
                  type="button"
                  className={styles.orb}
                  aria-label={orbLabel}
                  aria-expanded={open}
                  onClick={() => setPinned((value) => !value)}
                  initial={{ opacity: 0, scale: 0.65 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.48, filter: "blur(6px)", transition: { duration: 0.2 } }}
                  transition={springOrb}
                >
                  <span className={styles.orbSheen} aria-hidden="true" />
                  <span className={styles.orbVeil} aria-hidden="true" />
                  <span className={styles.orbLens} aria-hidden="true">
                    <span className={styles.orbLangWrap}>
                      <Globe size={11} strokeWidth={2.25} className={styles.orbLangIcon} aria-hidden="true" />
                    </span>
                    <span className={styles.orbThemeWrap}>
                      <span className={styles.orbTheme}>
                        {theme === "dark" ? <Moon size={10} strokeWidth={2.25} /> : <Sun size={10} strokeWidth={2.25} />}
                      </span>
                    </span>
                  </span>
                  <span className={styles.srOnly}>
                    {orbLabel}. {language === "es" ? "Idioma" : "Language"}: {language.toUpperCase()}.{" "}
                    {theme === "dark"
                      ? language === "es"
                        ? "Tema oscuro"
                        : "Dark theme"
                      : language === "es"
                        ? "Tema claro"
                        : "Light theme"}
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  key="lang"
                  className={styles.langWrap}
                  initial={{ opacity: 0, scale: 0.38, borderRadius: "50%", filter: "blur(5px)" }}
                  animate={{ opacity: 1, scale: 1, borderRadius: "999px", filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.45, transition: { duration: 0.14 } }}
                  transition={springLang}
                >
                  <LanguageToggle className={styles.toggle} />
                </motion.div>
              )}
            </AnimatePresence>

            {!themeLocked && (
              <>
                <AnimatePresence>
                  {open && liquidGoo && (
                    <motion.div
                      key="bridge"
                      className={styles.liquidBridge}
                      initial={{ scaleY: 0.05, opacity: 0.95 }}
                      animate={{ scaleY: 1.15, opacity: 0 }}
                      exit={{ opacity: 0, scaleY: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.32, 1], delay: 0.08 }}
                      style={{ originY: 0 }}
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {open && (
                    <motion.div
                      key="theme"
                      className={styles.themeDrip}
                      initial={{
                        opacity: 0,
                        y: -22,
                        scaleY: 0.12,
                        scaleX: 0.86,
                        filter: "blur(5px)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scaleY: 1,
                        scaleX: 1,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        scaleY: 0.08,
                        transition: { duration: 0.18 },
                      }}
                      transition={{ ...springDrip, delay: 0.2 }}
                      style={{ originY: 0 }}
                    >
                      <ThemeToggle className={styles.toggle} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}