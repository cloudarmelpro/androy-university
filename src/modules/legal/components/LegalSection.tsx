"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const blockVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.05, ease: easeOut },
  }),
}

export type LegalBlock = {
  id: string
  titre: string
  paragraphes: string[]
}

type Props = {
  eyebrow: string
  eyebrowMalgache?: string
  titre: React.ReactNode
  lead: string
  majDate: string
  blocks: LegalBlock[]
}

export function LegalSection({
  eyebrow,
  eyebrowMalgache,
  titre,
  lead,
  majDate,
  blocks,
}: Props) {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      aria-labelledby="legal-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 w-[520px] h-[520px] opacity-[0.04] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-3xl mx-auto px-4 lg:px-6">
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
        >
          <span className="text-[#C9A84C]">[</span>
          {eyebrow}
          {eyebrowMalgache && (
            <>
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">{eyebrowMalgache}</span>
            </>
          )}
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        <motion.h1
          id="legal-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[1.02] mb-8"
          style={{ fontSize: "clamp(2rem, 5.5vw, 3.75rem)" }}
        >
          {titre}
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75] mb-6"
        >
          {lead}
        </motion.p>

        <motion.p
          initial={initial}
          animate="visible"
          custom={3}
          variants={revealVariants}
          className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono pb-10 mb-10 border-b border-[#0D0500]/10 tabular-nums"
        >
          Dernière mise à jour · {majDate}
        </motion.p>

        <div className="space-y-10">
          {blocks.map((b, i) => (
            <motion.article
              key={b.id}
              id={b.id}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
              variants={blockVariants}
              className="scroll-mt-32"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                  {String(i + 1).padStart(2, "0")} / {String(blocks.length).padStart(2, "0")}
                </span>
              </div>
              <h2 className="text-[#0D0500] font-bold text-[18px] lg:text-[22px] tracking-tight leading-[1.2] mb-4">
                {b.titre}
              </h2>
              <div className="space-y-4">
                {b.paragraphes.map((p, pi) => (
                  <p
                    key={pi}
                    className="text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
