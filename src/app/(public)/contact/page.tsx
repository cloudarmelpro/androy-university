import type { Metadata } from "next"
import { ContactInfoSection } from "@/modules/contact/components"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'Université Anjombakilala pour toute information sur les inscriptions, les formations et la vie sur le campus.",
}

export default function ContactPage() {
  return <ContactInfoSection />
}
