"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, Globe, Mail, ArrowUpRight } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { university } from "@/data/university"
import { ROUTES } from "@/lib/constants/routes"
import {
  footerColumnVariants,
  footerDeviseVariants,
  footerHairlineVariants,
} from "@/lib/motion"

const links = {
  universite: [
    { href: ROUTES.UNIVERSITE, label: "Historique" },
    { href: `${ROUTES.UNIVERSITE}#president`, label: "La Présidence" },
    { href: `${ROUTES.UNIVERSITE}#organigramme`, label: "Organigramme" },
    { href: `${ROUTES.UNIVERSITE}#chiffres`, label: "Chiffres clés" },
    { href: `${ROUTES.UNIVERSITE}#partenaires`, label: "Partenaires" },
  ],
  formation: [
    { href: ROUTES.ADMISSIONS, label: "Admissions" },
    { href: ROUTES.CALENDRIER, label: "Calendrier" },
    { href: `${ROUTES.FORMATION}#arts-lettres-sciences-humaines`, label: "Arts & Sciences Humaines" },
    { href: `${ROUTES.FORMATION}#sciences-societe`, label: "Sciences de la Société" },
    { href: `${ROUTES.FORMATION}#sciences-technologies`, label: "Sciences & Technologies" },
    { href: `${ROUTES.FORMATION}#sciences-sante`, label: "Sciences de la Santé" },
    { href: `${ROUTES.FORMATION}#sciences-ingenieur`, label: "Sciences de l'Ingénieur" },
    { href: `${ROUTES.FORMATION}#sciences-education`, label: "Sciences de l'Éducation" },
  ],
  services: [
    { href: ROUTES.VIE_ETUDIANTE, label: "Vie étudiante" },
    { href: ROUTES.ACTUALITES, label: "Actualités" },
    { href: ROUTES.RECHERCHE, label: "Recherche" },
    { href: ROUTES.VIE_PRATIQUE, label: "Vie pratique" },
    { href: ROUTES.FAQ, label: "FAQ" },
    { href: ROUTES.CONTACT, label: "Contact" },
  ],
}

export function Footer() {
  const reduce = useReducedMotion()
  const initial = reduce ? "visible" : "hidden"
  const year = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      aria-labelledby="footer-heading"
      className="relative overflow-hidden bg-[#080200] text-white"
    >
      <h2 id="footer-heading" className="sr-only">
        Pied de page — Université Anjombakilala
      </h2>

      {/* Warm gold radial glow — respects the <8% gold rule */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px] opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #C9A84C 0%, transparent 70%)",
        }}
      />

      {/* Top gold hairline */}
      <motion.div
        aria-hidden
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={footerHairlineVariants}
        className="h-px origin-center bg-linear-to-r from-transparent via-[#C9A84C]/40 to-transparent"
      />

      <div className="relative max-w-6xl mx-auto px-4 lg:px-6">
        {/* Devise band — cultural & academic anchor */}
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={footerDeviseVariants}
          className="pt-16 pb-14 text-center border-b border-[#C9A84C]/12"
        >
          <p className="text-[#C9A84C]/70 text-[10px] font-semibold tracking-[0.4em] uppercase mb-5 font-mono">
            Devise · Fitenindrazan&apos;ny Oniversite
          </p>
          <p
            lang="mg"
            className="font-serif italic text-white text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-tight"
          >
            « {university.devise.malgache} »
          </p>
          <p className="mt-4 text-white/45 text-sm tracking-wide">
            « {university.devise.français} »
          </p>
        </motion.div>

        {/* Main grid — 12 cols at lg: brand(4) · université(2) · formations(3) · services(3) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14">
          {/* Brand column — 4 cols */}
          <motion.div
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0}
            variants={footerColumnVariants}
            className="sm:col-span-2 lg:col-span-4"
          >
            <Link
              href={ROUTES.HOME}
              className="inline-flex items-center gap-3 mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200] rounded-sm"
            >
              <Image
                src="/assets/logos/LOGO-ANDROY.png"
                alt="Université Anjombakilala"
                width={56}
                height={56}
                className="object-contain"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-[#C9A84C] text-[10px] font-semibold tracking-[0.3em] uppercase font-mono">
                  Université
                </span>
                <span className="text-white font-semibold text-base">
                  Anjombakilala
                </span>
                <span
                  lang="mg"
                  className="text-white/40 text-[11px] mt-0.5 italic"
                >
                  {university.nomMalgache}
                </span>
              </span>
            </Link>

            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-sm">
              <span className="text-white/85">{university.signification}.</span>{" "}
              Université publique fondée en {university.fondation} au cœur de la
              région Androy, Madagascar.
            </p>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/[0.04] px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase text-[#C9A84C]/85 font-mono">
                <span className="inline-block h-1 w-1 rounded-full bg-[#C9A84C]" />
                Publique
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase text-white/60 font-mono tabular-nums">
                {university.etudiants.toLocaleString("fr-FR")}+ étudiants
              </span>
            </div>

            {/* Compact contact block */}
            <ul className="flex flex-col gap-3 text-sm text-white/60 mb-5">
              <li className="flex gap-3">
                <MapPin
                  size={14}
                  className="text-[#C9A84C] shrink-0 mt-0.5"
                  aria-hidden
                />
                <span className="leading-relaxed">
                  {university.localisation.ville}, Région{" "}
                  {university.localisation.region}, {university.localisation.pays}
                </span>
              </li>
              <li>
                <a
                  href={`https://${university.siteWeb}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-[#C9A84C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200] rounded-sm"
                >
                  <Globe
                    size={14}
                    className="text-[#C9A84C] shrink-0"
                    aria-hidden
                  />
                  <span className="break-all">{university.siteWeb}</span>
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                    aria-hidden
                  />
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@univ-anjombakilala.com"
                  className="group inline-flex items-center gap-2.5 hover:text-[#C9A84C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200] rounded-sm"
                >
                  <Mail
                    size={14}
                    className="text-[#C9A84C] shrink-0"
                    aria-hidden
                  />
                  <span>contact@univ-anjombakilala.com</span>
                </a>
              </li>
            </ul>

            <p className="text-white/35 text-[11px] leading-relaxed max-w-sm">
              <span className="text-[#C9A84C]/70 font-mono tracking-[0.18em] uppercase">
                En partenariat ·{" "}
              </span>
              {university.universitePartenaires.join(" · ")}
            </p>
          </motion.div>

          {/* L'Université — 2 cols */}
          <motion.nav
            aria-label="L'Université"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
            variants={footerColumnVariants}
            className="sm:col-span-1 lg:col-span-2"
          >
            <FooterHeading>L&apos;Université</FooterHeading>
            <ul className="flex flex-col gap-3">
              {links.universite.map(({ href, label }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Formations — 3 cols */}
          <motion.nav
            aria-label="Formations"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={2}
            variants={footerColumnVariants}
            className="sm:col-span-1 lg:col-span-3"
          >
            <FooterHeading>Formations · Fampianarana</FooterHeading>
            <ul className="flex flex-col gap-3">
              {links.formation.map(({ href, label }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Vie & Services — 3 cols */}
          <motion.nav
            aria-label="Vie & Services"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={3}
            variants={footerColumnVariants}
            className="sm:col-span-2 lg:col-span-3"
          >
            <FooterHeading>Vie &amp; Services</FooterHeading>
            <ul className="flex flex-col gap-3">
              {links.services.map(({ href, label }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>

        {/* Tutelle strip */}
        <div className="border-t border-white/[0.06] py-6 text-center">
          <p className="text-[11px] text-white/40 tracking-wide">
            Sous tutelle du{" "}
            <span className="text-white/70">{university.tutelleMinistere}</span>{" "}
            · République de Madagascar
          </p>
        </div>

        {/* Bottom bar — copyright + legal */}
        <div className="border-t border-white/[0.05] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/35">
          <p className="tabular-nums">
            © {year} Université Anjombakilala — Ambovombe, Androy, Madagascar.
            Tous droits réservés.
          </p>

          <nav
            aria-label="Informations légales"
            className="flex items-center gap-5 flex-wrap justify-center"
          >
            <FooterLegalLink href={ROUTES.MENTIONS_LEGALES}>
              Mentions légales
            </FooterLegalLink>
            <span aria-hidden className="text-white/15">
              ·
            </span>
            <FooterLegalLink href={ROUTES.CONFIDENTIALITE}>
              Confidentialité
            </FooterLegalLink>
            <span
              aria-hidden
              className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#C9A84C]/70"
            />
            <span className="tracking-[0.15em] uppercase font-mono tabular-nums hidden sm:inline">
              Oniversiten&apos;Androy · Est. {university.fondation}
            </span>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[#C9A84C] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5 font-mono">
      {children}
    </h3>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-start text-sm text-white/60 hover:text-[#C9A84C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200] rounded-sm"
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-[#C9A84C] transition-[width] duration-300 ease-out group-hover:w-full"
        />
      </span>
    </Link>
  )
}

function FooterLegalLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="group text-white/50 hover:text-[#C9A84C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200] rounded-sm"
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-[#C9A84C] transition-[width] duration-300 ease-out group-hover:w-full"
        />
      </span>
    </Link>
  )
}
