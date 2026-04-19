"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { university, domaines } from "@/data/university"
import { ROUTES } from "@/lib/constants/routes"

const TOTAL_DOMAINES = domaines.length
const TOTAL_MENTIONS = domaines.reduce((acc, d) => acc + d.mentions.length, 0)

const META = [
  { label: "Fondation", value: `${university.fondation}` },
  { label: "Statut", value: "Publique" },
  { label: "Domaines", value: `${TOTAL_DOMAINES}` },
  { label: "Mentions", value: `${TOTAL_MENTIONS}` },
] as const

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const hairlineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: easeOut },
  },
}

export function AboutSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="histoire"
      aria-labelledby="about-title"
      className="relative bg-[#FAF8F3] py-20 lg:py-32 overflow-hidden"
    >
      {/* Subtle warm paper texture via gold radial */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.05]"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, #C9A84C 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* ── Left column: editorial copy ── */}
          <div className="lg:col-span-7">
            {/* Bracketed eyebrow */}
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
            >
              <span className="text-[#C9A84C]">[</span>
              À propos
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Fizarahana</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            {/* Title */}
            <motion.h2
              id="about-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05] mb-8 lg:mb-10"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              {university.signification}
              <br />
              au c&oelig;ur de l&apos;
              <span className="relative inline-block">
                Androy
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-[6px] bg-[#C9A84C]/25 -z-10"
                />
              </span>
              <span className="text-[#C9A84C]">.</span>
            </motion.h2>

            {/* Lead paragraph */}
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={1}
              variants={revealVariants}
              className="text-[#0D0500]/70 text-[15px] lg:text-base leading-[1.75] max-w-xl mb-5"
            >
              L&apos;Université Anjombakilala est une université publique fondée
              en <span className="text-[#0D0500] font-semibold">{university.fondation}</span>,
              implantée à {university.localisation.ville}, dans la province de{" "}
              {university.localisation.province}, au sud de Madagascar. Première
              université de la région{" "}
              <span className="text-[#0D0500] font-semibold">Androy</span>, elle
              ouvre les portes du savoir à plus de{" "}
              <span className="text-[#0D0500] font-semibold">
                {university.etudiants.toLocaleString("fr-FR")}
              </span>{" "}
              étudiants.
            </motion.p>

            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={2}
              variants={revealVariants}
              className="text-[#0D0500]/70 text-[15px] lg:text-base leading-[1.75] max-w-xl mb-10 lg:mb-12"
            >
              Placée sous la tutelle du{" "}
              <span className="text-[#0D0500]">{university.tutelleMinistere}</span>,
              elle propose {TOTAL_DOMAINES} domaines couvrant {TOTAL_MENTIONS}{" "}
              mentions, en partenariat académique avec{" "}
              {university.universitePartenaires.join(" et ")}.
            </motion.p>

            {/* Editorial metadata — facts strip */}
            <motion.dl
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={3}
              variants={revealVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-6 pt-8 mb-12 border-t border-[#0D0500]/10"
            >
              {META.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <dt className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45">
                    {item.label}
                  </dt>
                  <dd className="text-2xl font-bold text-[#0D0500] tracking-tight tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>

            {/* Devise + CTA row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <motion.div
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={revealVariants}
                className="flex items-center gap-4"
              >
                <motion.span
                  aria-hidden
                  initial={initial}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={hairlineVariants}
                  className="h-px w-12 origin-left bg-[#C9A84C]"
                />
                <p
                  lang="mg"
                  className="font-serif italic text-[#0D0500]/75 text-[15px]"
                >
                  « {university.devise.malgache} »
                </p>
              </motion.div>

              <motion.div
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={revealVariants}
              >
                <Link
                  href={ROUTES.UNIVERSITE}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-5 pr-1.5 py-1.5 shadow-[0_12px_30px_-12px_rgba(13,5,0,0.45)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
                >
                  <span className="text-[13px] font-semibold tracking-tight">
                    Découvrir l&apos;Université
                  </span>
                  <span
                    aria-hidden
                    className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#C9A84C] group-hover:bg-[#D9B85C] transition-colors duration-200"
                  >
                    <ArrowUpRight
                      size={14}
                      className="text-[#0D0500] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                    />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* ── Right column: president portrait card ── */}
          <motion.figure
            initial={reduce ? undefined : { opacity: 0, y: 40 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
            className="lg:col-span-5 relative lg:sticky lg:top-28"
          >
            {/* Gold frame accent */}
            <div
              aria-hidden
              className="absolute -top-3 -left-3 lg:-top-4 lg:-left-4 w-20 h-20 lg:w-24 lg:h-24 border-t border-l border-[#C9A84C]/60"
            />
            <div
              aria-hidden
              className="absolute -bottom-3 -right-3 lg:-bottom-4 lg:-right-4 w-20 h-20 lg:w-24 lg:h-24 border-b border-r border-[#C9A84C]/60"
            />

            {/* Portrait surface */}
            <div className="relative rounded-[20px] overflow-hidden bg-[#0D0500]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/assets/president/nomination-president-jonary-tolerant.jpeg"
                  alt="Dr NOFISOA MAMPITOHY Jonary Tolérant — Président de l'Université Anjombakilala"
                  fill
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="object-cover object-top"
                />
                {/* Bottom dark gradient for label legibility */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0D0500] via-[#0D0500]/70 to-transparent"
                />
              </div>

              {/* Caption overlay — inside the frame */}
              <figcaption className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/90 mb-3 font-mono">
                      <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                      Président · Filohan&apos;ny Oniversite
                    </p>
                    <p className="text-white font-bold text-[18px] lg:text-[20px] leading-tight tracking-tight">
                      Dr Nofisoa Mampitohy
                    </p>
                    <p className="text-white/65 text-[13px] mt-0.5">
                      Jonary Tolérant
                    </p>
                  </div>

                  {/* Year badge */}
                  <div className="shrink-0 text-right font-mono">
                    <span className="block text-[9px] font-semibold tracking-[0.22em] uppercase text-white/40">
                      Depuis
                    </span>
                    <span className="block text-white text-xl font-bold tabular-nums">
                      {university.fondation}
                    </span>
                  </div>
                </div>
              </figcaption>
            </div>

            {/* Micro label under frame */}
            <p className="mt-5 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/40 font-mono text-center lg:text-left">
              Nomination officielle —{" "}
              <span className="text-[#0D0500]/65">
                {university.tutelleMinistere.split(" ").slice(0, 3).join(" ")}…
              </span>
            </p>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
