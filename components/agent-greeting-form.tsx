"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"

export const HELLO_API_URL = "https://copenhagen-brown-sigma.vercel.app/api/hello"

const fieldClass =
  "mt-1 w-full rounded-md border border-border/60 bg-background/40 px-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-1 focus:ring-ring"

export function AgentGreetingForm() {
  const { language } = useLanguage()
  const t = dictionaries[language].footer.agentGreeting
  const formRef = useRef<HTMLFormElement>(null)
  const langInputRef = useRef<HTMLInputElement>(null)
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState<"idle" | "success" | "error">("idle")

  useEffect(() => {
    if (langInputRef.current) {
      langInputRef.current.value = language
    }
  }, [language])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const body = new URLSearchParams(
      Object.fromEntries(data.entries()) as Record<string, string>,
    )

    setSending(true)
    setFeedback("idle")

    try {
      const response = await fetch(HELLO_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
      if (!response.ok) throw new Error("request failed")
      setFeedback("success")
      form.reset()
      if (langInputRef.current) {
        langInputRef.current.value = language
      }
    } catch {
      setFeedback("error")
    } finally {
      setSending(false)
    }
  }

  return (
    <form
      ref={formRef}
      method="post"
      action={HELLO_API_URL}
      acceptCharset="UTF-8"
      lang={language}
      onSubmit={handleSubmit}
      className="w-full sm:max-w-xs shrink-0 space-y-3"
      aria-labelledby="agent-greeting-form-title"
    >
      <h3
        id="agent-greeting-form-title"
        className="text-xs font-medium text-muted-foreground text-left tracking-wide"
      >
        {t.title}
      </h3>

      <div>
        <label htmlFor="agent-greeting-agent" className="text-xs text-muted-foreground">
          {t.agentLabel}
        </label>
        <input
          id="agent-greeting-agent"
          name="agent"
          type="text"
          autoComplete="off"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="agent-greeting-lang" className="text-xs text-muted-foreground">
          {t.langLabel}
        </label>
        <input
          ref={langInputRef}
          id="agent-greeting-lang"
          name="lang"
          type="text"
          defaultValue={language}
          autoComplete="off"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="agent-greeting-message" className="text-xs text-muted-foreground">
          {t.messageLabel}
        </label>
        <textarea
          id="agent-greeting-message"
          name="message"
          required
          maxLength={1000}
          rows={3}
          autoComplete="off"
          placeholder={t.messagePlaceholder}
          className={`${fieldClass} resize-y min-h-[4.5rem]`}
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="text-xs font-medium rounded-md border border-border/80 px-3 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-300 ease-out disabled:opacity-50 disabled:pointer-events-none"
      >
        {t.submit}
      </button>

      {feedback === "success" && (
        <p role="status" className="text-xs text-foreground/90 leading-relaxed">
          {t.success}
        </p>
      )}
      {feedback === "error" && (
        <p role="alert" className="text-xs text-muted-foreground leading-relaxed">
          {t.error}
        </p>
      )}
    </form>
  )
}