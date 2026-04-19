"use client"

import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { university } from "@/data/university"
import { ROUTES } from "@/lib/constants/routes"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: easeOut },
  }),
}

type Partenaire = {
  nom: string
  variante?: string
  role: string
  categorie: "Académique" | "Tutelle"
  ville: string
  pays: string
}

const partenaires: Partenaire[] = [
  {
    nom: "Université d'Antananarivo",
    variante: "UA",
    role: "Partenariat académique et pédagogique — validation des formations.",
    categorie: "Académique",
    ville: "Antananarivo",
    pays: "Madagascar",
  },
  {
    nom: "Université de Toliara",
    variante: "UT",
    role: "Coopération régionale — développement de l'enseignement supérieur dans le Sud.",
    categorie: "Académique",
    ville: "Toliara",
    pays: "Madagascar",
  },
  {
    nom: "Ministère de l'Enseignement Supérieur",
    variante: "MESupReS",
    role: university.tutelleMinistere,
    categorie: "Tutelle",
    ville: "Antananarivo",
    pays: "Madagascar",
  },
]

export function PartenairesSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="partenaires"
      aria-labelledby="partenaires-title"
      className="relative bg-[#FAF8F3] py-20 lg:py-32 overflow-hidden"
    >
      {/* Gold radial bloom — right edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 w-[520px] h-[520px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Header ── */}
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
              Partenaires
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Mpiara-miasa</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            <motion.h2
              id="partenaires-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Un{" "}
              <span className="relative inline-block">
                réseau
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-[6px] bg-[#C9A84C]/25 -z-10"
                />
              </span>
              <br />
              institutionnel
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
            L&apos;Université Anjombakilala s&apos;appuie sur un réseau
            académique et institutionnel pour garantir la{" "}
            <span className="text-[#0D0500]">qualité</span> et la{" "}
            <span className="text-[#0D0500]">reconnaissance</span> de ses
            formations.
          </motion.p>
        </div>

        {/* ── Editorial directory ── */}
        <motion.ol
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative border-t border-[#0D0500]/12"
          aria-label="Liste des partenaires"
        >
          {partenaires.map((p, i) => {
            const num = String(i + 1).padStart(2, "0")
            const total = String(partenaires.length).padStart(2, "0")
            return (
              <motion.li
                key={p.nom}
                custom={i}
                variants={rowVariants}
                className="group relative border-b border-[#0D0500]/12"
              >
                <div className="relative grid grid-cols-12 items-center gap-4 py-7 lg:py-9 px-1 lg:px-2 transition-colors duration-300 hover:bg-[#C9A84C]/[0.04]">
                  {/* Index */}
                  <div className="col-span-2 lg:col-span-1">
                    <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                      {num}
                      <span className="text-[#0D0500]/20"> / {total}</span>
                    </span>
                  </div>

                  {/* Name + variant */}
                  <div className="col-span-10 lg:col-span-5">
                    <h3
                      className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.15]"
                      style={{ fontSize: "clamp(1.15rem, 1.8vw, 1.5rem)" }}
                    >
                      {p.nom}
                    </h3>
                    {p.variante && (
                      <p className="mt-1.5 text-[10px] font-semibold tracking-[0.3em] uppercase text-[#0D0500]/40 font-mono">
                        {p.variante}
                      </p>
                    )}
                  </div>

                  {/* Role description */}
                  <div className="col-span-12 lg:col-span-4">
                    <p className="text-[#0D0500]/65 text-[13px] leading-[1.55] max-w-sm">
                      {p.role}
                    </p>
                  </div>

                  {/* Tag + city + arrow */}
                  <div className="col-span-12 lg:col-span-2 flex items-center justify-between lg:justify-end gap-4">
                    <div className="flex flex-col items-start lg:items-end gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.22em] uppercase font-mono ${
                          p.categorie === "Tutelle"
                            ? "border-[#C9A84C]/50 text-[#0D0500]/80 bg-[#C9A84C]/10"
                            : "border-[#0D0500]/15 text-[#0D0500]/60"
                        }`}
                      >
                        <span
                          className={`inline-block h-1 w-1 rounded-full ${
                            p.categorie === "Tutelle"
                              ? "bg-[#C9A84C]"
                              : "bg-[#0D0500]/40"
                          }`}
                        />
                        {p.categorie}
                      </span>
                      <span className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#0D0500]/40 font-mono">
                        {p.ville}
                      </span>
                    </div>

                    <span
                      aria-hidden
                      className="shrink-0 inline-flex items-center justify-center h-9 w-9 rounded-full border border-[#0D0500]/12 text-[#0D0500]/50 group-hover:bg-[#C9A84C] group-hover:border-[#C9A84C] group-hover:text-[#0D0500] transition-colors duration-200"
                    >
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                      />
                    </span>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </motion.ol>

        {/* ── Footnote row ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-14 lg:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
            {partenaires.length} institutions · Réseau académique {university.fondation}
          </p>

          <Link
            href={ROUTES.CONTACT}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-6 pr-1.5 py-1.5 shadow-[0_12px_30px_-12px_rgba(13,5,0,0.45)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
          >
            <span className="text-[13px] font-semibold tracking-tight">
              Proposer un partenariat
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
