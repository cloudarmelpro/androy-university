import type { Metadata } from "next"
import { ViePratiqueSection } from "@/modules/vie-pratique/components"

export const metadata: Metadata = {
  title: "Vie pratique",
  description:
    "Logement, restauration, transport, bibliothèque, santé et services numériques — tous les services pratiques du campus d'Ambovombe.",
}

export default function ViePratiquePage() {
  return <ViePratiqueSection />
}
