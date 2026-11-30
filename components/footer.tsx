"use client"

import { motion } from "framer-motion"
import { useLanguage } from "./language-context"
import { dictionaries, contactLinks } from "@/data/dictionaries"
import { AgentGreetingForm } from "./agent-greeting-form"
import { openConsentPreferences } from "@/lib/analytics-consent"

const socialLinks = [
  {
    name: "Email",
    href: `mailto:${contactLinks.email}?subject=Contact%20Regarding%20Opportunities&body=Hi%20Ian`,
    color: "#EA4335",
    hoverColorClass: "hover:text-[#EA4335]",
    icon: (
      <svg
        className="w-7 h-7 sm:w-8 sm:h-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: contactLinks.github,
    color: "#FFFFFF",
    hoverColorClass: "hover:text-white",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: contactLinks.linkedin,
    color: "#0A66C2",
    hoverColorClass: "hover:text-[#0A66C2]",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v7.6h2.8v-7.6h-2.8M7.86 6.54a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: contactLinks.instagram,
    color: "#E4405F",
    hoverColorClass: "hover:text-[#E4405F]",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
]

export function Footer() {
  const { language } = useLanguage()
  const t = dictionaries[language]

  return (
    <footer id="footer" className="py-10 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <motion.h2
          className="text-sm font-medium mb-6 text-white text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {t.footer.title}
        </motion.h2>

        {/* Links */}
        <motion.div
          className="flex flex-wrap gap-8 text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.name === "Email" ? undefined : "_blank"}
              rel={link.name === "Email" ? undefined : "noopener noreferrer"}
              className={`group relative inline-flex items-center justify-center py-1 text-muted-foreground ${link.hoverColorClass} transition-colors duration-300 ease-out`}
            >
              {/* Background Platform Icon Logo */}
              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 scale-50 blur-[2px] transition-all duration-300 ease-out group-hover:opacity-30 group-hover:scale-130 group-hover:blur-0"
                style={{ color: link.color }}
                aria-hidden="true"
              >
                {link.icon}
              </span>

              {/* Foreground Text */}
              <span className="relative z-10 font-medium tracking-tight">
                {link.name}
              </span>
            </a>
          ))}
        </motion.div>

        {/* Credits */}
        <motion.p
          id="footer-analytics-privacy"
          lang={language}
          className="text-xs text-muted-foreground text-left mt-6 max-w-prose leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
        >
          {t.footer.analyticsPrivacy}{" "}
          <button
            type="button"
            onClick={() => openConsentPreferences()}
            className="underline decoration-muted-foreground/50 underline-offset-2 hover:text-foreground transition-colors"
          >
            {t.footer.privacyPreferences}
          </button>
        </motion.p>

        <motion.section
          id="guestbook"
          lang={language}
          aria-labelledby="guestbook-heading"
          className="mt-8 pt-6 border-t border-border/40 scroll-mt-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.17 }}
          viewport={{ once: true }}
        >
          <h2
            id="guestbook-heading"
            className="text-xs font-medium mb-3 text-muted-foreground text-left tracking-wide"
          >
            {t.footer.guestbook.title}
          </h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="flex-1 min-w-0 max-w-prose">
              <p className="text-xs text-muted-foreground text-left leading-relaxed">
                {t.footer.guestbook.body}
              </p>
              <p className="text-xs text-muted-foreground/80 text-left mt-3 leading-relaxed">
                {t.footer.guestbook.linkOr}{" "}
                <a
                  href={t.footer.guestbook.exampleHref}
                  className="underline decoration-muted-foreground/40 underline-offset-2 break-all hover:text-foreground transition-colors duration-300 ease-out"
                >
                  {t.footer.guestbook.exampleHref}
                </a>
              </p>
            </div>
            <AgentGreetingForm />
          </div>
        </motion.section>

        <motion.p
          className="text-xs text-muted-foreground text-left mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          © <time dateTime={new Date().getFullYear().toString()}>{new Date().getFullYear()}</time> · {t.footer.madeBy}{" "}
          <span className="hover:text-foreground transition-colors duration-300 ease-in-out">
            Ian Franco Collada Pontorno
          </span>
          . {t.footer.rights}
        </motion.p>

        <details className="mt-6 max-w-xl text-left [&:not([open])>p]:hidden">
          <summary className="w-fit cursor-pointer list-none text-[11px] text-neutral-600 hover:text-neutral-400 [&::-webkit-details-marker]:hidden">
            {t.footer.noteLabel}
          </summary>
          <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">{t.footer.note}</p>
        </details>
      </div>
    </footer>
  )
}
