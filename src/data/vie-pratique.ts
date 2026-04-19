// Services pratiques — Université Anjombakilala

export type Service = {
  id: string
  icone: "home" | "utensils" | "bus" | "book" | "heart" | "wifi" | "sports"
  titre: string
  titreMalgache?: string
  lead: string
  details: string[]
  contact?: string
}

export const viePratique: Service[] = [
  {
    id: "logement",
    icone: "home",
    titre: "Logement étudiant",
    titreMalgache: "Trano fonenana",
    lead:
      "Résidences universitaires conventionnées à proximité immédiate du campus d'Ambovombe, avec tarif modéré et priorité aux boursiers.",
    details: [
      "3 résidences · capacité totale 420 places",
      "Chambre partagée à partir de 45 000 Ar / mois",
      "Priorité : étudiants hors région Androy et boursiers",
      "Demande de logement à déposer avant le 30 septembre",
    ],
    contact: "logement@univ-anjombakilala.com",
  },
  {
    id: "restauration",
    icone: "utensils",
    titre: "Restauration universitaire",
    titreMalgache: "Sakafo",
    lead:
      "Deux restaurants universitaires servent des repas équilibrés à prix étudiant, avec une offre végétarienne et un coin café.",
    details: [
      "Ticket-repas à 1 500 Ar (plat + riz + accompagnement)",
      "Service midi et soir du lundi au samedi",
      "Coin café · cyber · espace détente",
      "Paiement carte étudiante rechargeable",
    ],
    contact: "restauration@univ-anjombakilala.com",
  },
  {
    id: "transport",
    icone: "bus",
    titre: "Transport",
    lead:
      "Navettes universitaires gratuites entre les quartiers résidentiels et le campus, plus une convention avec les coopératives de transport locales.",
    details: [
      "3 lignes de navettes · fréquence 20 min en période de cours",
      "Tarif réduit sur présentation de la carte étudiante",
      "Convention vélos : location mensuelle à 10 000 Ar",
    ],
  },
  {
    id: "bibliotheque",
    icone: "book",
    titre: "Bibliothèque universitaire",
    titreMalgache: "Tranombokim-pirenena",
    lead:
      "Plus de 12 000 ouvrages, revues scientifiques, postes informatiques et salles de travail silencieuses ou collaboratives.",
    details: [
      "Ouverture 8h–20h en semaine · 9h–17h samedi",
      "Accès distant à 4 bases de données scientifiques",
      "42 postes informatiques · Wi-Fi haut débit",
      "Salles de travail réservables en ligne",
    ],
    contact: "bibliotheque@univ-anjombakilala.com",
  },
  {
    id: "sante",
    icone: "heart",
    titre: "Santé & accompagnement",
    lead:
      "Un service de santé universitaire propose consultations, vaccinations, soutien psychologique et prévention.",
    details: [
      "Médecin référent 3 jours / semaine",
      "Infirmerie ouverte 8h–17h en continu",
      "Consultations gratuites pour les étudiants inscrits",
      "Permanence psychologique · confidentielle",
    ],
    contact: "sante@univ-anjombakilala.com",
  },
  {
    id: "numerique",
    icone: "wifi",
    titre: "Services numériques",
    lead:
      "Espace numérique de travail, messagerie universitaire, Wi-Fi campus et accès aux ressources pédagogiques en ligne.",
    details: [
      "Compte étudiant à activer dès la rentrée",
      "Wi-Fi campus · authentification EduRoam",
      "Emploi du temps, notes et attestations en ligne",
      "Support technique · ticket en ligne",
    ],
    contact: "sos-info@univ-anjombakilala.com",
  },
  {
    id: "sport-culture",
    icone: "sports",
    titre: "Sport & culture",
    lead:
      "Associations étudiantes, ateliers culturels Antandroy, clubs sportifs et compétitions interuniversitaires.",
    details: [
      "6 disciplines sportives encadrées",
      "Troupe universitaire de danse et chant Antandroy",
      "Ateliers langues · malagasy soutenu, anglais, français",
      "Tournoi interrégional chaque avril",
    ],
  },
]
