"use client"

import { useLanguage } from "./language-context"
import { Globe } from "lucide-react"
import styles from "./site-controls.module.css"

type LanguageToggleProps = {
  className?: string
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage()
  const toggleClass = className ?? styles.toggle

  return (
    <nav aria-label={language === "es" ? "Idioma del sitio" : "Site language"}>
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={language === "es" ? "Switch to English" : "Cambiar a español"}
        className={toggleClass}
      >
        <Globe size={14} aria-hidden="true" />
        <span className={language === "es" ? styles.active : undefined}>ES</span>
        <span className={styles.divider} aria-hidden="true" />
        <span className={language === "en" ? styles.active : undefined}>EN</span>
      </button>
    </nav>
  )
}
