import type { Metadata } from "next"
import { AdmissionsSection } from "@/modules/admissions/components"

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Candidatures à l'Université Anjombakilala pour l'année académique 2026–2027. Calendrier, dossier, frais, bourses et niveaux accueillis.",
}

export default function AdmissionsPage() {
  return <AdmissionsSection />
}
