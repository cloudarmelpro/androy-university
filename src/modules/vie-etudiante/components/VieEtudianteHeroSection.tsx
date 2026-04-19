"use client"

import Image from "next/image"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { assets } from "@/data/university"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const TOTAL_PHOTOS =
  assets.evenements.academiques.length +
  assets.evenements.diplomes.length +
  assets.evenements.culturels.length +
  assets.evenements.vieEtudiante.length +
  assets.evenements.reunionsOfficielles.length

const META = [
  { label: "Clichés", value: `${TOTAL_PHOTOS}` },
  { label: "Chapitres", value: "05" },
  { label: "Archives", value: "2025" },
] as const

export function VieEtudianteHeroSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="campus"
      aria-labelledby="vie-etudiante-title"
      className="relative bg-[#080200] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      {/* Background photo — cultural day */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src={assets.evenements.culturels[0]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] opacity-[0.28]"
        />
        {/* Vertical overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,2,0,0.85) 0%, rgba(8,2,0,0.55) 40%, rgba(8,2,0,0.95) 100%)",
          }}
        />
        {/* Gold bloom */}
        <div
          className="absolute inset-x-0 top-0 h-[420px] opacity-[0.18] mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at 50% 0%, #C9A84C 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Eyebrow ── */}
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono mb-7"
        >
          <span className="text-[#C9A84C]/60">[</span>
          Vie étudiante
          <span className="text-white/30">·</span>
          <span lang="mg">Fiainan&apos;ny Mpianatra</span>
          <span className="text-[#C9A84C]/60">]</span>
        </motion.p>

        {/* ── Monumental title ── */}
        <motion.h1
          id="vie-etudiante-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-white font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-5xl"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5.25rem)" }}
        >
          Un campus
          <br />
          qui{" "}
          <span className="relative inline-block">
            vit
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        {/* ── Lead row with hairline ── */}
        <motion.div
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16 mt-10 lg:mt-12 max-w-5xl"
        >
          <div
            aria-hidden
            className="hidden lg:block h-px flex-1 mt-3 bg-linear-to-r from-[#C9A84C]/40 via-white/10 to-transparent"
          />
          <p className="max-w-xl text-[14px] lg:text-[15px] leading-[1.75] text-white/70 lg:text-right shrink-0">
            Cérémonies académiques, remises de diplômes, journées culturelles{" "}
            <span className="text-white" lang="mg">
              Antandroy
            </span>
            , rencontres officielles et vie quotidienne —{" "}
            <span className="text-white">archives visuelles</span> de la
            première promotion.
          </p>
        </motion.div>

        {/* ── Meta strip ── */}
        <motion.dl
          initial={initial}
          animate="visible"
          custom={3}
          variants={revealVariants}
          className="mt-14 lg:mt-20 grid grid-cols-3 gap-4 lg:gap-8 pt-8 border-t border-white/10 max-w-3xl"
        >
          {META.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1.5 ${
                i > 0 ? "pl-4 lg:pl-8 border-l border-white/10" : ""
              }`}
            >
              <dt className="text-[10px] font-semibold tracking-[0.28em] uppercase text-white/45 font-mono">
                {item.label}
              </dt>
              <dd className="text-white text-2xl lg:text-3xl font-bold tracking-tight tabular-nums">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
