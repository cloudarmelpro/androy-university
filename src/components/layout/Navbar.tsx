"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { ArrowUpRight, MapPin, X } from "lucide-react"
import { ROUTES } from "@/lib/constants/routes"
import {
  navigationVariants,
  navigationLogoVariants,
  navigationLinkVariants,
  navigationButtonVariants,
  navigationContainerVariants,
  mobileMenuVariants,
  mobileMenuItemVariants,
  mobileMenuContainerVariants,
} from "@/lib/motion"

const NAV_LIST = [
  { id: 1, name: "Accueil",       link: ROUTES.HOME },
  { id: 2, name: "L'Université",  link: ROUTES.UNIVERSITE },
  { id: 3, name: "Formation",     link: ROUTES.FORMATION },
  { id: 4, name: "Vie Étudiante", link: ROUTES.VIE_ETUDIANTE },
  { id: 5, name: "Contact",       link: ROUTES.CONTACT },
] as const

export function Navbar() {
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [lastPathname, setLastPathname] = useState(pathname)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 80)
    handleResize()
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
      return () => { document.body.style.overflow = "" }
    }
  }, [isMenuOpen])

  const isActive = (link: string) =>
    link === ROUTES.HOME ? pathname === "/" : pathname === link || pathname.startsWith(link + "/")

  const containerHeight = isMobile ? "72px" : isTablet ? "78px" : "88px"
  const containerPadding = isMobile ? "8px" : isTablet ? "10px" : "12px"

  const navWidth = isMobile
    ? "100%"
    : isTablet
      ? (isScrolled ? "90%" : "100%")
      : (isScrolled ? "760px" : "100%")

  const navHeight = isMobile ? "56px" : isTablet ? "58px" : "64px"
  const navPadding = isMobile ? "6px 8px" : isTablet ? "6px 10px" : "6px 8px 6px 14px"

  const logoBox = isMobile || isTablet
    ? (isScrolled ? "28px" : "32px")
    : (isScrolled ? "30px" : "34px")
  const logoTitle = isMobile || isTablet
    ? (isScrolled ? "15px" : "16px")
    : (isScrolled ? "15px" : "17px")
  const logoGap = isScrolled ? "8px" : "10px"

  const linkFontSize = isTablet
    ? (isScrolled ? "11px" : "12px")
    : (isScrolled ? "12px" : "13px")

  const ctaHeight = isTablet
    ? (isScrolled ? "32px" : "36px")
    : (isScrolled ? "36px" : "40px")
  const ctaCirclePx = isTablet
    ? (isScrolled ? 26 : 28)
    : (isScrolled ? 28 : 32)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-[#C9A84C] focus:text-black focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-semibold focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C]"
      >
        Aller au contenu
      </a>

      <motion.div
        variants={prefersReducedMotion ? undefined : navigationVariants}
        initial={prefersReducedMotion ? undefined : "hidden"}
        animate={prefersReducedMotion ? undefined : "visible"}
        className="fixed top-0 inset-x-0 z-50 w-full"
        style={{ height: containerHeight, padding: containerPadding }}
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-6 h-full flex items-center justify-center">
          <motion.header
            variants={prefersReducedMotion ? undefined : navigationVariants}
            className="flex items-center justify-center rounded-full backdrop-blur-md border"
            style={{
              width: navWidth,
              height: navHeight,
              padding: navPadding,
              background: isScrolled ? "rgba(13, 5, 0, 0.92)" : "rgba(13, 5, 0, 0.78)",
              borderColor: isScrolled ? "rgba(201, 168, 76, 0.35)" : "rgba(201, 168, 76, 0.2)",
              boxShadow: "0 12px 36px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
              transition: "width 400ms cubic-bezier(0.32, 0.72, 0, 1), background 300ms ease, border-color 300ms ease",
            }}
          >
            <nav
              aria-label="Navigation principale"
              className="w-full h-full flex items-center justify-between gap-4"
            >
              {/* Brand */}
              <Link
                href={ROUTES.HOME}
                aria-label="Université Anjombakilala — accueil"
                className="shrink-0 rounded-full focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0500]"
              >
                <motion.div
                  variants={navigationLogoVariants}
                  className="flex items-center shrink-0"
                  style={{ gap: logoGap }}
                >
                  <div
                    className="relative shrink-0 rounded-full overflow-hidden ring-1 ring-[#C9A84C]/30"
                    style={{ height: logoBox, width: logoBox }}
                  >
                    <Image
                      src="/assets/logos/LOGO-ANDROY.png"
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <span
                    className="hidden sm:block text-white font-bold tracking-tight"
                    style={{ fontSize: logoTitle, lineHeight: 1, transition: "font-size 260ms ease" }}
                  >
                    Anjombakilala
                  </span>
                </motion.div>
              </Link>

              {/* Desktop links */}
              {!isMobile && (
                <motion.div
                  variants={navigationContainerVariants}
                  initial={prefersReducedMotion ? undefined : "hidden"}
                  animate={prefersReducedMotion ? undefined : "visible"}
                  className="flex items-center shrink-0"
                  style={{ gap: isTablet ? "12px" : "16px" }}
                >
                  <motion.ul
                    variants={navigationContainerVariants}
                    className="flex items-center"
                    style={{ gap: isTablet ? "8px" : "12px" }}
                  >
                    {NAV_LIST.map((item) => {
                      const active = isActive(item.link)
                      return (
                        <motion.li key={item.id} variants={navigationLinkVariants}>
                          <Link
                            href={item.link}
                            aria-current={active ? "page" : undefined}
                            className={[
                              "relative inline-flex items-center font-medium whitespace-nowrap",
                              "transition-[color] duration-200 focus:outline-none",
                              "focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0500] rounded-full px-0.5",
                              active ? "text-[#C9A84C]" : "text-white/60 hover:text-white",
                            ].join(" ")}
                            style={{ fontSize: linkFontSize, transition: "font-size 260ms ease, color 200ms ease" }}
                          >
                            {item.name}
                          </Link>
                        </motion.li>
                      )
                    })}
                  </motion.ul>

                  <motion.div variants={navigationButtonVariants} className="flex items-center">
                    <Link
                      href={ROUTES.ADMISSIONS}
                      aria-label="Candidater"
                      className={[
                        "group inline-flex items-center gap-2 rounded-full font-semibold bg-white text-[#0D0500]",
                        "hover:bg-white/95 transition-colors duration-200",
                        "shadow-[0_8px_24px_-10px_rgba(0,0,0,0.7)]",
                        "focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0500]",
                      ].join(" ")}
                      style={{
                        fontSize: linkFontSize,
                        height: ctaHeight,
                        paddingLeft: "14px",
                        paddingRight: "4px",
                        transition: "font-size 260ms ease, height 260ms ease, background-color 200ms ease",
                      }}
                    >
                      <span className="tracking-tight">Candidater</span>
                      <span
                        aria-hidden
                        className="inline-flex items-center justify-center rounded-full bg-[#C9A84C] group-hover:bg-[#D9B85C] transition-colors duration-200"
                        style={{ height: ctaCirclePx, width: ctaCirclePx }}
                      >
                        <ArrowUpRight
                          size={13}
                          className="text-[#0D0500] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                        />
                      </span>
                    </Link>
                  </motion.div>
                </motion.div>
              )}

              {/* Mobile hamburger — 44x44 WCAG touch target */}
              {isMobile && (
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(true)}
                  aria-label="Ouvrir le menu de navigation"
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-menu"
                  className="flex items-center justify-center w-11 h-11 rounded-full focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C]"
                >
                  <div className="flex flex-col justify-center items-center gap-[5px]">
                    <span className="w-[20px] h-[1.5px] bg-white/80 rounded-full" />
                    <span className="w-[20px] h-[1.5px] bg-[#C9A84C] rounded-full" />
                    <span className="w-[14px] h-[1.5px] bg-white/80 rounded-full" />
                  </div>
                </button>
              )}
            </nav>
          </motion.header>
        </div>
      </motion.div>

      {/* Mobile menu sheet */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-60"
            style={{
              background: "rgba(13, 5, 0, 0.78)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            onClick={() => setIsMenuOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            id="mobile-menu"
          >
            <motion.aside
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute top-4 left-4 right-4 rounded-[24px] p-6 shadow-2xl border overflow-hidden"
              style={{
                background: "rgba(13, 5, 0, 0.97)",
                borderColor: "rgba(201, 168, 76, 0.24)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gold bloom top */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[200px] opacity-[0.12] mix-blend-screen"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 80% at 50% 0%, #C9A84C 0%, transparent 65%)",
                }}
              />

              {/* Eyebrow + close */}
              <div className="relative flex items-center justify-between mb-6">
                <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono">
                  <span className="text-[#C9A84C]/60">[</span>
                  Menu
                  <span className="text-white/30">·</span>
                  <span lang="mg">Sokajy</span>
                  <span className="text-[#C9A84C]/60">]</span>
                </p>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className="text-white/60 hover:text-white w-11 h-11 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C]"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>

              {/* Sheet brand row */}
              <div className="relative flex items-center gap-3 pb-6 mb-5 border-b border-white/10">
                <div className="h-11 w-11 rounded-full overflow-hidden ring-1 ring-[#C9A84C]/35 shrink-0">
                  <Image
                    src="/assets/logos/LOGO-ANDROY.png"
                    alt=""
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col leading-tight min-w-0">
                  <span className="text-white font-bold text-[16px] tracking-tight">
                    Anjombakilala
                  </span>
                  <span
                    lang="mg"
                    className="font-serif italic text-white/55 text-[12px] mt-0.5"
                  >
                    Oniversiten&apos;Androy
                  </span>
                </div>
              </div>

              {/* Nav links */}
              <motion.ul
                variants={mobileMenuContainerVariants}
                initial="hidden"
                animate="visible"
                className="relative flex flex-col mb-6"
              >
                {NAV_LIST.map((item, i) => {
                  const active = isActive(item.link)
                  const num = String(i + 1).padStart(2, "0")
                  return (
                    <motion.li key={item.id} variants={mobileMenuItemVariants}>
                      <Link
                        href={item.link}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        className={[
                          "group flex items-center justify-between py-4 border-b border-white/8",
                          "transition-colors duration-200",
                          active ? "text-[#C9A84C]" : "text-white hover:text-[#C9A84C]",
                        ].join(" ")}
                      >
                        <span className="flex items-center gap-4">
                          <span
                            aria-hidden
                            className={[
                              "font-mono text-[10px] tracking-[0.3em] tabular-nums",
                              active ? "text-[#C9A84C]/80" : "text-white/35",
                            ].join(" ")}
                          >
                            {num}
                          </span>
                          <span className="text-[17px] font-semibold tracking-tight">
                            {item.name}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={[
                            "inline-flex items-center justify-center h-8 w-8 rounded-full transition-colors duration-200",
                            active
                              ? "bg-[#C9A84C] text-[#0D0500]"
                              : "bg-white/5 text-white/50 group-hover:bg-[#C9A84C] group-hover:text-[#0D0500]",
                          ].join(" ")}
                        >
                          <ArrowUpRight size={13} />
                        </span>
                      </Link>
                    </motion.li>
                  )
                })}
              </motion.ul>

              {/* Actions */}
              <motion.div variants={mobileMenuItemVariants} className="relative flex gap-3">
                <Link
                  href={ROUTES.CONTACT}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 inline-flex items-center justify-center h-[44px] rounded-full border border-[#C9A84C]/45 text-white hover:border-[#C9A84C] hover:text-[#C9A84C] font-semibold text-[13px] transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C]"
                >
                  Contact
                </Link>
                <Link
                  href={ROUTES.ADMISSIONS}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex-1 inline-flex items-center justify-center gap-2 h-[44px] rounded-full bg-white hover:bg-white/95 text-[#0D0500] font-semibold text-[13px] transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0500] pl-4 pr-1.5"
                >
                  <span className="tracking-tight">Candidater</span>
                  <span
                    aria-hidden
                    className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#C9A84C] group-hover:bg-[#D9B85C] transition-colors duration-200"
                  >
                    <ArrowUpRight size={13} className="text-[#0D0500]" />
                  </span>
                </Link>
              </motion.div>

              {/* Devise footer */}
              <motion.div
                variants={mobileMenuItemVariants}
                className="relative mt-6 pt-5 border-t border-white/8 flex items-center justify-between text-[11px]"
              >
                <span className="flex items-center gap-1.5 text-white/50">
                  <MapPin size={12} className="text-[#C9A84C]" aria-hidden />
                  Ambovombe Androy · MG
                </span>
                <span lang="mg" className="font-serif italic text-white/50">
                  « Milofo hosoa toñontoño »
                </span>
              </motion.div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
