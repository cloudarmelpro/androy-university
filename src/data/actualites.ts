// Données actualités — Université Anjombakilala

export type Categorie =
  | "Institution"
  | "Académique"
  | "Recherche"
  | "Culture"
  | "Partenariat"
  | "Vie étudiante"

export type Actualite = {
  id: string
  date: string // ISO
  categorie: Categorie
  titre: string
  lead: string
  image?: string
  href?: string
}

export const actualites: Actualite[] = [
  {
    id: "rentree-2025",
    date: "2025-10-06",
    categorie: "Institution",
    titre: "Rentrée solennelle de la première promotion",
    lead:
      "L'Université Anjombakilala a ouvert ses portes avec plus de 1 600 étudiants répartis sur six domaines. Cérémonie présidée par le Dr NOFISOA MAMPITOHY Jonary Tolérant en présence de la tutelle ministérielle.",
    image: "/assets/evenements/presentation-domaines.jpeg",
  },
  {
    id: "signature-convention-toliara",
    date: "2025-11-14",
    categorie: "Partenariat",
    titre: "Signature de convention avec l'Université de Toliara",
    lead:
      "Accord-cadre pour la mobilité étudiante, la codirection de thèses et le partage de plateformes de recherche sur le Grand Sud.",
    image: "/assets/evenements/signature-convention.jpeg",
  },
  {
    id: "journee-culturelle-antandroy",
    date: "2026-02-21",
    categorie: "Culture",
    titre: "Première Journée culturelle Antandroy",
    lead:
      "Une journée dédiée au patrimoine vivant de la région Androy : danses, langues, récits oraux, métiers du lignage. Ouverte au public et aux familles.",
    image: "/assets/evenements/journee-culturelle-01.jpeg",
  },
  {
    id: "remise-diplomes-pionniers",
    date: "2026-07-18",
    categorie: "Académique",
    titre: "Remise de diplômes — cohorte pionnière",
    lead:
      "La première promotion de diplômés reçoit officiellement ses parchemins en présence du président de l'université et des autorités régionales.",
    image: "/assets/evenements/remise-diplome.jpeg",
  },
  {
    id: "projet-biodiversite-androy",
    date: "2026-03-08",
    categorie: "Recherche",
    titre: "Lancement du programme « Biodiversité Androy »",
    lead:
      "Un programme de recherche pluriannuel sur les espèces endémiques et la conservation des écosystèmes arides du Sud malagasy.",
  },
  {
    id: "marche-universitaire",
    date: "2026-04-10",
    categorie: "Vie étudiante",
    titre: "Marche universitaire pour la paix et l'éducation",
    lead:
      "Plus de 2 000 étudiants ont défilé dans les rues d'Ambovombe aux côtés du président de l'université, pour défendre l'accès à l'éducation dans le Grand Sud.",
    image: "/assets/evenements/marche-universitaire.jpeg",
  },
  {
    id: "cours-magistral-inaugural",
    date: "2025-10-13",
    categorie: "Académique",
    titre: "Cours magistral inaugural — Civilisations Malagasy",
    lead:
      "Leçon inaugurale donnée par le professeur invité de l'Université d'Antananarivo, devant un amphithéâtre comble.",
    image: "/assets/evenements/cours-magistral.jpeg",
  },
  {
    id: "cérémonie-traditionnelle",
    date: "2025-10-04",
    categorie: "Culture",
    titre: "Cérémonie traditionnelle d'ouverture (Tsodrano)",
    lead:
      "Bénédiction des anciens et consécration du campus selon la tradition Antandroy, en préambule à la rentrée officielle.",
    image: "/assets/evenements/ceremonie-traditionnelle.jpeg",
  },
]
