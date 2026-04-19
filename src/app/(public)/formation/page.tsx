import type { Metadata } from "next"
import { FormationHeroSection, DomainesListSection } from "@/modules/formation/components"

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Explorez les 6 domaines et 27 mentions de l'Université Anjombakilala — sciences exactes, lettres, santé, ingénierie, éducation et sciences sociales.",
}

export default function FormationPage() {
  return (
    <>
      <FormationHeroSection />
      <DomainesListSection />
    </>
  )
}
