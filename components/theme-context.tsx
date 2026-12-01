"use client"

import React, { createContext, useContext, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { track } from "@/lib/track"

export type Theme = "light" | "dark"

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  /** Case studies stay dark; theme toggle hidden. */
  themeLocked: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === "dark") {
    root.classList.add("dark")
  } else {
    root.classList.remove("dark")
  }
  root.dataset.theme = theme
}

function isCaseStudyPath(pathname: string | null) {
  return Boolean(pathname?.startsWith("/projects/"))
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const themeLocked = isCaseStudyPath(pathname)
  const [theme, setThemeState] = useState<Theme>("dark")
  const hydratedRef = useRef(false)

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null
    if (saved === "light" || saved === "dark") {
      setThemeState(saved)
    }
    hydratedRef.current = true
  }, [])

  useEffect(() => {
    if (themeLocked) {
      applyTheme("dark")
      return
    }
    applyTheme(theme)
  }, [theme, themeLocked])

  const setTheme = (next: Theme) => {
    if (themeLocked) return
    const from = theme
    setThemeState(next)
    localStorage.setItem("theme", next)
    applyTheme(next)
    if (hydratedRef.current && from !== next) {
      track("theme_change", { from, to: next })
    }
  }

  const toggleTheme = () => {
    if (themeLocked) return
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const effectiveTheme: Theme = themeLocked ? "dark" : theme

  return (
    <ThemeContext.Provider value={{ theme: effectiveTheme, setTheme, toggleTheme, themeLocked }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}