"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { MapPin, Mail, Phone, Clock, ArrowUpRight } from "lucide-react"
import { university, assets } from "@/data/university"
import { APP_CONFIG } from "@/lib/constants/config"

const SUJETS: Record<string, string> = {
  admissions: "Admissions & inscriptions",
  formations: "Informations sur les formations",
  partenariat: "Partenariat académique",
  autre: "Autre demande",
}

const easeOut = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
}

const infoVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.07, ease: easeOut },
  }),
}

type ContactInfo = {
  icon: typeof MapPin
  label: string
  lignes: string[]
  href?: string
}

const infos: ContactInfo[] = [
  {
    icon: MapPin,
    label: "Adresse",
    lignes: [
      university.localisation.ville,
      `Région ${university.localisation.region}`,
      university.localisation.pays,
    ],
  },
  {
    icon: Mail,
    label: "Email",
    lignes: ["contact@univ-anjombakilala.com", "scolarite@univ-anjombakilala.com"],
    href: "mailto:contact@univ-anjombakilala.com",
  },
  {
    icon: Phone,
    label: "Téléphone",
    lignes: ["+261 20 XX XXX XX", "+261 34 XX XXX XX"],
    href: "tel:+26120XXXXXXX",
  },
  {
    icon: Clock,
    label: "Horaires",
    lignes: ["Lun – Ven · 08h00 → 17h00", "Sam · 08h00 → 12h00"],
  },
]

export function ContactInfoSection() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const prenom = String(data.get("prenom") ?? "").trim()
    const nom = String(data.get("nom") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const sujetKey = String(data.get("sujet") ?? "autre")
    const message = String(data.get("message") ?? "").trim()

    const sujetLabel = SUJETS[sujetKey] ?? "Demande"
    const subject = `[${sujetLabel}] — ${prenom} ${nom}`.trim()
    const body = [
      `Nom : ${prenom} ${nom}`.trim(),
      email ? `Email : ${email}` : "",
      `Sujet : ${sujetLabel}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n")

    setStatus("sending")
    const href = `mailto:${APP_CONFIG.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setTimeout(() => setStatus("sent"), 400)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative bg-[#FAF8F3] pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden"
    >
      {/* Gold radial bloom — top-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-24 w-[600px] h-[600px] opacity-[0.06] rounded-full"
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
          Contact
          <span className="text-[#0D0500]/30">·</span>
          <span lang="mg">Fifandraisana</span>
          <span className="text-[#C9A84C]">]</span>
        </motion.p>

        {/* ── Monumental title ── */}
        <motion.h1
          id="contact-title"
          initial={initial}
          animate="visible"
          custom={1}
          variants={revealVariants}
          className="text-[#0D0500] font-bold tracking-[-0.03em] leading-[0.98] mb-8 lg:mb-10 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 4.75rem)" }}
        >
          Prenons{" "}
          <span className="relative inline-block">
            contact
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
          <span className="text-[#C9A84C]">.</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate="visible"
          custom={2}
          variants={revealVariants}
          className="text-[#0D0500]/70 text-[15px] lg:text-[16px] leading-[1.75] max-w-xl mb-16 lg:mb-20"
        >
          Inscriptions, formations, vie sur le campus : l&apos;équipe de{" "}
          <span className="text-[#0D0500] font-semibold">
            {university.nom}
          </span>{" "}
          répond à vos demandes sous 48h ouvrées.
        </motion.p>

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* LEFT: contact directory + campus visual */}
          <div className="lg:col-span-6 space-y-12">
            <motion.ol
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative border-t border-[#0D0500]/12"
              aria-label="Coordonnées"
            >
              {infos.map((info, i) => {
                const Icon = info.icon
                const num = String(i + 1).padStart(2, "0")
                return (
                  <motion.li
                    key={info.label}
                    custom={i}
                    variants={infoVariants}
                    className="relative border-b border-[#0D0500]/12"
                  >
                    <div className="flex items-start gap-5 py-5 lg:py-6 px-1">
                      <span className="shrink-0 text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/35 font-mono tabular-nums pt-1.5 w-7">
                        {num}
                      </span>

                      <span
                        aria-hidden
                        className="shrink-0 inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#C9A84C]/10 text-[#C9A84C]"
                      >
                        <Icon size={15} />
                      </span>

                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/50 font-mono mb-1.5">
                          {info.label}
                        </p>
                        {info.lignes.map((ligne) => (
                          <p
                            key={ligne}
                            className="text-[#0D0500]/80 text-[14px] leading-[1.55]"
                          >
                            {info.href ? (
                              <Link
                                href={info.href}
                                className="hover:text-[#0D0500] transition-colors duration-200"
                              >
                                {ligne}
                              </Link>
                            ) : (
                              ligne
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.li>
                )
              })}
            </motion.ol>

            {/* Campus visual */}
            <motion.figure
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.1 }}
              className="relative"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -top-3 -left-3 w-16 h-16 border-t border-l border-[#C9A84C]/60"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-3 -right-3 w-16 h-16 border-b border-r border-[#C9A84C]/60"
              />

              <div className="relative rounded-[18px] overflow-hidden bg-[#0D0500]">
                <div className="relative aspect-[5/3]">
                  <Image
                    src={assets.campus.batiment}
                    alt="Bâtiment universitaire — Ambovombe Androy"
                    fill
                    sizes="(min-width: 1024px) 560px, 90vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-[#0D0500] via-[#0D0500]/30 to-transparent opacity-70"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 lg:p-6 flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/70 font-mono">
                    <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C] mr-2 align-middle" />
                    Campus · Ambovombe
                  </p>
                  <p
                    lang="mg"
                    className="font-serif italic text-white/55 text-[12px]"
                  >
                    Oniversiten&apos;Androy
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          </div>

          {/* RIGHT: form */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
            className="lg:col-span-6 relative lg:sticky lg:top-28"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -top-2 -left-2 w-6 h-6 border-t border-l border-[#C9A84C]/60"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-2 -right-2 w-6 h-6 border-b border-r border-[#C9A84C]/60"
            />

            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative space-y-6 p-7 lg:p-9"
            >
              {/* Form header */}
              <div className="pb-5 border-b border-[#0D0500]/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                  <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#0D0500]/50 font-mono">
                    Formulaire
                  </span>
                </div>
                <h2 className="text-[#0D0500] font-bold text-[20px] lg:text-[22px] tracking-tight leading-tight">
                  Écrivez-nous un message
                  <span className="text-[#C9A84C]">.</span>
                </h2>
              </div>

              {/* Name grid */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="prenom"
                    className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/60 font-mono"
                  >
                    Prénom
                  </label>
                  <input
                    id="prenom"
                    name="prenom"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Votre prénom"
                    required
                    className="w-full bg-transparent border-b border-[#0D0500]/20 py-2.5 text-[14px] text-[#0D0500] placeholder:text-[#0D0500]/35 focus:outline-none focus:border-[#C9A84C] transition-colors duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="nom"
                    className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/60 font-mono"
                  >
                    Nom
                  </label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Votre nom"
                    required
                    className="w-full bg-transparent border-b border-[#0D0500]/20 py-2.5 text-[14px] text-[#0D0500] placeholder:text-[#0D0500]/35 focus:outline-none focus:border-[#C9A84C] transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/60 font-mono"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="vous@email.com"
                  required
                  className="w-full bg-transparent border-b border-[#0D0500]/20 py-2.5 text-[14px] text-[#0D0500] placeholder:text-[#0D0500]/35 focus:outline-none focus:border-[#C9A84C] transition-colors duration-200"
                />
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="sujet"
                  className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/60 font-mono"
                >
                  Sujet
                </label>
                <select
                  id="sujet"
                  name="sujet"
                  required
                  className="w-full bg-transparent border-b border-[#0D0500]/20 py-2.5 text-[14px] text-[#0D0500] focus:outline-none focus:border-[#C9A84C] transition-colors duration-200 cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Sélectionner un sujet
                  </option>
                  <option value="admissions">Admissions & inscriptions</option>
                  <option value="formations">Informations sur les formations</option>
                  <option value="partenariat">Partenariat académique</option>
                  <option value="autre">Autre demande</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/60 font-mono"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Votre message…"
                  required
                  className="w-full bg-transparent border-b border-[#0D0500]/20 py-2.5 text-[14px] text-[#0D0500] placeholder:text-[#0D0500]/35 focus:outline-none focus:border-[#C9A84C] transition-colors duration-200 resize-none"
                />
              </div>

              {/* Submit row */}
              <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p
                  className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#0D0500]/40 font-mono"
                  aria-live="polite"
                >
                  {status === "sent"
                    ? "Client mail ouvert — envoi à confirmer"
                    : status === "sending"
                      ? "Préparation du message…"
                      : "Réponse sous 48h ouvrées"}
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0D0500] hover:bg-[#1a0f08] text-white pl-6 pr-1.5 py-1.5 shadow-[0_14px_40px_-12px_rgba(13,5,0,0.55)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <span className="text-[13px] font-semibold tracking-tight">
                    Envoyer le message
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
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
