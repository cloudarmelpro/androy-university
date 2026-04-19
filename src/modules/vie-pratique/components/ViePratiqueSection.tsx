"use client"

import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import {
  Home,
  Utensils,
  Bus,
  BookOpen,
  HeartPulse,
  Wifi,
  Trophy,
  Mail,
  type LucideIcon,
} from "lucide-react"
import { viePratique, type Service } from "@/data/vie-pratique"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: easeOut },
  }),
}

const ICON_MAP: Record<Service["icone"], LucideIcon> = {
  home: Home,
  utensils: Utensils,
  bus: Bus,
  book: BookOpen,
  heart: HeartPulse,
  wifi: Wifi,
  sports: Trophy,
}

export function ViePratiqueSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="vie-pratique"
      aria-labelledby="vie-pratique-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 w-[560px] h-[560px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
        >
          <span className="text-[#C9A84C]">[</span>
          Vie pratique
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Fiainana andavan&apos;andro</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        <motion.h1
          id="vie-pratique-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
        >
          Étudier,{" "}
          <span className="relative inline-block">
            vivre
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
          , réussir
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="max-w-xl text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75] mb-14 lg:mb-20"
        >
          Logement, restauration, transport, santé, numérique, sport et culture :
          tous les services qui facilitent la vie étudiante sur le campus
          d&apos;Ambovombe.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6">
          {viePratique.map((service, i) => {
            const Icon = ICON_MAP[service.icone]
            const num = String(i + 1).padStart(2, "0")
            const total = String(viePratique.length).padStart(2, "0")
            return (
              <motion.article
                key={service.id}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={i}
                variants={cardVariants}
                className="relative border border-[#0D0500]/10 bg-white/60 rounded-[16px] p-6 lg:p-8 hover:bg-white/85 transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-5">
                  <span
                    aria-hidden
                    className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-[#C9A84C]/10 text-[#C9A84C]"
                  >
                    <Icon size={18} />
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                    {num} / {total}
                  </span>
                </div>

                <h3
                  className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.15] mb-2"
                  style={{ fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}
                >
                  {service.titre}
                </h3>

                {service.titreMalgache && (
                  <p
                    lang="mg"
                    className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C9A84C]/85 font-mono mb-4"
                  >
                    {service.titreMalgache}
                  </p>
                )}

                <p className="text-[#0D0500]/70 text-[14px] leading-[1.65] mb-5">
                  {service.lead}
                </p>

                <ul className="space-y-2 mb-5 pt-4 border-t border-[#0D0500]/10">
                  {service.details.map((d) => (
                    <li
                      key={d}
                      className="text-[#0D0500]/65 text-[13px] leading-[1.55] flex gap-2.5"
                    >
                      <span className="shrink-0 mt-2 inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                      {d}
                    </li>
                  ))}
                </ul>

                {service.contact && (
                  <Link
                    href={`mailto:${service.contact}`}
                    className="group inline-flex items-center gap-2 text-[#0D0500]/75 hover:text-[#0D0500] transition-colors duration-200 text-[12px] font-mono tracking-wide"
                  >
                    <Mail size={13} className="text-[#C9A84C]" aria-hidden />
                    <span className="border-b border-[#0D0500]/20 group-hover:border-[#C9A84C]">
                      {service.contact}
                    </span>
                  </Link>
                )}
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-16 lg:mt-20 flex items-center justify-between gap-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
            {viePratique.length} services · Campus d&apos;Ambovombe
          </p>
          <span
            aria-hidden
            className="hidden lg:block h-px flex-1 ml-8 bg-linear-to-r from-[#C9A84C]/30 via-[#0D0500]/10 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
