import type { Metadata } from "next"
import { CalendrierSection } from "@/modules/calendrier/components"

export const metadata: Metadata = {
  title: "Calendrier académique",
  description:
    "Calendrier universitaire 2026–2027 de l'Université Anjombakilala — rentrée, semestres, examens, vacances et cérémonies officielles.",
}

export default function CalendrierPage() {
  return <CalendrierSection />
}
