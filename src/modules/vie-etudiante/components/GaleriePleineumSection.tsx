"use client"

import Image from "next/image"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { assets } from "@/data/university"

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
    transition: { duration: 0.6, delay: i * 0.04, ease: easeOut },
  }),
}

type Photo = { src: string; alt: string }

type Chapter = {
  id: string
  titre: string
  nomMalgache: string
  lead: string
  photos: Photo[]
}

const chapters: Chapter[] = [
  {
    id: "academique",
    titre: "Cérémonies académiques",
    nomMalgache: "Lanonana ara-panjakana",
    lead: "Soutenances, jurys, cours magistraux — la vie savante du campus.",
    photos: [
      { src: assets.evenements.academiques[0], alt: "Soutenance de thèse" },
      { src: assets.evenements.academiques[1], alt: "Jury académique en séance" },
      { src: assets.evenements.academiques[2], alt: "Jury académique — délibération" },
      { src: assets.evenements.academiques[3], alt: "Cours magistral en amphithéâtre" },
      { src: assets.evenements.academiques[4], alt: "Présentation des domaines" },
    ],
  },
  {
    id: "diplomes",
    titre: "Remises de diplômes",
    nomMalgache: "Fanomezana diplaoma",
    lead: "La première promotion franchit la ligne d'arrivée.",
    photos: [
      { src: assets.evenements.diplomes[0], alt: "Remise de diplôme" },
      { src: assets.evenements.diplomes[1], alt: "Promotion des diplômés" },
      { src: assets.evenements.diplomes[2], alt: "Promotion des diplômés — groupe" },
    ],
  },
  {
    id: "culturel",
    titre: "Vie culturelle Antandroy",
    nomMalgache: "Kolontsaina Antandroy",
    lead: "Journées culturelles, cérémonies traditionnelles, performances.",
    photos: [
      { src: assets.evenements.culturels[0], alt: "Journée culturelle — cérémonie d'ouverture" },
      { src: assets.evenements.culturels[1], alt: "Journée culturelle — public" },
      { src: assets.evenements.culturels[2], alt: "Journée culturelle — scène" },
      { src: assets.evenements.culturels[3], alt: "Cérémonie traditionnelle Antandroy" },
      { src: assets.evenements.culturels[4], alt: "Performance étudiante" },
    ],
  },
  {
    id: "reunions",
    titre: "Rencontres officielles",
    nomMalgache: "Fihaonana ofisialy",
    lead: "Conseils, assemblées et moments institutionnels.",
    photos: assets.evenements.reunionsOfficielles.map((src, i) => ({
      src,
      alt: `Réunion officielle ${String(i + 1).padStart(2, "0")}`,
    })),
  },
  {
    id: "etudiants",
    titre: "Vie des étudiants",
    nomMalgache: "Fiainan'ny Mpianatra",
    lead: "Campus, marches, rencontres avec la présidence et moments du quotidien.",
    photos: [
      { src: assets.evenements.vieEtudiante[0], alt: "Étudiantes sur le campus" },
      { src: assets.evenements.vieEtudiante[1], alt: "Marche universitaire" },
      { src: assets.evenements.vieEtudiante[2], alt: "Le Président avec les étudiants" },
      { src: assets.evenements.vieEtudiante[3], alt: "Le Président avec les étudiants — groupe" },
      { src: assets.evenements.vieEtudiante[4], alt: "Signature de convention" },
      { src: assets.evenements.vieEtudiante[5], alt: "Campagne universitaire" },
    ],
  },
]

function Tile({ src, alt, index }: { src: string; alt: string; index: number }) {
  return (
    <motion.figure
      custom={index}
      variants={tileVariants}
      className="group relative aspect-[4/5] overflow-hidden rounded-xl lg:rounded-2xl bg-[#0D0500]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-[#0D0500] via-[#0D0500]/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"
      />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
        <p className="text-[11px] font-medium leading-snug text-white/75 group-hover:text-white transition-colors duration-300">
          <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C] mr-2 align-middle" />
          {alt}
        </p>
      </figcaption>
    </motion.figure>
  )
}

export function GaleriePleineSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="galerie"
      aria-labelledby="galerie-pleine-title"
      className="relative bg-[#080200] py-20 lg:py-28 overflow-hidden"
    >
      {/* Gold bloom — side */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-40 w-[520px] h-[520px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Section header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16 mb-14 lg:mb-20">
          <div className="max-w-2xl">
            <motion.p
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealVariants}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono mb-7"
            >
              <span className="text-[#C9A84C]/60">[</span>
              Archives
              <span className="text-white/30">·</span>
              <span lang="mg">Sary</span>
              <span className="text-[#C9A84C]/60">]</span>
            </motion.p>

            <motion.h2
              id="galerie-pleine-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-white font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              {chapters.length} récits,
              <br />
              un{" "}
              <span className="relative inline-block">
                campus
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
            Les archives visuelles de l&apos;Université sont organisées en
            chapitres thématiques. Chaque image documente un moment de la vie
            du campus.
          </motion.p>
        </div>

        {/* ── Chapters ── */}
        <div className="space-y-20 lg:space-y-28">
          {chapters.map((chapter, ci) => {
            const num = String(ci + 1).padStart(2, "0")
            const total = String(chapters.length).padStart(2, "0")
            const count = String(chapter.photos.length).padStart(2, "0")
            return (
              <section
                key={chapter.id}
                id={chapter.id}
                aria-label={chapter.titre}
                className="scroll-mt-32"
              >
                {/* Chapter header */}
                <motion.div
                  initial={initial}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={revealVariants}
                  className="pb-6 mb-8 lg:mb-10 border-b border-white/10"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                    <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-white/40 font-mono tabular-nums">
                      {num} / {total} · {count} clichés
                    </span>
                  </div>
                  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-10">
                    <div>
                      <h3
                        className="text-white font-bold tracking-[-0.01em] leading-[1.1]"
                        style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
                      >
                        {chapter.titre}
                      </h3>
                      <p
                        lang="mg"
                        className="mt-1.5 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C9A84C]/70 font-mono"
                      >
                        {chapter.nomMalgache}
                      </p>
                    </div>
                    <p className="max-w-md text-white/55 text-[13px] lg:text-[14px] leading-[1.65] lg:text-right">
                      {chapter.lead}
                    </p>
                  </div>
                </motion.div>

                {/* Photo grid */}
                <motion.div
                  initial={initial}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4"
                >
                  {chapter.photos.map((photo, i) => (
                    <Tile
                      key={`${chapter.id}-${i}`}
                      src={photo.src}
                      alt={photo.alt}
                      index={i}
                    />
                  ))}
                </motion.div>
              </section>
            )
          })}
        </div>

        {/* ── Footnote ── */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-16 lg:mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/40 font-mono">
            {chapters.reduce((acc, c) => acc + c.photos.length, 0)} clichés ·
            Archives 2025
          </p>
          <p
            lang="mg"
            className="font-serif italic text-white/45 text-[13px]"
          >
            « Milofo hosoa toñontoño »
          </p>
        </motion.div>
      </div>
    </section>
  )
}
