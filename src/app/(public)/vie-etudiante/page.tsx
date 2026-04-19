import type { Metadata } from "next"
import { VieEtudianteHeroSection, GaleriePleineSection } from "@/modules/vie-etudiante/components"

export const metadata: Metadata = {
  title: "Vie étudiante",
  description:
    "Découvrez la vie sur le campus de l'Université Anjombakilala — galerie photos, événements culturels et académiques.",
}

export default function VieEtudiantePage() {
  return (
    <>
      <VieEtudianteHeroSection />
      <GaleriePleineSection />
    </>
  )
}
