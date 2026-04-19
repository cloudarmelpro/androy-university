import type { Metadata } from "next"
import { ActualitesSection } from "@/modules/actualites/components"

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Actualités, communiqués et moments de la vie de l'Université Anjombakilala — institution, académique, recherche et culture Antandroy.",
}

export default function ActualitesPage() {
  return <ActualitesSection />
}
