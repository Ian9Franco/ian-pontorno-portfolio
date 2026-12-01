"use client"

import { useState } from "react"
import { fira } from "../lib/utils"
import { useTheme } from "./theme-context"

const hoverColorsDark = [
  "dark:hover:bg-blue-500/20 dark:hover:text-blue-300 dark:hover:border-blue-500/50",
  "dark:hover:bg-indigo-500/20 dark:hover:text-indigo-300 dark:hover:border-indigo-500/50",
  "dark:hover:bg-yellow-500/20 dark:hover:text-yellow-300 dark:hover:border-yellow-500/50",
  "dark:hover:bg-cyan-500/20 dark:hover:text-cyan-300 dark:hover:border-cyan-500/50",
  "dark:hover:bg-emerald-500/20 dark:hover:text-emerald-300 dark:hover:border-emerald-500/50",
  "dark:hover:bg-rose-500/20 dark:hover:text-rose-300 dark:hover:border-rose-500/50",
  "dark:hover:bg-orange-500/20 dark:hover:text-orange-300 dark:hover:border-orange-500/50",
  "dark:hover:bg-purple-500/20 dark:hover:text-purple-300 dark:hover:border-purple-500/50",
  "dark:hover:bg-teal-500/20 dark:hover:text-teal-300 dark:hover:border-teal-500/50",
  "dark:hover:bg-lime-500/20 dark:hover:text-lime-300 dark:hover:border-lime-500/50",
]

interface TagProps {
  children: React.ReactNode
  className?: string
}

export function Tag({ children, className = "" }: TagProps) {
  const { theme } = useTheme()
  const [hoverColor, setHoverColor] = useState("")

  const handleMouseEnter = () => {
    if (theme === "dark") {
      const randomColor = hoverColorsDark[Math.floor(Math.random() * hoverColorsDark.length)]
      setHoverColor(randomColor)
    }
  }

  const handleMouseLeave = () => {
    setHoverColor("")
  }

  return (
    <span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`${fira.className} text-[10px] text-muted-foreground px-2 py-0.5 rounded border border-border transition-all duration-300 cursor-default shadow-sm bg-white dark:bg-white/5 dark:border-white/10 hover:bg-electric hover:text-white hover:border-electric/70 hover:shadow-[0_4px_14px_rgb(29_78_255_/_22%)] ${hoverColor} ${className}`}
    >
      {children}
    </span>
  )
}