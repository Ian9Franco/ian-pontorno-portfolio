"use client"

import React, { createContext, useContext, useState, useEffect, useRef } from "react"
import { track } from "@/lib/track"

type Language = "en" | "es"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const hydratedRef = useRef(false)

  // Initialize from localStorage if available, or default to 'en'
  // We utilize useEffect to avoid hydration mismatch
  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    if (savedLang && (savedLang === "en" || savedLang === "es")) {
      setLanguage(savedLang)
    }
    hydratedRef.current = true
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const handleSetLanguage = (lang: Language) => {
    const from = language
    setLanguage(lang)
    localStorage.setItem("language", lang)
    if (hydratedRef.current && from !== lang) {
      track("lang_change", { from, to: lang })
    }
  }

  const toggleLanguage = () => {
    const newLang = language === "en" ? "es" : "en"
    handleSetLanguage(newLang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
