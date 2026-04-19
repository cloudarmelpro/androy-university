"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { organigramme, type Niveau } from "@/data/organigramme"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
}

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.05, ease: easeOut },
  }),
}

const GROUPS: { niveau: Niveau; titre: string; lead: string }[] = [
  {
    niveau: "presidence",
    titre: "Présidence",
    lead: "Direction générale et représentation institutionnelle.",
  },
  {
    niveau: "vice-presidence",
    titre: "Vice-Présidences",
    lead: "Pilotage des missions académiques, recherche et vie universitaire.",
  },
  {
    niveau: "direction",
    titre: "Secrétariat général",
    lead: "Administration, finances, ressources humaines, affaires juridiques.",
  },
  {
    niveau: "domaine",
    titre: "Doyennes des domaines",
    lead: "Pilotage pédagogique des six domaines de formation.",
  },
  {
    niveau: "service",
    titre: "Services & directions rattachées",
    lead: "Scolarité, bibliothèque, systèmes d'information.",
  },
]

export function OrganigrammeSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="organigramme"
      aria-labelledby="organigramme-title"
      className="relative bg-[#FAF7EF] py-20 lg:py-28 overflow-hidden scroll-mt-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 w-[520px] h-[520px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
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
              Organigramme
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Firafitr&apos;asa</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            <motion.h2
              id="organigramme-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Une{" "}
              <span className="relative inline-block">
                gouvernance
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-[6px] bg-[#C9A84C]/25 -z-10"
                />
              </span>
              <br />
              collégiale
              <span className="text-[#C9A84C]">.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={revealVariants}
            className="text-[#0D0500]/65 text-[14px] lg:text-[15px] leading-[1.7] max-w-sm lg:pb-3 lg:text-right"
          >
            L&apos;organisation de l&apos;Université articule{" "}
            <span className="text-[#0D0500]">présidence</span>,{" "}
            <span className="text-[#0D0500]">vice-présidences</span>,
            secrétariat général et doyens des domaines — chacun investi d&apos;une
            responsabilité précise.
          </motion.p>
        </div>

        <div className="space-y-14 lg:space-y-20">
          {GROUPS.map((group, gi) => {
            const postes = organigramme.filter((p) => p.niveau === group.niveau)
            if (postes.length === 0) return null
            const num = String(gi + 1).padStart(2, "0")
            const total = String(GROUPS.length).padStart(2, "0")

            return (
              <div key={group.niveau}>
                <motion.div
                  initial={initial}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={revealVariants}
                  className="pb-5 mb-6 lg:mb-8 border-b border-[#0D0500]/12"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                    <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                      {num} / {total} · {String(postes.length).padStart(2, "0")}{" "}
                      {postes.length > 1 ? "postes" : "poste"}
                    </span>
                  </div>
                  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 lg:gap-10">
                    <h3
                      className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.1]"
                      style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)" }}
                    >
                      {group.titre}
                    </h3>
                    <p className="max-w-md text-[#0D0500]/55 text-[13px] lg:text-[14px] leading-[1.65] lg:text-right">
                      {group.lead}
                    </p>
                  </div>
                </motion.div>

                <motion.ul
                  initial={initial}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {postes.map((poste, i) => {
                    const isPresidence = group.niveau === "presidence"
                    const rowNum = String(i + 1).padStart(2, "0")
                    return (
                      <motion.li
                        key={poste.id}
                        custom={i}
                        variants={rowVariants}
                        className="group relative border-b border-[#0D0500]/12 last:border-b-0"
                      >
                        <span
                          aria-hidden
                          className="pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        />

                        <div
                          className={[
                            "grid gap-5 md:gap-10 py-6 lg:py-7 pl-0 md:pl-5 lg:pl-7 pr-1 transition-colors duration-300",
                            "group-hover:bg-[#0D0500]/[0.015]",
                            isPresidence
                              ? "md:grid-cols-[auto_1fr_minmax(0,20rem)] md:items-start"
                              : "md:grid-cols-[auto_minmax(0,1fr)_minmax(0,22rem)] md:items-baseline",
                          ].join(" ")}
                        >
                          <span
                            className={[
                              "font-mono tabular-nums font-semibold",
                              isPresidence
                                ? "text-[#C9A84C] text-[22px] lg:text-[26px] leading-none tracking-tight"
                                : "text-[#0D0500]/40 text-[11px] tracking-[0.32em] uppercase pt-1.5",
                            ].join(" ")}
                          >
                            {rowNum}
                            {isPresidence && (
                              <span className="text-[#C9A84C]/40">.</span>
                            )}
                          </span>

                          <div className="min-w-0">
                            <h4
                              className={[
                                "text-[#0D0500] font-bold tracking-tight leading-[1.2]",
                                isPresidence
                                  ? "text-[20px] lg:text-[26px]"
                                  : "text-[15px] lg:text-[17px]",
                              ].join(" ")}
                            >
                              {poste.titre}
                              {isPresidence && (
                                <span className="text-[#C9A84C]">.</span>
                              )}
                            </h4>
                            {poste.titulaire && (
                              <p className="mt-2 text-[#0D0500]/85 text-[13px] lg:text-[14px] leading-[1.5]">
                                <span className="font-serif italic">
                                  {poste.titulaire}
                                </span>
                              </p>
                            )}
                          </div>

                          <p
                            className={[
                              "text-[#0D0500]/60 leading-[1.7]",
                              isPresidence
                                ? "text-[13px] lg:text-[14px] md:pt-2"
                                : "text-[13px] lg:text-[13.5px]",
                            ].join(" ")}
                          >
                            {poste.role}
                          </p>
                        </div>
                      </motion.li>
                    )
                  })}
                </motion.ul>
              </div>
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
            {organigramme.length} postes · Structure {new Date().getFullYear()}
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
