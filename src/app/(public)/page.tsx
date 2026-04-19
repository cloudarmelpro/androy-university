import type { Metadata } from "next"
import {
  HeroSection,
  AboutSection,
  DomainesSection,
  GalerieSection,
  CtaSection,
} from "@/modules/home/components"

export const metadata: Metadata = {
  title: "Accueil",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <DomainesSection />
      <GalerieSection />
      <CtaSection />
    </>
  )
}
