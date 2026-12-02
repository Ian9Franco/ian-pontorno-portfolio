"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"

export function HeroSection() {
  const [isHovered, setIsHovered] = useState(false)
  const { language } = useLanguage()
  const t = dictionaries[language].hero

  return (
    <section
      id="hero"
      className="py-14 px-6"
      onMouseEnter={() => { setIsHovered(true) }}
      onMouseLeave={() => { setIsHovered(false) }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header row */}
          <div className="flex items-start gap-6 mb-6">
            {/* Image container */}
            <div className="flex-shrink-0 relative w-40 h-40 cursor-pointer">
              <motion.div
                className="relative w-full h-full rounded-full overflow-hidden bg-transparent"
                style={{
                  boxShadow: `
                    0 0 0 1px rgba(255, 255, 255, 0.1),
                    0 0 20px rgba(0, 0, 0, 0.3),
                    inset 0 0 20px rgba(0, 0, 0, 0.2)
                  `,
                }}
                animate={isHovered ? { scale: 1.06 } : { scale: [1, 1.035, 1] }}
                transition={
                  isHovered
                    ? { duration: 0.28, ease: "easeOut" }
                    : {
                      duration: 2.6,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "easeInOut",
                    }
                }
              >
                {/* Default image */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ opacity: isHovered ? 0 : 1 }}
                  transition={{ duration: 0.28 }}
                >
                  <Image
                    src="/images/profile/defaultRect.webp"
                    alt={t.greeting}
                    fill
                    sizes="160px"
                    className="object-cover rounded-full"
                    priority
                  />
                </motion.div>

                {/* Hover image */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.28 }}
                >
                  <Image
                    src="/images/profile/hoverRect.webp"
                    alt={t.greeting}
                    fill
                    sizes="160px"
                    className="object-cover rounded-full"
                    priority
                  />
                </motion.div>

                {/* Radial overlay */}
                <div
                  className="absolute inset-0 rounded-full z-10 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at center, transparent 45%, rgba(0,0,0,0.1) 65%, rgba(0,0,0,0.4) 85%, rgba(0,0,0,0.8) 95%, rgba(0,0,0,1) 100%)",
                  }}
                />
              </motion.div>

              {/* Greeting bubble */}
              <motion.div
                className="absolute -top-4 -right-6 z-20 w-[192px] h-[192px] pointer-events-none"
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0.8,
                  y: isHovered ? 0 : 10,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Image
                  src="/images/profile/hi!.webp"
                  alt="Hi greeting bubble"
                  fill
                  sizes="192px"
                  className="object-contain"
                />
              </motion.div>
            </div>

            {/* Text info */}
            <div className="flex-1 pt-12 pl-4">
              <h1 className="text-xl font-bold text-foreground mb-1 text-shadow-md">
                {t.greeting}
              </h1>

              <p className="text-muted-foreground text-sm font-medium text-shadow-sm">
                {t.role}
              </p>

              <div className="mt-0.5 text-xs text-muted-foreground">
                <span className="mr-1">{t.companyPrefix}</span>
                <a
                  href="https://www.linkedin.com/company/fanger-design/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-electric transition-colors duration-300 ease-in-out"
                >@fanger
                </a>
              </div>

            </div>

          </div>

          {/* Description */}
          <motion.div
            className="space-y-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.biography.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground text-base leading-relaxed text-shadow-sm max-w-3xl">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Primary actions */}
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="#activities"
              className="btn-achievements text-sm font-medium px-4 py-2 rounded-lg border transition-all duration-300 hover:bg-electric hover:text-white hover:border-electric dark:border-0 dark:bg-white dark:text-black dark:shadow-none dark:hover:border-transparent dark:hover:bg-neutral-200 dark:hover:text-black"
            >
              {language === "es" ? "Ver logros" : "View achievements"}
            </a>
            <a
              href="https://www.linkedin.com/in/ian-franco-collada-pontorno/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.links.linkedin} (profile)`}
              className="text-sm font-medium px-4 py-2 rounded-lg border border-border text-foreground hover:border-electric hover:text-electric dark:border-white/10 dark:hover:border-white/25 transition-colors"
            >
              {t.links.linkedin}
            </a>
            <a
              href="https://github.com/Ian9Franco"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.links.github} (profile)`}
              className="text-sm font-medium px-4 py-2 rounded-lg border border-border text-foreground hover:border-electric hover:text-electric dark:border-white/10 dark:hover:border-white/25 transition-colors"
            >
              {t.links.github}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
