"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { university, domaines } from "@/data/university"

const TOTAL_MENTIONS = domaines.reduce((acc, d) => acc + d.mentions.length, 0)

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const IDENTITY = [
  { label: "Fondation", value: `${university.fondation}` },
  { label: "Statut", value: "Publique" },
  { label: "Langue", value: university.langue },
  { label: "Étudiants", value: `${university.etudiants.toLocaleString("fr-FR")}+` },
  { label: "Région", value: university.localisation.region },
  { label: "Ville", value: university.localisation.ville },
] as const

export function HistoriqueSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="histoire"
      aria-labelledby="historique-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      {/* Gold radial — top-right atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-24 w-[600px] h-[600px] opacity-[0.06] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Page eyebrow ── */}
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
        >
          <span className="text-[#C9A84C]">[</span>
          L&apos;Université
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Oniversiten&apos;Androy</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        {/* ── Editorial title ── */}
        <motion.h1
          id="historique-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
        >
          Une université
          <br />
          née de l&apos;
          <span className="relative inline-block">
            Androy
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        {/* ── Two-column layout: narrative + identity card ── */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-16 lg:mt-20">
          {/* Left: narrative */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={1}
              variants={revealVariants}
              className="text-[#0D0500]/75 text-[16px] lg:text-[17px] leading-[1.75] max-w-xl font-medium"
            >
              L&apos;
              <span className="text-[#0D0500] font-semibold">
                Université Anjombakilala
              </span>
              {" — dont le nom signifie littéralement "}
              <em className="font-serif">« Temple du Savoir »</em>
              {" — est une institution d’enseignement supérieur publique inaugurée en "}
              <span className="text-[#0D0500] font-semibold tabular-nums">
                {university.fondation}
              </span>
              {` à ${university.localisation.ville}.`}
            </motion.p>

            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={2}
              variants={revealVariants}
              className="text-[#0D0500]/70 text-[15px] leading-[1.75] max-w-xl"
            >
              {"Implantée au cœur de la région "}
              <span className="text-[#0D0500] font-semibold">Androy</span>
              {", elle constitue une avancée majeure pour l’accès à l’enseignement supérieur dans le sud du pays."}
            </motion.p>

            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={3}
              variants={revealVariants}
              className="text-[#0D0500]/70 text-[15px] leading-[1.75] max-w-xl"
            >
              {"Placée sous la tutelle du "}
              <span className="text-[#0D0500]">{university.tutelleMinistere}</span>
              {", elle propose "}
              <span className="text-[#0D0500] font-semibold tabular-nums">
                {`${domaines.length} domaines`}
              </span>
              {" couvrant "}
              <span className="text-[#0D0500] font-semibold tabular-nums">
                {`${TOTAL_MENTIONS} mentions`}
              </span>
              {`, en partenariat avec ${university.universitePartenaires.join(" et ")}.`}
            </motion.p>

            {/* Devise */}
            <motion.div
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              custom={4}
              variants={revealVariants}
              className="flex items-center gap-4 pt-4"
            >
              <span
                aria-hidden
                className="h-px w-12 bg-[#C9A84C]"
              />
              <p
                lang="mg"
                className="font-serif italic text-[#0D0500]/75 text-[15px]"
              >
                {`« ${university.devise.malgache} » `}
                <span className="text-[#0D0500]/45 not-italic font-sans text-[13px]">
                  {`— ${university.devise.français}`}
                </span>
              </p>
            </motion.div>
          </div>

          {/* Right: identity card with gold brackets */}
          <motion.aside
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
            className="lg:col-span-5 relative lg:sticky lg:top-28"
            aria-label="Carte d'identité de l'université"
          >
            {/* Gold corner brackets */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-2 -left-2 w-6 h-6 border-t border-l border-[#C9A84C]/60"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-2 -right-2 w-6 h-6 border-b border-r border-[#C9A84C]/60"
            />

            <div className="relative p-7 lg:p-8 overflow-hidden">
              {/* Watermark seal */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -bottom-12 opacity-[0.05]"
              >
                <Image
                  src="/assets/logos/LOGO-ANDROY.png"
                  alt=""
                  width={280}
                  height={280}
                  className="object-contain"
                />
              </div>

              {/* Header: logo + name */}
              <div className="relative flex items-center gap-4 mb-7 pb-6 border-b border-[#0D0500]/10">
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src="/assets/logos/LOGO-ANDROY.png"
                    alt=""
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-[9px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/45 font-mono">
                    Carte d&apos;identité
                  </p>
                  <p className="text-[#0D0500] font-bold text-[15px] tracking-tight">
                    {university.nom}
                  </p>
                  <p
                    lang="mg"
                    className="text-[#0D0500]/60 text-[12px] italic font-serif"
                  >
                    {university.nomMalgache}
                  </p>
                </div>
              </div>

              {/* Identity grid */}
              <dl className="relative grid grid-cols-2 gap-x-5 gap-y-4 mb-6">
                {IDENTITY.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <dt className="text-[9px] font-semibold tracking-[0.26em] uppercase text-[#0D0500]/45">
                      {item.label}
                    </dt>
                    <dd className="text-[#0D0500] font-bold text-[13px] leading-tight tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Web link */}
              <div className="relative pt-5 border-t border-[#0D0500]/10">
                <Link
                  href={`https://${university.siteWeb}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[#0D0500]/70 hover:text-[#0D0500] text-[12px] font-semibold tracking-tight transition-colors duration-200"
                >
                  <ExternalLink
                    size={12}
                    className="text-[#C9A84C] shrink-0"
                    aria-hidden
                  />
                  <span className="relative font-mono tabular-nums">
                    {university.siteWeb}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full bg-[#C9A84C]/50 group-hover:bg-[#C9A84C] transition-colors duration-200"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
