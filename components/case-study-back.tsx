"use client"

import Link from "next/link"
import { useLanguage } from "./language-context"

export function CaseStudyBack() {
  const { language } = useLanguage()

  return (
    <Link
      href="/"
      className="fixed top-6 left-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-neutral-950/92 px-3 py-2 text-[11px] font-medium tracking-wide text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md hover:border-white/45 sm:left-6"
    >
      <span aria-hidden="true">←</span>
      {language === "es" ? "Portafolio" : "Portfolio"}
    </Link>
  )
}
