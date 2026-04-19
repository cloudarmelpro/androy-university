"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { recherche } from "@/data/recherche"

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
  hidden: { opacity: 0, y: 18 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.05, ease: easeOut },
  }),
}

export function RechercheSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  const meta = [
    { label: "Axes", value: String(recherche.chiffres.axes).padStart(2, "0") },
    { label: "Chercheurs", value: recherche.chiffres.chercheurs.toString() },
    { label: "Doctorants", value: recherche.chiffres.doctorants.toString() },
    { label: "Publications", value: recherche.chiffres.publications.toString() },
  ]

  return (
    <>
      {/* Hero — dark */}
      <section
        id="recherche"
        aria-labelledby="recherche-title"
        className="relative bg-[#080200] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.14] mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at 50% 0%, #C9A84C 0%, transparent 60%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
          <motion.p
            initial={initial}
            animate="visible"
            variants={revealVariants}
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono mb-7"
          >
            <span className="text-[#C9A84C]/60">[</span>
            Recherche
            <span className="text-white/30">·</span>
            <span lang="mg">Fikarohana</span>
            <span className="text-[#C9A84C]/60">]</span>
          </motion.p>

          <motion.h1
            id="recherche-title"
            initial={initial}
            animate="visible"
            custom={1}
            variants={revealVariants}
            className="text-white font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-5xl"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.25rem)" }}
          >
            Comprendre le{" "}
            <span className="relative inline-block">
              Sud
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
              />
            </span>
            , le transformer
            <span className="text-[#C9A84C]">.</span>
          </motion.h1>

          <motion.p
            initial={initial}
            animate="visible"
            custom={2}
            variants={revealVariants}
            className="max-w-xl text-[14px] lg:text-[15px] leading-[1.75] text-white/70"
          >
            La recherche à l&apos;Université Anjombakilala est ancrée dans le
            Grand Sud malagasy — biodiversité, santé publique, énergies,
            patrimoine oral et droit coutumier.
          </motion.p>

          {/* Meta strip */}
          <motion.dl
            initial={initial}
            animate="visible"
            custom={3}
            variants={revealVariants}
            className="mt-14 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 pt-8 border-t border-white/10 max-w-4xl"
          >
            {meta.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col gap-1.5 ${
                  i > 0 ? "lg:pl-8 lg:border-l border-white/10" : ""
                }`}
              >
                <dt className="text-[10px] font-semibold tracking-[0.28em] uppercase text-white/45 font-mono">
                  {item.label}
                </dt>
                <dd className="text-white text-xl lg:text-3xl font-bold tracking-tight tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* Axes — paper */}
      <section
        aria-labelledby="axes-title"
        className="relative bg-[#FAF8F3] py-20 lg:py-28 overflow-hidden"
      >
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
                Axes scientifiques
                <span className="text-[#C9A84C]">]</span>
              </motion.p>
              <motion.h2
                id="axes-title"
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={revealVariants}
                className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
              >
                Six{" "}
                <span className="relative inline-block">
                  territoires
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-1 h-[6px] bg-[#C9A84C]/25 -z-10"
                  />
                </span>{" "}
                de savoir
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
              Chaque axe mobilise des équipes pluridisciplinaires et développe
              des partenariats nationaux et internationaux.
            </motion.p>
          </div>

          <motion.ol
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="relative border-t border-[#0D0500]/12"
            aria-label="Liste des axes de recherche"
          >
            {recherche.axes.map((axe, i) => {
              const num = String(i + 1).padStart(2, "0")
              const total = String(recherche.axes.length).padStart(2, "0")
              return (
                <motion.li
                  key={axe.id}
                  id={axe.id}
                  custom={i}
                  variants={rowVariants}
                  className="relative border-b border-[#0D0500]/12 scroll-mt-32"
                >
                  <div className="grid grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-12 px-1 lg:px-2">
                    <div className="col-span-12 lg:col-span-4">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                        <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                          {num} / {total}
                        </span>
                      </div>
                      <h3
                        className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.15] mb-2"
                        style={{ fontSize: "clamp(1.25rem, 2vw, 1.6rem)" }}
                      >
                        {axe.titre}
                      </h3>
                      {axe.titreMalgache && (
                        <p
                          lang="mg"
                          className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C9A84C]/85 font-mono"
                        >
                          {axe.titreMalgache}
                        </p>
                      )}
                      <p className="mt-3 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#0D0500]/45 font-mono">
                        {axe.domaine}
                      </p>
                    </div>
                    <div className="col-span-12 lg:col-span-6">
                      <p className="text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.7] mb-4">
                        {axe.lead}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {axe.motsClefs.map((mot) => (
                          <span
                            key={mot}
                            className="inline-flex items-center rounded-full border border-[#0D0500]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#0D0500]/60 font-mono"
                          >
                            {mot}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-2 flex lg:justify-end lg:items-start">
                      <div className="lg:text-right">
                        <p className="text-[#0D0500] font-bold text-2xl lg:text-3xl tabular-nums tracking-tight">
                          {axe.chercheurs}
                        </p>
                        <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#0D0500]/45 font-mono">
                          chercheurs
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>

          {/* Projets en cours */}
          <motion.div
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={revealVariants}
            className="mt-24 lg:mt-32"
          >
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7">
              <span className="text-[#C9A84C]">[</span>
              Projets en cours
              <span className="text-[#C9A84C]">]</span>
            </p>
            <h2
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05] max-w-3xl mb-10"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
            >
              Programmes structurants
              <span className="text-[#C9A84C]">.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {recherche.projets.map((p, i) => (
              <motion.article
                key={p.id}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={i}
                variants={rowVariants}
                className="relative border border-[#0D0500]/10 bg-white/60 rounded-[14px] p-6 lg:p-7 hover:bg-white/85 transition-colors duration-200"
              >
                <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A84C] font-mono mb-3 tabular-nums">
                  {p.duree}
                </p>
                <h3 className="text-[#0D0500] font-bold text-[16px] lg:text-[17px] leading-[1.2] tracking-tight mb-3">
                  {p.titre}
                </h3>
                <p className="text-[#0D0500]/65 text-[13px] leading-[1.6] mb-4">
                  {p.lead}
                </p>
                <ul className="space-y-1">
                  {p.partenaires.map((pa) => (
                    <li
                      key={pa}
                      className="text-[#0D0500]/60 text-[11px] font-mono tracking-wide"
                    >
                      · {pa}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
