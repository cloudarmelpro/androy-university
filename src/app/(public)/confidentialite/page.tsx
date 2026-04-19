import type { Metadata } from "next"
import { LegalSection, type LegalBlock } from "@/modules/legal/components"
import { APP_CONFIG } from "@/lib/constants/config"
import { university } from "@/data/university"

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de l'Université Anjombakilala — données personnelles, finalités, base légale, cookies, droits des utilisateurs.",
}

const blocks: LegalBlock[] = [
  {
    id: "responsable",
    titre: "Responsable du traitement",
    paragraphes: [
      `Le responsable du traitement des données personnelles collectées sur ce site est l'${university.nom} (${university.nomMalgache}), dont le siège est situé à ${university.localisation.ville}, région ${university.localisation.region}, ${university.localisation.pays}.`,
      `Président de l'Université et directeur de la publication : ${university.president}. Pour toute question relative à la protection des données, un courriel peut être adressé à ${APP_CONFIG.email}.`,
    ],
  },
  {
    id: "donnees",
    titre: "Données collectées",
    paragraphes: [
      "L'Université collecte uniquement les données strictement nécessaires au fonctionnement du site et à la mission institutionnelle de l'établissement. Les données concernées sont notamment : nom, prénom, adresse électronique, numéro de téléphone, objet et contenu du message lorsque vous utilisez le formulaire de contact.",
      "Dans le cadre des procédures académiques (admissions, inscriptions, bourses), des données complémentaires peuvent être recueillies via des formulaires officiels distincts, soumis à leurs propres mentions d'information.",
    ],
  },
  {
    id: "finalites",
    titre: "Finalités du traitement",
    paragraphes: [
      "Les données personnelles collectées sur ce site sont traitées pour répondre aux demandes d'information, assurer la gestion de la relation avec les usagers, informer sur les actualités, formations et événements de l'Université, et améliorer la qualité du service rendu.",
      "En aucun cas ces données ne sont utilisées à des fins de prospection commerciale ni cédées à des tiers à des fins marchandes.",
    ],
  },
  {
    id: "base-legale",
    titre: "Base légale",
    paragraphes: [
      "Le traitement des données personnelles repose, selon les cas, sur le consentement explicite de la personne concernée (formulaire de contact, inscription à la lettre d'information), sur l'exécution d'une mission d'intérêt public confiée à l'Université, ou sur le respect d'une obligation légale.",
    ],
  },
  {
    id: "destinataires",
    titre: "Destinataires",
    paragraphes: [
      "Les données collectées sont destinées exclusivement aux services compétents de l'Université Anjombakilala (secrétariat de la présidence, scolarité, service communication, direction des systèmes d'information).",
      "Aucune donnée n'est transférée à des tiers, à l'exception d'éventuels prestataires techniques (hébergement, messagerie) agissant sous notre responsabilité et dans le respect de la confidentialité.",
    ],
  },
  {
    id: "duree",
    titre: "Durée de conservation",
    paragraphes: [
      "Les données issues du formulaire de contact sont conservées pendant une durée maximale de trois (3) ans à compter du dernier échange, puis supprimées ou archivées selon les règles applicables aux établissements publics d'enseignement supérieur.",
      "Les données académiques font l'objet de durées de conservation spécifiques, définies par la réglementation et les référentiels internes.",
    ],
  },
  {
    id: "droits",
    titre: "Droits des personnes",
    paragraphes: [
      "Conformément aux dispositions applicables à la protection des données personnelles à Madagascar, chaque personne dispose d'un droit d'accès, de rectification, d'effacement, d'opposition et de limitation du traitement concernant ses propres données.",
      `Ces droits peuvent être exercés par courriel adressé à ${APP_CONFIG.email} ou par courrier au siège de l'Université, accompagné de toute pièce permettant de justifier de l'identité du demandeur.`,
    ],
  },
  {
    id: "cookies",
    titre: "Cookies & mesure d'audience",
    paragraphes: [
      "Ce site utilise un nombre limité de cookies techniques nécessaires à son fonctionnement (préférences d'affichage, sécurité). Ces cookies ne nécessitent pas de consentement préalable.",
      "Aucun cookie publicitaire ni traceur tiers à visée commerciale n'est déposé sur le poste de l'utilisateur. Si un dispositif de mesure d'audience anonyme est mis en place ultérieurement, l'information sera actualisée dans la présente politique.",
    ],
  },
  {
    id: "securite",
    titre: "Sécurité",
    paragraphes: [
      "L'Université met en œuvre les mesures techniques et organisationnelles appropriées pour préserver la confidentialité, l'intégrité et la disponibilité des données personnelles, et prévenir tout accès non autorisé, altération ou divulgation.",
    ],
  },
  {
    id: "contact-dpo",
    titre: "Contact",
    paragraphes: [
      `Pour toute question relative à la protection des données personnelles ou à l'exercice de vos droits, vous pouvez contacter l'Université Anjombakilala par courriel à ${APP_CONFIG.email} ou par courrier adressé au siège à ${university.localisation.ville}, ${university.localisation.pays}.`,
    ],
  },
]

export default function ConfidentialitePage() {
  const maj = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
  return (
    <LegalSection
      eyebrow="Confidentialité"
      eyebrowMalgache="Fiarovana ny mombamomba"
      titre={
        <>
          Politique de{" "}
          <span className="relative inline-block">
            confidentialité
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[8px] bg-[#C9A84C]/25 -z-10"
            />
          </span>
        </>
      }
      lead="La présente politique précise la manière dont l'Université Anjombakilala collecte, utilise et protège les données personnelles des visiteurs, candidats, étudiants et partenaires qui interagissent avec le site institutionnel."
      majDate={maj}
      blocks={blocks}
    />
  )
}
