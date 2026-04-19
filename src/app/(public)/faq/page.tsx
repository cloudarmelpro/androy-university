import type { Metadata } from "next"
import { FaqSection } from "@/modules/faq/components"

export const metadata: Metadata = {
  title: "Foire aux questions",
  description:
    "Questions fréquentes sur les admissions, les bourses, la vie sur le campus et la scolarité à l'Université Anjombakilala.",
}

export default function FaqPage() {
  return <FaqSection />
}
