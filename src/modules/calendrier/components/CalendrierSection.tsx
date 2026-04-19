"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { anneeAcademique, evenements, type TypeEvenement } from "@/data/calendrier"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.03, ease: easeOut },
  }),
}

function fr(date: string, short = false) {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: short ? "short" : "long",
    year: "numeric",
  })
}

const LABEL_TYPE: Record<TypeEvenement, string> = {
  rentree: "Rentrée",
  cours: "Cours",
  examen: "Examens",
  vacances: "Vacances",
  ceremonie: "Cérémonie",
  administratif: "Administratif",
}

const TYPE_COLOR: Record<TypeEvenement, string> = {
  rentree: "bg-[#C9A84C]/15 text-[#0D0500] border-[#C9A84C]/50",
  cours: "bg-[#0D0500]/5 text-[#0D0500]/75 border-[#0D0500]/15",
  examen: "bg-[#0D0500]/90 text-white border-[#0D0500]",
  vacances: "bg-white text-[#0D0500]/65 border-[#0D0500]/15",
  ceremonie: "bg-[#C9A84C]/10 text-[#0D0500]/80 border-[#C9A84C]/35",
  administratif: "bg-[#0D0500]/5 text-[#0D0500]/70 border-[#0D0500]/15",
}

export function CalendrierSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  // Group by month label
  const grouped = new Map<string, typeof evenements>()
  for (const ev of evenements) {
    const d = new Date(ev.dateDebut)
    const label = d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })
    if (!grouped.has(label)) grouped.set(label, [])
    grouped.get(label)!.push(ev)
  }

  return (
    <section
      id="calendrier"
      aria-labelledby="calendrier-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 w-[520px] h-[520px] opacity-[0.05] rounded-full"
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
          Calendrier
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Fotoana</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        <motion.h1
          id="calendrier-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-8 lg:mb-10 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
        >
          L&apos;année{" "}
          <span className="relative inline-block">
            académique
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
          <br />
          <span className="tabular-nums">{anneeAcademique}</span>
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="max-w-xl text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75] mb-14 lg:mb-20"
        >
          Rentrée, périodes de cours, examens, cérémonies : le rythme officiel
          de l&apos;Université Anjombakilala.
        </motion.p>

        <div className="space-y-14 lg:space-y-20">
          {[...grouped.entries()].map(([month, items], gi) => (
            <motion.div
              key={month}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <motion.div
                custom={gi}
                variants={revealVariants}
                className="pb-5 mb-6 border-b border-[#0D0500]/12 flex items-end justify-between"
              >
                <h2
                  className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.1] capitalize"
                  style={{ fontSize: "clamp(1.25rem, 2vw, 1.65rem)" }}
                >
                  {month}
                </h2>
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono tabular-nums">
                  {String(items.length).padStart(2, "0")}{" "}
                  {items.length > 1 ? "événements" : "événement"}
                </span>
              </motion.div>

              <ul>
                {items.map((ev, i) => (
                  <motion.li
                    key={ev.id}
                    custom={i}
                    variants={rowVariants}
                    className="grid grid-cols-12 gap-4 py-5 border-b border-[#0D0500]/10"
                  >
                    <div className="col-span-12 sm:col-span-3 lg:col-span-3">
                      <p className="text-[#0D0500] font-semibold text-[13px] tabular-nums">
                        {fr(ev.dateDebut, true)}
                        {ev.dateFin && ev.dateFin !== ev.dateDebut && (
                          <>
                            <span className="text-[#0D0500]/30 mx-1.5">→</span>
                            {fr(ev.dateFin, true)}
                          </>
                        )}
                      </p>
                    </div>
                    <div className="col-span-12 sm:col-span-2 lg:col-span-2">
                      <span
                        className={[
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.22em] uppercase font-mono",
                          TYPE_COLOR[ev.type],
                        ].join(" ")}
                      >
                        {LABEL_TYPE[ev.type]}
                      </span>
                    </div>
                    <div className="col-span-12 sm:col-span-7 lg:col-span-7">
                      <p className="text-[#0D0500] font-semibold text-[14px] tracking-tight leading-[1.35]">
                        {ev.titre}
                      </p>
                      {ev.lieu && (
                        <p className="text-[#0D0500]/55 text-[12px] mt-1">
                          {ev.lieu}
                        </p>
                      )}
                      {ev.description && (
                        <p className="text-[#0D0500]/60 text-[13px] leading-[1.55] mt-1.5 max-w-2xl">
                          {ev.description}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-16 lg:mt-20 flex items-center justify-between gap-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
            {evenements.length} événements · Année {anneeAcademique}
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
