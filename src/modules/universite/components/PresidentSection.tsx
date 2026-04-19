"use client"

import Image from "next/image"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { university, assets } from "@/data/university"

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

export function PresidentSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"

  return (
    <section
      id="president"
      aria-labelledby="president-title"
      className="relative bg-[#FAF7EF] py-20 lg:py-32 overflow-hidden"
    >
      {/* Gold radial bloom — left edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 w-[540px] h-[540px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* ── Header ── */}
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
              Présidence
              <span className="text-[#0D0500]/30">·</span>
              <span lang="mg">Filohan&apos;ny Oniversite</span>
              <span className="text-[#C9A84C]">]</span>
            </motion.p>

            <motion.h2
              id="president-title"
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={revealVariants}
              className="text-[#0D0500] font-bold tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              À la tête de l&apos;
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
            className="text-[#0D0500]/65 text-[14px] lg:text-[15px] leading-[1.7] max-w-sm lg:pb-3 lg:text-right"
          >
            Nommé à la tête de l&apos;institution dès sa fondation en{" "}
            <span className="text-[#0D0500] font-semibold tabular-nums">
              {university.fondation}
            </span>
            , il incarne la vision d&apos;une université{" "}
            <span className="text-[#0D0500]">ancrée localement</span>, ouverte
            sur les standards nationaux et internationaux.
          </motion.p>
        </div>

        {/* ── Two-column editorial layout ── */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: portrait with gold brackets */}
          <motion.figure
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            {/* Gold corner brackets */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-3 -left-3 lg:-top-4 lg:-left-4 w-20 h-20 lg:w-24 lg:h-24 border-t border-l border-[#C9A84C]/60"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-3 -right-3 lg:-bottom-4 lg:-right-4 w-20 h-20 lg:w-24 lg:h-24 border-b border-r border-[#C9A84C]/60"
            />

            <div className="relative rounded-[20px] overflow-hidden bg-[#0D0500]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={assets.president.enConseil}
                  alt={`${university.president} — Président de l'Université Anjombakilala`}
                  fill
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0D0500] via-[#0D0500]/70 to-transparent"
                />
              </div>

              <figcaption className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/90 mb-3 font-mono">
                      <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                      Dr · Président
                    </p>
                    <p className="text-white font-bold text-[18px] lg:text-[20px] leading-tight tracking-tight">
                      Nofisoa Mampitohy
                    </p>
                    <p className="text-white/65 text-[13px] mt-0.5">
                      Jonary Tolérant
                    </p>
                  </div>

                  <div className="shrink-0 text-right font-mono">
                    <span className="block text-[9px] font-semibold tracking-[0.22em] uppercase text-white/40">
                      En fonction
                    </span>
                    <span className="block text-white text-xl font-bold tabular-nums">
                      {university.fondation}
                    </span>
                  </div>
                </div>
              </figcaption>
            </div>

            <p className="mt-5 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/40 font-mono text-center lg:text-left">
              Nomination officielle —{" "}
              <span className="text-[#0D0500]/65">
                {university.tutelleMinistere.split(" ").slice(0, 3).join(" ")}…
              </span>
            </p>
          </motion.figure>

          {/* RIGHT: pull quote + bio */}
          <div className="lg:col-span-7 space-y-8 lg:pt-4">
            {/* Pull quote */}
            <motion.blockquote
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={revealVariants}
              className="relative pl-6 lg:pl-8"
            >
              <span
                aria-hidden
                className="absolute left-0 top-1 bottom-1 w-px bg-[#C9A84C]"
              />
              <p
                className="text-[#0D0500] font-serif italic leading-[1.35] tracking-tight"
                style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)" }}
              >
                « Le savoir transforme les individus, et les individus
                transforment leur territoire. »
              </p>
              <footer className="mt-4 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/45 font-mono">
                — Discours inaugural, {university.fondation}
              </footer>
            </motion.blockquote>

            {/* Bio paragraphs */}
            <div className="space-y-5 max-w-xl">
              <motion.p
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                custom={1}
                variants={revealVariants}
                className="text-[#0D0500]/75 text-[15px] leading-[1.75]"
              >
                Le Docteur{" "}
                <span className="text-[#0D0500] font-semibold">
                  {university.president}
                </span>{" "}
                dirige l&apos;institution depuis son inauguration. Il incarne
                une vision où l&apos;université sert d&apos;abord les
                aspirations des jeunes du Grand Sud malgache.
              </motion.p>

              <motion.p
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                custom={2}
                variants={revealVariants}
                className="text-[#0D0500]/70 text-[15px] leading-[1.75]"
              >
                Sous sa direction, l&apos;Université Anjombakilala a établi
                des partenariats stratégiques avec{" "}
                <span className="text-[#0D0500] font-semibold">
                  {university.universitePartenaires.join(" et ")}
                </span>
                , assurant la reconnaissance et la qualité académique des
                formations délivrées.
              </motion.p>

              <motion.p
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                custom={3}
                variants={revealVariants}
                className="text-[#0D0500]/70 text-[15px] leading-[1.75]"
              >
                Sa démarche privilégie l&apos;excellence académique,
                l&apos;ouverture sur le monde et le développement durable de
                la région{" "}
                <span className="text-[#0D0500] font-semibold">Androy</span>.
              </motion.p>
            </div>

            {/* Signature block with gold hairline */}
            <motion.div
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              custom={4}
              variants={revealVariants}
              className="pt-8 flex items-center gap-4"
            >
              <motion.span
                aria-hidden
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={hairlineVariants}
                className="h-px w-16 origin-left bg-[#C9A84C]"
              />
              <div>
                <p className="font-serif italic text-[#0D0500] text-[16px] tracking-tight">
                  Dr Nofisoa Mampitohy
                </p>
                <p className="text-[#0D0500]/55 text-[11px] font-semibold tracking-[0.28em] uppercase font-mono mt-0.5">
                  Président · Filohan&apos;ny Oniversite
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
