"use client"

import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight, CheckCircle2, CircleDashed } from "lucide-react"
import { admissions } from "@/data/admissions"
import { ROUTES } from "@/lib/constants/routes"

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
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: easeOut },
  }),
}

function fr(date: string) {
  const d = new Date(date)
  return d.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export function AdmissionsSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="admissions"
      aria-labelledby="admissions-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 w-[560px] h-[560px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Hero ── */}
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
        >
          <span className="text-[#C9A84C]">[</span>
          Admissions
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Fampidirana</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        <motion.h1
          id="admissions-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
        >
          Rejoindre la{" "}
          <span className="relative inline-block">
            promotion
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>{" "}
          {admissions.anneeAcademique}
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.div
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16 max-w-5xl"
        >
          <p className="max-w-xl text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75]">
            Dossier en ligne, concours d&apos;entrée, résultats publics.
            Candidatures ouvertes du{" "}
            <span className="text-[#0D0500]">
              {fr(admissions.periodeDossier.ouverture)}
            </span>{" "}
            au{" "}
            <span className="text-[#0D0500]">
              {fr(admissions.periodeDossier.cloture)}
            </span>
            .
          </p>
        </motion.div>

        {/* ── Meta strip ── */}
        <motion.dl
          initial={initial}
          animate="visible"
          custom={3}
          variants={revealVariants}
          className="mt-14 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 pt-8 border-t border-[#0D0500]/10"
        >
          {[
            { label: "Rentrée", value: fr(admissions.rentree) },
            { label: "Résultats", value: fr(admissions.periodeDossier.resultats) },
            {
              label: "Capacité",
              value: `${admissions.capaciteTotale.toLocaleString("fr-FR")}`,
            },
            {
              label: "Niveaux",
              value: `${String(admissions.niveaux.length).padStart(2, "0")}`,
            },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1.5 ${
                i > 0 ? "lg:pl-8 lg:border-l border-[#0D0500]/10" : ""
              }`}
            >
              <dt className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/50 font-mono">
                {item.label}
              </dt>
              <dd className="text-[#0D0500] text-xl lg:text-2xl font-bold tracking-tight tabular-nums">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* ── Étapes ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="mt-24 lg:mt-32"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7">
            <span className="text-[#C9A84C]">[</span>
            Parcours
            <span className="text-[#0D0500]/30">·</span>
            <span lang="mg">Dia</span>
            <span className="text-[#C9A84C]">]</span>
          </p>
          <h2
            className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05] max-w-3xl"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
          >
            Quatre étapes, une candidature
            <span className="text-[#C9A84C]">.</span>
          </h2>
        </motion.div>

        <motion.ol
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 lg:mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {admissions.etapes.map((etape, i) => (
            <motion.li
              key={etape.num}
              custom={i}
              variants={rowVariants}
              className="relative border border-[#0D0500]/10 bg-white/60 rounded-[14px] p-6 hover:bg-white/85 transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                  {etape.num}
                  <span className="text-[#0D0500]/20"> / 04</span>
                </span>
                <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
              </div>
              <h3 className="text-[#0D0500] font-bold text-[16px] lg:text-[17px] leading-[1.2] tracking-tight mb-2">
                {etape.titre}
              </h3>
              <p className="text-[#0D0500]/60 text-[13px] leading-[1.6]">
                {etape.lead}
              </p>
            </motion.li>
          ))}
        </motion.ol>

        {/* ── Niveaux accueillis ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="mt-24 lg:mt-32 grid lg:grid-cols-12 gap-10 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7">
              <span className="text-[#C9A84C]">[</span>
              Niveaux accueillis
              <span className="text-[#C9A84C]">]</span>
            </p>
            <h2
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.1] mb-5"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
            >
              De la licence au doctorat
              <span className="text-[#C9A84C]">.</span>
            </h2>
            <p className="text-[#0D0500]/65 text-[14px] leading-[1.7] max-w-md">
              L&apos;Université accueille bacheliers, étudiants en intégration et
              doctorants sur les six domaines de formation.
            </p>
          </div>
          <ul className="lg:col-span-7 border-t border-[#0D0500]/10">
            {admissions.niveaux.map((n, i) => (
              <motion.li
                key={n.sigle}
                custom={i}
                variants={rowVariants}
                className="grid grid-cols-12 items-center gap-4 py-5 border-b border-[#0D0500]/10"
              >
                <span className="col-span-2 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono tabular-nums">
                  {n.sigle}
                </span>
                <span className="col-span-7 text-[#0D0500] font-semibold text-[14px] tracking-tight">
                  {n.niveau}
                </span>
                <span className="col-span-3 text-[#0D0500]/55 text-[12px] text-right tabular-nums">
                  {n.dureeAnnees} an{n.dureeAnnees > 1 ? "s" : ""}
                </span>
                <span className="col-span-12 col-start-3 text-[#0D0500]/55 text-[12px] leading-[1.55] -mt-2">
                  {n.prerequis}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* ── Pièces requises ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="mt-24 lg:mt-32"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7">
            <span className="text-[#C9A84C]">[</span>
            Dossier
            <span className="text-[#0D0500]/30">·</span>
            <span lang="mg">Antontan-taratasy</span>
            <span className="text-[#C9A84C]">]</span>
          </p>
          <h2
            className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05] max-w-3xl mb-10 lg:mb-12"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
          >
            Pièces à fournir
            <span className="text-[#C9A84C]">.</span>
          </h2>
        </motion.div>

        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
          {admissions.piecesRequises.map((p, i) => (
            <motion.li
              key={p.nom}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              custom={i}
              variants={rowVariants}
              className="flex items-start gap-3 py-3 border-b border-[#0D0500]/10"
            >
              <span className="shrink-0 mt-1 text-[#C9A84C]">
                {p.obligatoire ? (
                  <CheckCircle2 size={16} aria-hidden />
                ) : (
                  <CircleDashed size={16} aria-hidden />
                )}
              </span>
              <div className="flex-1">
                <p className="text-[#0D0500] text-[14px] leading-[1.5]">
                  {p.nom}
                  {!p.obligatoire && (
                    <span className="ml-2 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#0D0500]/45 font-mono">
                      optionnel
                    </span>
                  )}
                </p>
                {p.notes && (
                  <p className="text-[#0D0500]/55 text-[12px] leading-[1.5] mt-0.5">
                    {p.notes}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ul>

        {/* ── Frais ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="mt-24 lg:mt-32 grid lg:grid-cols-12 gap-10 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7">
              <span className="text-[#C9A84C]">[</span>
              Frais
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Sarany</span>
              <span className="text-[#C9A84C]">]</span>
            </p>
            <h2
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.1] mb-5"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
            >
              Droits et frais universitaires
              <span className="text-[#C9A84C]">.</span>
            </h2>
            <p className="text-[#0D0500]/65 text-[14px] leading-[1.7] max-w-md">
              L&apos;Université pratique des droits publics fixés annuellement
              par le ministère. Les boursiers sont exonérés selon les conditions
              de leur bourse.
            </p>
          </div>
          <ul className="lg:col-span-7 border-t border-[#0D0500]/10">
            {admissions.frais.map((f, i) => (
              <motion.li
                key={f.label}
                custom={i}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={rowVariants}
                className="flex items-center justify-between gap-5 py-5 border-b border-[#0D0500]/10"
              >
                <div>
                  <p className="text-[#0D0500] font-semibold text-[14px] tracking-tight">
                    {f.label}
                  </p>
                  <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#0D0500]/40 font-mono mt-1">
                    {f.frequence === "annuel" ? "par année" : "paiement unique"}
                  </p>
                </div>
                <p className="text-[#0D0500] text-xl lg:text-2xl font-bold tabular-nums tracking-tight">
                  {f.montant}{" "}
                  <span className="text-[#0D0500]/50 text-sm font-semibold">
                    {f.devise}
                  </span>
                </p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* ── Bourses ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="mt-24 lg:mt-32"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7">
            <span className="text-[#C9A84C]">[</span>
            Bourses
            <span className="text-[#0D0500]/30">·</span>
            <span lang="mg">Vola fanampiana</span>
            <span className="text-[#C9A84C]">]</span>
          </p>
          <h2
            className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05] max-w-3xl mb-10 lg:mb-12"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
          >
            Soutiens financiers
            <span className="text-[#C9A84C]">.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {admissions.bourses.map((b, i) => (
            <motion.article
              key={b.id}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              custom={i}
              variants={rowVariants}
              className="relative border border-[#0D0500]/10 bg-white/60 rounded-[14px] p-6 lg:p-7 hover:bg-white/85 transition-colors duration-200"
            >
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono mb-4">
                {b.organisme}
              </p>
              <h3 className="text-[#0D0500] font-bold text-[17px] lg:text-[18px] leading-[1.2] tracking-tight mb-3">
                {b.nom}
              </h3>
              <p className="text-[#0D0500]/65 text-[13px] leading-[1.6] mb-5">
                {b.description}
              </p>
              <ul className="space-y-1.5">
                {b.criteres.map((c) => (
                  <li
                    key={c}
                    className="text-[#0D0500]/70 text-[12px] leading-[1.5] flex gap-2"
                  >
                    <span className="inline-block mt-1.5 h-1 w-1 rounded-full bg-[#C9A84C] shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={revealVariants}
          className="mt-24 lg:mt-32 pt-10 border-t border-[#0D0500]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/50 font-mono max-w-md">
            Questions sur votre dossier ?<br />
            L&apos;équipe d&apos;admissions vous répond sous 48h ouvrées.
          </p>
          <Link
            href={ROUTES.CONTACT}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-6 pr-1.5 py-1.5 shadow-[0_14px_40px_-12px_rgba(13,5,0,0.55)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
          >
            <span className="text-[13px] font-semibold tracking-tight">
              Contacter l&apos;admission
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
