"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight, Mail, MapPin } from "lucide-react"
import { university } from "@/data/university"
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

const hairlineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: easeOut },
  },
}

const META = [
  { label: "Rentrée", value: "Octobre 2026" },
  { label: "Dossiers", value: "Juin 2026" },
  { label: "Campus", value: "Ambovombe" },
] as const

export function CtaSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="candidater"
      aria-labelledby="cta-title"
      className="relative bg-[#FAF8F3] py-20 lg:py-32 overflow-hidden"
    >
      {/* Gold radial bloom — right edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-[0.06] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-end">
          {/* ── Left column: editorial invitation ── */}
          <div className="lg:col-span-7">
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
            >
              <span className="text-[#C9A84C]">[</span>
              Candidater
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Hampiditra</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            <motion.h2
              id="cta-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05] mb-8 lg:mb-10"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Rejoignez l&apos;
              <span className="relative inline-block">
                Androy
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-[6px] bg-[#C9A84C]/25 -z-10"
                />
              </span>
              <span className="text-[#C9A84C]">.</span>
            </motion.h2>

            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={1}
              variants={revealVariants}
              className="text-[#0D0500]/70 text-[15px] lg:text-base leading-[1.75] max-w-xl mb-10 lg:mb-12"
            >
              La prochaine promotion est en cours de constitution. Contactez
              l&apos;administration pour obtenir votre dossier d&apos;admission
              ou renseigner votre futur parcours au sein de{" "}
              <span className="text-[#0D0500] font-semibold">
                {university.nom}
              </span>
              .
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={2}
              variants={revealVariants}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <Link
                href={ROUTES.CONTACT}
                aria-label="Contacter l'administration"
                className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-6 pr-1.5 py-1.5 shadow-[0_14px_40px_-12px_rgba(13,5,0,0.55)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
              >
                <span className="text-[13px] font-semibold tracking-tight">
                  Nous contacter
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

              <Link
                href={ROUTES.FORMATION}
                className="group inline-flex items-center gap-2 text-[#0D0500]/70 hover:text-[#0D0500] text-[13px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] rounded-full px-2 py-1"
              >
                <span className="relative">
                  Explorer les formations
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full bg-[#C9A84C]/50 group-hover:bg-[#C9A84C] transition-colors duration-200"
                  />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* ── Right column: editorial info card ── */}
          <motion.aside
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
            className="lg:col-span-5 relative"
            aria-label="Informations pratiques"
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

            <div className="relative p-7 lg:p-9 overflow-hidden">
              {/* Watermark seal */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.05]"
              >
                <Image
                  src="/assets/logos/LOGO-ANDROY.png"
                  alt=""
                  width={280}
                  height={280}
                  className="object-contain"
                />
              </div>

              {/* Header eyebrow */}
              <div className="relative flex items-center gap-3 mb-6">
                <motion.span
                  aria-hidden
                  initial={initial}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={hairlineVariants}
                  className="h-px w-8 origin-left bg-[#C9A84C]"
                />
                <p className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono">
                  Informations
                </p>
              </div>

              {/* Meta grid */}
              <dl className="relative grid grid-cols-3 gap-x-4 gap-y-5 mb-7">
                {META.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <dt className="text-[9px] font-semibold tracking-[0.24em] uppercase text-[#0D0500]/45">
                      {item.label}
                    </dt>
                    <dd className="text-[#0D0500] font-bold text-[13px] leading-tight tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="relative h-px bg-[#0D0500]/10 mb-6" />

              {/* Contact block */}
              <ul className="relative flex flex-col gap-3.5 text-[13px]">
                <li className="flex items-center gap-3 text-[#0D0500]/70">
                  <MapPin
                    size={14}
                    className="shrink-0 text-[#C9A84C]"
                    aria-hidden
                  />
                  <span>
                    {university.localisation.ville}, région{" "}
                    <span className="text-[#0D0500] font-semibold">
                      {university.localisation.region}
                    </span>
                  </span>
                </li>
                <li className="flex items-center gap-3 text-[#0D0500]/70">
                  <Mail
                    size={14}
                    className="shrink-0 text-[#C9A84C]"
                    aria-hidden
                  />
                  <Link
                    href={ROUTES.CONTACT}
                    className="hover:text-[#0D0500] transition-colors duration-200"
                  >
                    Formulaire officiel
                  </Link>
                </li>
              </ul>

              {/* Devise footer */}
              <div className="relative mt-7 pt-5 border-t border-[#0D0500]/10 flex items-center justify-between gap-4">
                <p
                  lang="mg"
                  className="font-serif italic text-[#0D0500]/60 text-[12px] leading-snug"
                >
                  « {university.devise.malgache} »
                </p>
                <span className="text-[9px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                  Est. {university.fondation}
                </span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
