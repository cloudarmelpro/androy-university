"use client"

import Image from "next/image"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { actualites } from "@/data/actualites"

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
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.05, ease: easeOut },
  }),
}

function fr(date: string) {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export function ActualitesSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"
  const sorted = [...actualites].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
  const [featured, ...rest] = sorted

  return (
    <section
      id="actualites"
      aria-labelledby="actualites-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 w-[560px] h-[560px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
        >
          <span className="text-[#C9A84C]">[</span>
          Actualités
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Vaovao</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        <motion.h1
          id="actualites-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
        >
          Le{" "}
          <span className="relative inline-block">
            journal
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>{" "}
          du campus
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="max-w-xl text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75] mb-16 lg:mb-20"
        >
          Institution, vie académique, recherche, culture Antandroy — les moments
          qui jalonnent la vie de l&apos;Université.
        </motion.p>

        {/* Featured */}
        {featured && (
          <motion.article
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0}
            variants={rowVariants}
            className="relative grid lg:grid-cols-12 gap-8 lg:gap-12 pb-14 lg:pb-20 border-b border-[#0D0500]/12"
          >
            <div className="lg:col-span-7">
              {featured.image && (
                <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-[#0D0500]">
                  <Image
                    src={featured.image}
                    alt={featured.titre}
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 90vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/45 bg-[#C9A84C]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#0D0500]/75 font-mono">
                  <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                  À la une
                </span>
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
                  {featured.categorie}
                </span>
              </div>
              <h2
                className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.1] mb-4"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
              >
                {featured.titre}
              </h2>
              <p className="text-[#0D0500]/65 text-[14px] leading-[1.7] mb-5">
                {featured.lead}
              </p>
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono tabular-nums">
                {fr(featured.date)}
              </p>
            </div>
          </motion.article>
        )}

        {/* List */}
        <motion.ul
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 lg:mt-20"
          aria-label="Liste des actualités"
        >
          {rest.map((a, i) => {
            const num = String(i + 2).padStart(2, "0")
            return (
              <motion.li
                key={a.id}
                custom={i}
                variants={rowVariants}
                className="group border-b border-[#0D0500]/12"
              >
                <article className="grid grid-cols-12 items-center gap-4 py-7 lg:py-9 px-1 lg:px-2 transition-colors duration-300 hover:bg-[#C9A84C]/[0.04]">
                  <span className="col-span-2 lg:col-span-1 text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                    {num}
                  </span>
                  <div className="col-span-10 lg:col-span-3">
                    <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/50 font-mono mb-2">
                      {a.categorie}
                    </p>
                    <p className="text-[#0D0500]/70 text-[12px] tabular-nums">
                      {fr(a.date)}
                    </p>
                  </div>
                  <div className="col-span-12 lg:col-span-7">
                    <h3
                      className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.2] mb-2"
                      style={{ fontSize: "clamp(1.1rem, 1.7vw, 1.4rem)" }}
                    >
                      {a.titre}
                    </h3>
                    <p className="text-[#0D0500]/60 text-[13px] leading-[1.6] max-w-2xl">
                      {a.lead}
                    </p>
                  </div>
                  <div className="col-span-12 lg:col-span-1 flex justify-end">
                    <span
                      aria-hidden
                      className="shrink-0 inline-flex items-center justify-center h-9 w-9 rounded-full border border-[#0D0500]/12 text-[#0D0500]/50 group-hover:bg-[#C9A84C] group-hover:border-[#C9A84C] group-hover:text-[#0D0500] transition-colors duration-200"
                    >
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </motion.ul>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={revealVariants}
          className="mt-14 lg:mt-16 flex items-center justify-between gap-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
            {actualites.length} articles · Archives vivantes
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
