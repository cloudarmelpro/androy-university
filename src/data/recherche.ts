// Données Recherche — Université Anjombakilala

export type AxeRecherche = {
  id: string
  titre: string
  titreMalgache?: string
  domaine: string
  lead: string
  motsClefs: string[]
  chercheurs: number
}

export type ProjetRecherche = {
  id: string
  titre: string
  duree: string
  partenaires: string[]
  lead: string
}

export const recherche = {
  chiffres: {
    axes: 6,
    chercheurs: 48,
    doctorants: 12,
    publications: 34,
    projetsEnCours: 9,
  },
  axes: [
    {
      id: "biodiversite-androy",
      titre: "Biodiversité et écosystèmes arides",
      titreMalgache: "Zava-boahary sy tontolo iainan'Androy",
      domaine: "Sciences Exactes & Technologies",
      lead:
        "Étude et conservation de la flore endémique du Sud malagasy, notamment les didieraceae et les milieux xérophytiques du plateau Mahafaly–Androy.",
      motsClefs: ["didieraceae", "xérophytes", "conservation", "SIG"],
      chercheurs: 11,
    },
    {
      id: "civilisations-antandroy",
      titre: "Civilisations Antandroy et patrimoines vivants",
      titreMalgache: "Kolontsaina Antandroy sy lova velona",
      domaine: "Arts, Lettres & Sciences Humaines",
      lead:
        "Anthropologie du lignage, récits oraux, rituels funéraires, métiers traditionnels : documenter, transmettre, interpréter.",
      motsClefs: ["anthropologie", "oralité", "rituels", "lignage"],
      chercheurs: 8,
    },
    {
      id: "sante-publique-sud",
      titre: "Santé publique dans le Grand Sud",
      domaine: "Sciences de la Santé",
      lead:
        "Épidémiologie, accès aux soins, nutrition infantile, lutte contre les maladies tropicales négligées spécifiques à la région.",
      motsClefs: ["épidémiologie", "nutrition", "soins primaires"],
      chercheurs: 9,
    },
    {
      id: "energies-solaires",
      titre: "Énergies renouvelables et autonomie rurale",
      domaine: "Sciences de l'Ingénieur",
      lead:
        "Solaire photovoltaïque, petites hydrauliques, pompage agricole : solutions techniques pour l'autonomie énergétique de l'Androy.",
      motsClefs: ["solaire", "pompage", "off-grid"],
      chercheurs: 7,
    },
    {
      id: "droit-coutumier",
      titre: "Droit coutumier et gouvernance locale",
      domaine: "Sciences de la Société",
      lead:
        "Articulation entre droit positif malagasy et institutions coutumières Antandroy : foncier, famille, résolution des conflits.",
      motsClefs: ["foncier", "droit coutumier", "gouvernance"],
      chercheurs: 6,
    },
    {
      id: "pedagogie-bilingue",
      titre: "Pédagogies bilingues français–malagasy",
      domaine: "Sciences de l'Éducation",
      lead:
        "Développement de dispositifs pédagogiques adaptés au contexte bilingue des écoles du Sud, évaluation des acquis fondamentaux.",
      motsClefs: ["bilinguisme", "didactique", "évaluation"],
      chercheurs: 7,
    },
  ] satisfies AxeRecherche[],
  projets: [
    {
      id: "prog-biodiv",
      titre: "Programme Biodiversité Androy 2026–2030",
      duree: "2026–2030",
      partenaires: ["Université d'Antananarivo", "MNHN Paris", "Missouri Botanical Garden"],
      lead:
        "Cartographie fine des zones de conservation prioritaires et formation de 15 doctorants locaux.",
    },
    {
      id: "eau-sud",
      titre: "Eau et résilience agricole dans le Grand Sud",
      duree: "2026–2028",
      partenaires: ["Université de Toliara", "IRD", "Région Androy"],
      lead:
        "Systèmes de pompage solaire et gestion communautaire des forages dans les communes rurales.",
    },
    {
      id: "memoire-antandroy",
      titre: "Mémoire orale Antandroy",
      duree: "2026–2029",
      partenaires: ["Académie Malagasy", "CNRS"],
      lead:
        "Collecte et numérisation des récits oraux, constitution d'une archive ouverte bilingue.",
    },
  ] satisfies ProjetRecherche[],
}
