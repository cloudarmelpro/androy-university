"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { university, domaines } from "@/data/university"

const TOTAL_MENTIONS = domaines.reduce((acc, d) => acc + d.mentions.length, 0)

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

const statVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: easeOut },
  }),
}

type Stat = {
  value: string
  label: string
  caption: string
}

const stats: Stat[] = [
  {
    value: `${university.etudiants.toLocaleString("fr-FR")}+`,
    label: "Étudiants",
    caption: "Année académique 2025–2026",
  },
  {
    value: `${domaines.length}`,
    label: "Domaines",
    caption: "Sciences, lettres, santé, ingénierie",
  },
  {
    value: `${TOTAL_MENTIONS}`,
    label: "Mentions",
    caption: "Réparties sur tous les domaines",
  },
  {
    value: `${university.fondation}`,
    label: "Fondation",
    caption: "Première université du Grand Sud",
  },
]

export function ChiffresSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="chiffres"
      aria-labelledby="chiffres-title"
      className="relative bg-[#080200] py-20 lg:py-32 overflow-hidden"
    >
      {/* Atmospheric gold radial from top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #C9A84C 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Header row ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16 mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono mb-7"
            >
              <span className="text-[#C9A84C]/60">[</span>
              En chiffres
              <span className="text-white/30">·</span>
              <span lang="mg">Isa</span>
              <span className="text-[#C9A84C]/60">]</span>
            </motion.p>

            <motion.h2
              id="chiffres-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-white font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              L&apos;Université
              <br />
              en{" "}
              <span className="relative inline-block">
                chiffres
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-[6px] bg-[#C9A84C]/25 -z-10"
                />
              </span>
              <span className="text-[#C9A84C]">.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={revealVariants}
            className="text-white/60 text-[14px] lg:text-[15px] leading-[1.7] max-w-sm lg:pb-3 lg:text-right"
          >
            Une institution jeune mais déjà d&apos;envergure : promotion
            inaugurale, partenariats académiques, et une offre{" "}
            <span className="text-white">pluridisciplinaire</span> ancrée dans
            la région <span className="text-white">Androy</span>.
          </motion.p>
        </div>

        {/* ── Editorial stats grid — 2×2 with gold hairlines ── */}
        <motion.dl
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, i) => {
            const num = String(i + 1).padStart(2, "0")
            return (
              <motion.div
                key={stat.label}
                custom={i}
                variants={statVariants}
                className={`
                  relative px-6 py-8 lg:px-8 lg:py-10
                  border-t border-white/10
                  ${i !== 0 ? "sm:border-l sm:border-white/10" : ""}
                  ${i === 2 ? "lg:border-l lg:border-white/10" : ""}
                  ${i === 2 || i === 3 ? "sm:border-t-0 lg:border-t lg:border-white/10" : ""}
                `}
              >
                {/* Top: index + gold dot */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                  <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-white/40 font-mono tabular-nums">
                    {num} / 04
                  </span>
                </div>

                {/* Monumental number */}
                <dd
                  className="text-white font-bold tracking-[-0.03em] leading-[0.95] tabular-nums mb-4"
                  style={{ fontSize: "clamp(3rem, 6vw, 5.25rem)" }}
                >
                  {stat.value}
                </dd>

                {/* Label */}
                <dt className="text-[#C9A84C] font-semibold text-[13px] tracking-tight mb-1.5">
                  {stat.label}
                </dt>

                {/* Caption */}
                <p className="text-white/50 text-[12px] leading-[1.55] max-w-[18ch]">
                  {stat.caption}
                </p>
              </motion.div>
            )
          })}
        </motion.dl>

        {/* Bottom hairline to close the grid */}
        <div aria-hidden className="h-px w-full bg-white/10" />

        {/* ── Footnote row ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/40 font-mono">
            Source · Ministère ESR · Année {university.fondation}
          </p>
          <p
            lang="mg"
            className="font-serif italic text-white/45 text-[13px]"
          >
            « {university.devise.malgache} »
          </p>
        </motion.div>
      </div>
    </section>
  )
}
