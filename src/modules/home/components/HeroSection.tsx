"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { university } from "@/data/university"
import { ROUTES } from "@/lib/constants/routes"
import { heroChildVariants } from "@/lib/motion"

function HeroContainer({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`w-full max-w-6xl mx-auto px-4 lg:px-6 ${className}`}>
      {children}
    </div>
  )
}

export function HeroSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      aria-label="Présentation de l'Université Anjombakilala"
      className="w-full pb-0 px-3 sm:px-4 pt-2"
    >
      {/* ═══ BIG ROUNDED HERO CARD ═══ */}
      <div className="relative min-h-[760px] lg:min-h-[860px] overflow-hidden rounded-2xl md:rounded-[28px] lg:rounded-[36px] bg-[#080200]">
        {/* Background photo */}
        <Image
          src="/assets/paysage/coucher-soleil-androy-05.png"
          alt=""
          role="presentation"
          fill
          priority
          sizes="(min-width: 1024px) 1400px, 100vw"
          className="object-cover object-[center_60%] opacity-70"
        />

        {/* Legibility overlays */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,2,0,0.92) 0%, rgba(8,2,0,0.55) 30%, rgba(8,2,0,0.55) 65%, rgba(8,2,0,0.94) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,2,0,0.45) 0%, rgba(8,2,0,0.10) 45%, rgba(8,2,0,0.45) 100%)",
          }}
        />
        {/* Cinematic light ray behind title */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 55% 75% at 50% 0%, #C9A84C 0%, transparent 55%)",
          }}
        />

        {/* ═══ CONTENT STACK ═══ */}
        <div className="relative z-10 flex flex-col min-h-[760px] lg:min-h-[860px] pt-28 lg:pt-[140px] pb-10 lg:pb-14">
          {/* ── Eyebrow ── */}
          <HeroContainer>
            <motion.p
              initial={initial}
              animate="visible"
              variants={heroChildVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono"
            >
              <span className="text-[#C9A84C]/60">[</span>
              Université publique
              <span className="text-white/30">·</span>
              Est. {university.fondation}
              <span className="text-[#C9A84C]/60">]</span>
            </motion.p>
          </HeroContainer>

          {/* ── Title + side description ── */}
          <HeroContainer className="flex-1 flex flex-col justify-center gap-8 lg:gap-12 mt-10 lg:mt-0">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-white font-bold tracking-[-0.035em] leading-[0.9]"
              style={{ fontSize: "clamp(3rem, 10.5vw, 9rem)" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                className="inline-block"
              >
                Anjombakilala
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
                className="inline-block text-[#C9A84C]"
              >
                .
              </motion.span>
            </motion.h1>

            {/* Side description — editorial right-aligned block */}
            <motion.div
              initial={initial}
              animate="visible"
              variants={heroChildVariants}
              className="flex items-start justify-between gap-8 lg:gap-16"
            >
              <div
                aria-hidden
                className="hidden lg:block h-px flex-1 mt-3 bg-linear-to-r from-[#C9A84C]/40 via-white/10 to-transparent"
              />
              <p className="max-w-md lg:max-w-sm text-[13px] lg:text-[14px] leading-relaxed text-white/70 lg:text-right shrink-0">
                <span className="text-white font-medium">{university.signification}.</span>{" "}
                Université publique fondée en {university.fondation} au cœur de
                la région{" "}
                <span className="text-white">Androy</span>, Madagascar — 6
                domaines, 27 mentions,{" "}
                {university.etudiants.toLocaleString("fr-FR")}+ étudiants.
              </p>
            </motion.div>

            {/* ── CTAs: white pill with gold circle arrow + text link ── */}
            <motion.div
              initial={initial}
              animate="visible"
              variants={heroChildVariants}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <Link
                href={ROUTES.FORMATION}
                aria-label="Candidater pour l'année 2026-2027"
                className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-white/95 text-[#0D0500] pl-6 pr-1.5 py-1.5 shadow-[0_14px_40px_-12px_rgba(0,0,0,0.65)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200]"
              >
                <span className="text-[13px] font-semibold tracking-tight">
                  Candidater
                </span>
                <span
                  aria-hidden
                  className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#C9A84C] group-hover:bg-[#D9B85C] transition-colors duration-200"
                >
                  <ArrowUpRight size={15} className="text-[#0D0500] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
                </span>
              </Link>

              <Link
                href={ROUTES.UNIVERSITE}
                className="group inline-flex items-center gap-2 text-white/70 hover:text-white text-[13px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200] rounded-full px-2 py-1"
              >
                <span className="relative">
                  Découvrir l&apos;Université
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full bg-[#C9A84C]/50 group-hover:bg-[#C9A84C] transition-colors duration-200"
                  />
                </span>
              </Link>
            </motion.div>
          </HeroContainer>

          {/* ── Bottom row: scroll indicator (left) + devise (right) ── */}
          <HeroContainer className="mt-10 lg:mt-16 flex items-end justify-between gap-6">
            {/* Scroll to explore */}
            <motion.a
              href="#histoire"
              initial={initial}
              animate="visible"
              variants={heroChildVariants}
              className="group inline-flex items-center gap-2.5 text-white/55 hover:text-white transition-colors duration-200"
            >
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-white/15 group-hover:border-[#C9A84C]/70 transition-colors duration-200">
                <motion.span
                  animate={reduce ? undefined : { y: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ArrowDown size={13} aria-hidden />
                </motion.span>
              </span>
              <span className="text-[11px] tracking-[0.22em] uppercase font-semibold">
                <span className="text-white/85">Scroll</span>{" "}
                <span className="text-white/45">pour explorer</span>
              </span>
            </motion.a>

            {/* Devise (right-aligned, italic) */}
            <motion.p
              initial={initial}
              animate="visible"
              variants={heroChildVariants}
              lang="mg"
              className="hidden md:block text-right font-serif italic text-white/55 text-sm"
            >
              « {university.devise.malgache} »
            </motion.p>
          </HeroContainer>
        </div>
      </div>
    </section>
  )
}
