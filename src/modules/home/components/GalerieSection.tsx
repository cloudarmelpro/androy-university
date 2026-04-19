"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { assets } from "@/data/university"
import { ROUTES } from "@/lib/constants/routes"

const photos = [
  {
    src: assets.evenements.culturels[0],
    alt: "Journée culturelle — cérémonie d'ouverture",
    label: "Culture",
  },
  {
    src: assets.evenements.diplomes[1],
    alt: "Promotion de diplômés",
    label: "Diplômes",
  },
  {
    src: assets.evenements.academiques[0],
    alt: "Jury de soutenance",
    label: "Académique",
  },
  {
    src: assets.evenements.academiques[3],
    alt: "Cours magistral en amphithéâtre",
    label: "Enseignement",
  },
  {
    src: assets.evenements.vieEtudiante[0],
    alt: "Étudiantes sur le campus",
    label: "Vie étudiante",
  },
  {
    src: assets.evenements.culturels[3],
    alt: "Cérémonie traditionnelle Antandroy",
    label: "Tradition",
  },
  {
    src: assets.evenements.academiques[1],
    alt: "Jury académique en séance",
    label: "Académique",
  },
  {
    src: assets.evenements.vieEtudiante[2],
    alt: "Le Président avec les étudiants",
    label: "Présidence",
  },
]

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: i * 0.05, ease: easeOut },
  }),
}

function Tile({
  src,
  alt,
  label,
  index,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 25vw, 50vw",
}: {
  src: string
  alt: string
  label: string
  index: number
  className?: string
  priority?: boolean
  sizes?: string
}) {
  return (
    <motion.figure
      custom={index}
      variants={tileVariants}
      className={`group relative overflow-hidden rounded-xl lg:rounded-2xl bg-[#0D0500] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
      />

      {/* Base vignette */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-[#0D0500] via-[#0D0500]/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"
      />

      {/* Caption */}
      <figcaption className="absolute inset-x-0 bottom-0 p-5 lg:p-6 flex items-end justify-between gap-3">
        <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-white/70 group-hover:text-white font-mono transition-colors duration-300">
          <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C] mr-2 align-middle" />
          {label}
        </span>
        <span
          aria-hidden
          className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white/10 text-white/70 backdrop-blur-sm group-hover:bg-[#C9A84C] group-hover:text-[#0D0500] transition-colors duration-300 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
        >
          <ArrowUpRight size={14} />
        </span>
      </figcaption>
    </motion.figure>
  )
}

export function GalerieSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="vie"
      aria-labelledby="galerie-title"
      className="relative bg-[#080200] py-20 lg:py-32 overflow-hidden"
    >
      {/* Atmospheric gold radial from top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #C9A84C 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Header row ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono mb-7"
            >
              <span className="text-[#C9A84C]/60">[</span>
              Galerie
              <span className="text-white/30">·</span>
              <span lang="mg">Sary</span>
              <span className="text-[#C9A84C]/60">]</span>
            </motion.p>

            <motion.h2
              id="galerie-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-white font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Vie à l&apos;
              <span className="relative inline-block">
                Université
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
            className="text-white/60 text-[14px] lg:text-[15px] leading-[1.7] max-w-sm lg:pb-3 lg:text-right"
          >
            Cérémonies, soutenances, vie de campus et traditions{" "}
            <span lang="mg" className="italic text-white/85">Antandroy</span>.
            Un campus vivant au rythme de la région{" "}
            <span className="text-white">Androy</span>.
          </motion.p>
        </div>

        {/* ── Bento grid — 8 photos, asymmetric rhythm ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[200px] lg:auto-rows-[220px] gap-3 lg:gap-4"
        >
          {/* Feature — top-left, spans 2×2 */}
          <Tile
            src={photos[0].src}
            alt={photos[0].alt}
            label={photos[0].label}
            index={0}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="col-span-2 row-span-2"
          />
          <Tile src={photos[1].src} alt={photos[1].alt} label={photos[1].label} index={1} />
          <Tile src={photos[2].src} alt={photos[2].alt} label={photos[2].label} index={2} />
          <Tile src={photos[3].src} alt={photos[3].alt} label={photos[3].label} index={3} />
          <Tile src={photos[4].src} alt={photos[4].alt} label={photos[4].label} index={4} />

          {/* Wide — bottom-left, spans 2 cols */}
          <Tile
            src={photos[5].src}
            alt={photos[5].alt}
            label={photos[5].label}
            index={5}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="col-span-2"
          />
          <Tile src={photos[6].src} alt={photos[6].alt} label={photos[6].label} index={6} />
          <Tile src={photos[7].src} alt={photos[7].alt} label={photos[7].label} index={7} />
        </motion.div>

        {/* ── CTA row ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-14 lg:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/40 font-mono">
            {photos.length} clichés · Archives 2025
          </p>

          <Link
            href={ROUTES.VIE_ETUDIANTE}
            className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-white/95 text-[#0D0500] pl-6 pr-1.5 py-1.5 shadow-[0_14px_40px_-12px_rgba(0,0,0,0.65)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200]"
          >
            <span className="text-[13px] font-semibold tracking-tight">
              Voir la galerie complète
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
