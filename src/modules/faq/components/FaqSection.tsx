"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion"
import { Plus, Minus, ArrowUpRight } from "lucide-react"
import { faq } from "@/data/faq"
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
  hidden: { opacity: 0, y: 14 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.04, ease: easeOut },
  }),
}

export function FaqSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"
  const [openId, setOpenId] = useState<string | null>(null)

  const total = faq.reduce((acc, c) => acc + c.questions.length, 0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 w-[560px] h-[560px] opacity-[0.05] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 lg:px-6">
        <motion.p
          initial={initial}
          animate="visible"
          variants={revealVariants}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/75 font-mono mb-7"
        >
          <span className="text-[#C9A84C]">[</span>
          FAQ
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Fanontaniana mahazatra</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        <motion.h1
          id="faq-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-10 lg:mb-12 max-w-3xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 4.75rem)" }}
        >
          Des{" "}
          <span className="relative inline-block">
            réponses
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>{" "}
          claires
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="max-w-xl text-[#0D0500]/70 text-[14px] lg:text-[15px] leading-[1.75] mb-14 lg:mb-20"
        >
          Les questions les plus fréquemment posées sur l&apos;admission, les
          bourses, la vie sur le campus et la scolarité.
        </motion.p>

        <div className="space-y-14 lg:space-y-20">
          {faq.map((cat, ci) => {
            const num = String(ci + 1).padStart(2, "0")
            const totalCat = String(faq.length).padStart(2, "0")
            return (
              <motion.div
                key={cat.id}
                id={cat.id}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="scroll-mt-32"
              >
                <motion.div
                  custom={ci}
                  variants={revealVariants}
                  className="pb-5 mb-6 border-b border-[#0D0500]/12"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                    <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/40 font-mono tabular-nums">
                      {num} / {totalCat}
                    </span>
                  </div>
                  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 lg:gap-10">
                    <div>
                      <h2
                        className="text-[#0D0500] font-bold tracking-[-0.01em] leading-[1.1]"
                        style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)" }}
                      >
                        {cat.titre}
                      </h2>
                      {cat.titreMalgache && (
                        <p
                          lang="mg"
                          className="mt-1.5 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A84C]/85 font-mono"
                        >
                          {cat.titreMalgache}
                        </p>
                      )}
                    </div>
                    <p className="max-w-md text-[#0D0500]/55 text-[13px] lg:text-[14px] leading-[1.65] lg:text-right">
                      {cat.lead}
                    </p>
                  </div>
                </motion.div>

                <ul>
                  {cat.questions.map((q, i) => {
                    const isOpen = openId === q.id
                    return (
                      <motion.li
                        key={q.id}
                        custom={i}
                        variants={rowVariants}
                        className="border-b border-[#0D0500]/10 last:border-b-0"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? null : q.id)}
                          aria-expanded={isOpen}
                          aria-controls={`panel-${q.id}`}
                          className="group w-full flex items-center justify-between gap-5 py-5 lg:py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] rounded-sm cursor-pointer"
                        >
                          <span
                            className={[
                              "text-[15px] lg:text-[16px] font-semibold leading-[1.35] tracking-tight transition-colors duration-200",
                              isOpen
                                ? "text-[#0D0500]"
                                : "text-[#0D0500]/85 group-hover:text-[#0D0500]",
                            ].join(" ")}
                          >
                            {q.question}
                          </span>
                          <span
                            aria-hidden
                            className={[
                              "shrink-0 inline-flex items-center justify-center h-9 w-9 rounded-full border transition-colors duration-200",
                              isOpen
                                ? "bg-[#C9A84C] border-[#C9A84C] text-[#0D0500]"
                                : "bg-transparent border-[#0D0500]/15 text-[#0D0500]/55 group-hover:border-[#C9A84C]/60 group-hover:text-[#0D0500]",
                            ].join(" ")}
                          >
                            {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`panel-${q.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: easeOut }}
                              className="overflow-hidden"
                            >
                              <p className="pb-5 lg:pb-6 pr-12 text-[#0D0500]/70 text-[14px] leading-[1.7] max-w-3xl">
                                {q.reponse}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    )
                  })}
                </ul>
              </motion.div>
            )
          })}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={revealVariants}
          className="mt-20 lg:mt-24 pt-10 border-t border-[#0D0500]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/50 font-mono max-w-md">
            {total} questions · votre question n&apos;y figure pas ?
          </p>
          <Link
            href={ROUTES.CONTACT}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-6 pr-1.5 py-1.5 shadow-[0_14px_40px_-12px_rgba(13,5,0,0.55)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
          >
            <span className="text-[13px] font-semibold tracking-tight">
              Contacter l&apos;équipe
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
