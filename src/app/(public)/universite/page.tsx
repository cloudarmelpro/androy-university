import type { Metadata } from "next"
import {
  HistoriqueSection,
  ChiffresSection,
  PresidentSection,
  OrganigrammeSection,
  PartenairesSection,
} from "@/modules/universite/components"

export const metadata: Metadata = {
  title: "L'Université",
  description:
    "Découvrez l'Université Anjombakilala — son histoire, ses chiffres clés, sa présidence, son organigramme et ses partenaires institutionnels.",
}

export default function UniversitePage() {
  return (
    <>
      <HistoriqueSection />
      <ChiffresSection />
      <PresidentSection />
      <OrganigrammeSection />
      <PartenairesSection />
    </>
  )
}
