"use client"

import Image from "next/image"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { domaines } from "@/data/university"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

const domaineVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: easeOut },
  }),
}

function shortName(nom: string) {
  return nom.replace(/^Domaine des? /, "")
}

export function DomainesListSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-title"
      className="relative bg-[#FAF8F3] py-20 lg:py-28 overflow-hidden"
    >
      {/* Gold radial bloom — left edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 w-[520px] h-[520px] opacity-[0.05] rounded-full"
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
              Catalogue
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Lisitr&apos;ny Fampianarana</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            <motion.h2
              id="catalogue-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Explorer les{" "}
              <span className="relative inline-block">
                mentions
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
            className="text-[#0D0500]/65 text-[14px] lg:text-[15px] leading-[1.7] max-w-sm lg:pb-3 lg:text-right"
          >
            Catalogue complet des{" "}
            <span className="text-[#0D0500] tabular-nums">
              {domaines.length} domaines
            </span>{" "}
            avec leurs mentions respectives. Chaque mention prépare à un
            diplôme officiel reconnu par la{" "}
            <span className="text-[#0D0500]">tutelle ministérielle</span>.
          </motion.p>
        </div>

        {/* ── Editorial catalogue — vertical chapters ── */}
        <motion.ol
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="relative border-t border-[#0D0500]/12"
          aria-label="Liste des domaines et mentions"
        >
          {domaines.map((domaine, i) => {
            const num = String(i + 1).padStart(2, "0")
            const total = String(domaines.length).padStart(2, "0")
            return (
              <motion.li
                key={domaine.id}
                id={domaine.id}
                custom={i}
                variants={domaineVariants}
                className="relative border-b border-[#0D0500]/12 scroll-mt-32"
              >
                <div className="relative grid grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-14 px-1 lg:px-2">
                  {/* Left: index + logo + name */}
                  <div className="col-span-12 lg:col-span-4 flex flex-col">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                      <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                        {num}
                        <span className="text-[#0D0500]/20"> / {total}</span>
                      </span>
                    </div>

                    <div className="relative h-16 w-16 lg:h-20 lg:w-20 mb-5">
                      <Image
                        src={domaine.logo}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-contain"
                      />
                    </div>

                    <h3
                      className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.1] mb-3"
                      style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)" }}
                    >
                      {shortName(domaine.nom)}
                    </h3>

                    <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
                      <span className="tabular-nums text-[#0D0500]/70">
                        {String(domaine.mentions.length).padStart(2, "0")}
                      </span>{" "}
                      mentions
                    </p>
                  </div>

                  {/* Right: mentions list */}
                  <div className="col-span-12 lg:col-span-8">
                    <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                      {domaine.mentions.map((mention, mi) => (
                        <li
                          key={mention.nom}
                          className="group flex items-start gap-3 py-2 border-b border-[#0D0500]/8 last:border-0"
                        >
                          <span className="shrink-0 mt-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#0D0500]/35 font-mono tabular-nums">
                            {String(mi + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[#0D0500]/80 text-[14px] leading-[1.5] group-hover:text-[#0D0500] transition-colors duration-200">
                            {mention.nom}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </motion.ol>

        {/* ── Footnote ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-14 lg:mt-16 flex items-center justify-between gap-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
            {domaines.reduce((acc, d) => acc + d.mentions.length, 0)} mentions ·
            Année académique 2026–2027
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
