import type { Metadata } from "next"
import { RechercheSection } from "@/modules/recherche/components"

export const metadata: Metadata = {
  title: "Recherche",
  description:
    "Axes de recherche, projets et partenariats de l'Université Anjombakilala — biodiversité Androy, santé publique du Grand Sud, patrimoines Antandroy.",
}

export default function RecherchePage() {
  return <RechercheSection />
}
