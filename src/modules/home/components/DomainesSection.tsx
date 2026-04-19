"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { domaines } from "@/data/university"
import { ROUTES } from "@/lib/constants/routes"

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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: easeOut },
  }),
}

function shortName(nom: string) {
  return nom.replace(/^Domaine des? /, "")
}

export function DomainesSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="domaines"
      aria-labelledby="domaines-title"
      className="relative bg-[#FAF7EF] py-20 lg:py-32 overflow-hidden"
    >
      {/* Gold radial bloom on right edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 w-[520px] h-[520px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Header: eyebrow + title + lead ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16 mb-14 lg:mb-20">
          <div className="max-w-2xl">
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
            >
              <span className="text-[#C9A84C]">[</span>
              Formations
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Fampianarana</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            <motion.h2
              id="domaines-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              {domaines.length} domaines,
              <br />
              <span className="relative inline-block">
                {TOTAL_MENTIONS} mentions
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
            className="text-[#0D0500]/65 text-[15px] leading-[1.7] max-w-sm lg:pb-2"
          >
            Une offre académique couvrant{" "}
            <span className="text-[#0D0500]">Arts & Sciences humaines</span>,{" "}
            <span className="text-[#0D0500]">Sciences de la Société</span>,{" "}
            <span className="text-[#0D0500]">Sciences & Technologies</span>,{" "}
            <span className="text-[#0D0500]">Santé</span>,{" "}
            <span className="text-[#0D0500]">Ingénierie</span> et{" "}
            <span className="text-[#0D0500]">Éducation</span>.
          </motion.p>
        </div>

        {/* ── Editorial grid — 6 domains in 3×2 ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3"
        >
          {domaines.map((domaine, i) => {
            const num = String(i + 1).padStart(2, "0")
            const total = String(domaines.length).padStart(2, "0")
            return (
              <motion.div key={domaine.id} custom={i} variants={cardVariants}>
                <Link
                  href={`${ROUTES.FORMATION}#${domaine.id}`}
                  aria-label={`${domaine.nom} — ${domaine.mentions.length} mentions`}
                  className="group relative flex h-full flex-col justify-between hover:bg-white/60 p-7 lg:p-9 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7EF]"
                >
                  {/* Gold corner brackets — per-card editorial device */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t border-l border-[#C9A84C]/50 group-hover:border-[#C9A84C] transition-colors duration-300"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t border-r border-[#C9A84C]/50 group-hover:border-[#C9A84C] transition-colors duration-300"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#C9A84C]/50 group-hover:border-[#C9A84C] transition-colors duration-300"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#C9A84C]/50 group-hover:border-[#C9A84C] transition-colors duration-300"
                  />

                  {/* Top: number + logo */}
                  <div className="flex items-start justify-between mb-10">
                    <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                      {num} <span className="text-[#0D0500]/20">/ {total}</span>
                    </span>
                    <div className="relative h-14 w-14 shrink-0">
                      <Image
                        src={domaine.logo}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06] group-hover:-rotate-2"
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <h3 className="text-[#0D0500] font-bold text-[17px] lg:text-[18px] leading-tight tracking-tight mb-6">
                    {shortName(domaine.nom)}
                  </h3>

                  {/* Bottom: mentions + arrow */}
                  <div className="flex items-end justify-between pt-5 border-t border-[#0D0500]/8">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[9px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/40">
                        Mentions
                      </span>
                      <span className="text-[#0D0500] font-bold text-xl tabular-nums leading-none">
                        {domaine.mentions.length}
                      </span>
                    </div>
                    <span
                      aria-hidden
                      className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-[#0D0500]/12 text-[#0D0500]/50 group-hover:bg-[#C9A84C] group-hover:border-[#C9A84C] group-hover:text-[#0D0500] transition-colors duration-200"
                    >
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                      />
                    </span>
                  </div>

                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* ── CTA row ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-14 lg:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
            Année académique {new Date().getFullYear()}–{new Date().getFullYear() + 1}
          </p>

          <Link
            href={ROUTES.FORMATION}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-6 pr-1.5 py-1.5 shadow-[0_12px_30px_-12px_rgba(13,5,0,0.45)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7EF]"
          >
            <span className="text-[13px] font-semibold tracking-tight">
              Toutes les formations
            </span>
            <span
              aria-hidden
              className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#C9A84C] group-hover:bg-[#D9B85C] transition-colors duration-200"
            >
              <ArrowUpRight
                size={15}
                className="text-[#0D0500] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
              />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
