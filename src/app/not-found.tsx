import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ROUTES } from "@/lib/constants/routes"

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative min-h-screen bg-[#080200] flex flex-col items-center justify-center px-4 text-center overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.10] mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 0%, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative w-14 h-14 mb-10 opacity-80">
        <Image
          src="/assets/logos/LOGO-ANDROY.png"
          alt="Université Anjombakilala"
          fill
          className="object-contain"
        />
      </div>

      <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/85 font-mono mb-8">
        <span className="text-[#C9A84C]/60">[</span>
        Erreur 404
        <span className="text-white/30">·</span>
        <span lang="mg">Tsy hita</span>
        <span className="text-[#C9A84C]/60">]</span>
      </p>

      <h1
        className="text-white font-bold tracking-[-0.03em] leading-[1] mb-6 max-w-3xl"
        style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
      >
        Page{" "}
        <span className="relative inline-block">
          introuvable
          <span
            aria-hidden
            className="absolute inset-x-0 -bottom-1 h-[10px] bg-[#C9A84C]/25 -z-10"
          />
        </span>
        <span className="text-[#C9A84C]">.</span>
      </h1>

      <p className="text-white/60 text-[14px] lg:text-[15px] leading-[1.75] max-w-md mb-12">
        La page demandée n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil pour continuer la visite.
      </p>

      <Link
        href={ROUTES.HOME}
        className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-white/95 text-[#0D0500] font-semibold pl-6 pr-1.5 h-[48px] shadow-[0_14px_40px_-12px_rgba(0,0,0,0.7)] transition-colors duration-200 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080200]"
      >
        <span className="text-[13px] tracking-tight">Retour à l&apos;accueil</span>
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

      <p
        lang="mg"
        className="font-serif italic text-white/35 text-[13px] mt-16"
      >
        « Milofo hosoa toñontoño »
      </p>
    </main>
  )
}
