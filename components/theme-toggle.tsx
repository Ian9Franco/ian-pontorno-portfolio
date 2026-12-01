"use client"

import { Moon, Sun } from "lucide-react"
import { useLanguage } from "./language-context"
import { useTheme } from "./theme-context"
import styles from "./site-controls.module.css"

type ThemeToggleProps = {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const { language } = useLanguage()
  const isDark = theme === "dark"
  const toggleClass = className ?? styles.toggle

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? (language === "es" ? "Activar tema claro" : "Switch to light theme") : language === "es" ? "Activar tema oscuro" : "Switch to dark theme"}
      className={toggleClass}
    >
      <Moon size={13} className={isDark ? styles.iconActive : styles.iconMuted} aria-hidden="true" />
      <span className={styles.divider} aria-hidden="true" />
      <Sun size={13} className={!isDark ? styles.iconActive : styles.iconMuted} aria-hidden="true" />
    </button>
  )
}