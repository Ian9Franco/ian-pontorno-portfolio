"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"
import { Tag } from "./tag"
import { fira } from "../lib/utils"

export function WorkExperience() {
  const { language } = useLanguage()
  const t = dictionaries[language]
  const experiences = t.experiences

  return (
    <section id="work-experience" className="py-10 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Title aligned left */}
        <motion.h2
          id="work-experience-heading"
          className="text-sm font-medium mb-12 text-foreground text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {t.workExperience.title}
        </motion.h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center relative overflow-hidden bg-secondary/80 dark:bg-white/5">
                  <Image
                    src={exp.logo || "/placeholder.svg"}
                    alt={`${exp.company} logo`}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-1 sm:gap-2">
                  <h3 className="font-medium text-foreground text-sm text-shadow-sm">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-2 sm:ml-4 sm:justify-end">
                    <time
                      className={`${fira.className} text-xs text-muted-foreground`}
                      dateTime={exp.period.match(/\d{4}/)?.[0]}
                    >
                      {exp.period}
                    </time>
                    {exp.schedule ? (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border border-border text-muted-foreground bg-secondary/60 dark:border-gray-600/60 dark:bg-white/5">
                        {exp.schedule}
                      </span>
                    ) : null}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{exp.company}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-shadow-sm">{exp.description}</p>

                {/* Skills tags */}
                {exp.skills && (
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <Tag key={skill}>{skill}</Tag>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
