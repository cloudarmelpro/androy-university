import type { Metadata } from "next"
import { LegalSection, type LegalBlock } from "@/modules/legal/components"
import { APP_CONFIG } from "@/lib/constants/config"
import { university } from "@/data/university"

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de l'Université Anjombakilala — éditeur, hébergement, propriété intellectuelle, responsabilité, droit applicable.",
}

const blocks: LegalBlock[] = [
  {
    id: "editeur",
    titre: "Éditeur du site",
    paragraphes: [
      `Le présent site internet ${APP_CONFIG.url} est édité par l'${university.nom} (${university.nomMalgache}), établissement public d'enseignement supérieur placé sous la tutelle du ${university.tutelleMinistere}.`,
      `Siège : ${university.localisation.ville}, région ${university.localisation.region}, ${university.localisation.pays}. Directeur de la publication : ${university.president}, Président de l'Université.`,
      `Courriel de contact : ${APP_CONFIG.email}.`,
    ],
  },
  {
    id: "hebergeur",
    titre: "Hébergement",
    paragraphes: [
      "Le site est hébergé par un prestataire tiers. Les coordonnées de l'hébergeur peuvent être communiquées sur simple demande écrite adressée au directeur de la publication.",
    ],
  },
  {
    id: "propriete",
    titre: "Propriété intellectuelle",
    paragraphes: [
      "L'ensemble des contenus publiés sur ce site (textes, images, logos, vidéos, graphismes, architecture éditoriale) est la propriété exclusive de l'Université Anjombakilala ou de ses partenaires, et protégé par les législations nationales et internationales relatives à la propriété intellectuelle.",
      "Toute reproduction, représentation, adaptation ou exploitation, totale ou partielle, des contenus du site, par quelque procédé que ce soit, sans l'autorisation écrite préalable de l'Université, est strictement interdite et constituerait une contrefaçon.",
    ],
  },
  {
    id: "liens",
    titre: "Liens hypertextes",
    paragraphes: [
      "Le site peut contenir des liens vers des sites tiers. L'Université Anjombakilala n'exerce aucun contrôle sur le contenu de ces sites et décline toute responsabilité quant à leur contenu, leur disponibilité ou l'usage qui peut en être fait.",
      "Tout lien pointant vers le présent site doit faire l'objet d'une autorisation écrite préalable, sauf à respecter un usage loyal et conforme à la mission institutionnelle de l'Université.",
    ],
  },
  {
    id: "responsabilite",
    titre: "Responsabilité",
    paragraphes: [
      "Les informations publiées sur ce site sont fournies à titre informatif. L'Université s'efforce d'en assurer l'exactitude et la mise à jour mais ne saurait être tenue responsable des omissions, inexactitudes ou défaillances techniques qui pourraient survenir.",
      "Les informations contractuelles relatives aux inscriptions, diplômes et procédures administratives font foi dans leur version officielle disponible auprès des services compétents de l'Université.",
    ],
  },
  {
    id: "droit",
    titre: "Droit applicable & juridiction",
    paragraphes: [
      "Les présentes mentions légales sont régies par le droit malagasy. Tout litige relatif à l'utilisation du site relèvera de la compétence exclusive des juridictions malagasy, sous réserve des règles de compétence d'ordre public.",
    ],
  },
  {
    id: "contact",
    titre: "Contact",
    paragraphes: [
      `Pour toute question relative aux présentes mentions ou au fonctionnement du site, vous pouvez contacter l'Université par courriel à ${APP_CONFIG.email} ou par courrier adressé au siège à ${university.localisation.ville}, ${university.localisation.pays}.`,
    ],
  },
]

export default function MentionsLegalesPage() {
  const maj = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
  return (
    <LegalSection
      eyebrow="Mentions légales"
      eyebrowMalgache="Fepetra ara-dalàna"
      titre={
        <>
          Informations{" "}
          <span className="relative inline-block">
            légales
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[8px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
        </>
      }
      lead="Les mentions légales ci-dessous précisent l'éditeur du site, l'hébergement, la propriété intellectuelle, les responsabilités et le droit applicable à l'ensemble des contenus publiés sur ce site internet institutionnel."
      majDate={maj}
      blocks={blocks}
    />
  )
}
