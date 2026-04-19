// Données officielles — Université Anjombakilala
// Source : documents fournis (Historique + Domaines-Mentions 2025-2026)

export const university = {
  nom: "Université Anjombakilala",
  nomMalgache: "Oniversiten'Androy",
  signification: "Temple du Savoir",
  statut: "Université publique",
  fondation: 2025,
  president: "Dr NOFISOA MAMPITOHY Jonary Tolérant",
  devise: {
    malgache: "Milofo hosoa toñontoño",
    français: "Apprendre pour réussir",
  },
  langue: "Français",
  etudiants: 7000,
  siteWeb: "www.univ-anjombakilala.com",
  localisation: {
    pays: "Madagascar",
    province: "Toliara",
    region: "Androy",
    ville: "Ambovombe Androy",
  },
  tutelleMinistere: "Ministère de l'Enseignement Supérieur et de la Recherche Scientifique",
  universitePartenaires: [
    "Université d'Antananarivo",
    "Université de Toliara",
  ],
};

export type Mention = {
  nom: string;
};

export type Domaine = {
  id: string;
  nom: string;
  logo: string;   // chemin relatif depuis /public
  mentions: Mention[];
};

export const domaines: Domaine[] = [
  {
    id: "arts-lettres-sciences-humaines",
    nom: "Domaine des Arts, Lettres et Sciences Humaines",
    logo: "/assets/logos/logo-domaine-arts-lettres-sciences-humaines.png",
    mentions: [
      { nom: "Études des Civilisations Malagasy" },
      { nom: "Anthropologie Culturelle et Sociale" },
      { nom: "Communication et Langues étrangères" },
      { nom: "Science du Tourisme et Développement" },
      { nom: "Histoire" },
      { nom: "Géographie" },
      { nom: "Sciences Sociales" },
    ],
  },
  {
    id: "sciences-societe",
    nom: "Domaine des Sciences de la Société",
    logo: "/assets/logos/logo-domaine-sciences-societe.png",
    mentions: [
      { nom: "Droit" },
      { nom: "Science Politique" },
      { nom: "Économie" },
      { nom: "Gestion" },
      { nom: "Sociologie" },
    ],
  },
  {
    id: "sciences-technologies",
    nom: "Domaine des Sciences Exactes et Technologies",
    logo: "/assets/logos/logo-domaine-sciences-exactes-technologies.png",
    mentions: [
      { nom: "Sciences de la terre" },
      { nom: "Sciences de la vie et Environnement (Biodiversité)" },
      { nom: "Mathématiques et Informatique" },
      { nom: "Physique-Chimie" },
      { nom: "Sciences Marines et Pêches" },
      { nom: "Minéralogie Industrielle" },
      { nom: "Énergie Renouvelable" },
    ],
  },
  {
    id: "sciences-sante",
    nom: "Domaine des Sciences de la Santé",
    logo: "/assets/logos/logo-domaine-sciences-sante.png",
    mentions: [
      { nom: "Médecine Générale" },
      { nom: "Médecine Dentaire" },
      { nom: "Sciences Paramédicales" },
    ],
  },
  {
    id: "sciences-ingenieur",
    nom: "Domaine des Sciences de l'Ingénieur",
    logo: "/assets/logos/logo-domaine-sciences-ingenieur.png",
    mentions: [
      { nom: "Sciences Agronomiques et Élevage" },
      { nom: "Génie des eaux" },
    ],
  },
  {
    id: "sciences-education",
    nom: "Domaine des Sciences de l'Éducation",
    logo: "/assets/logos/logo-domaine-sciences-education.png",
    mentions: [
      { nom: "Philosophie" },
      { nom: "Sciences de l'Éducation" },
      { nom: "Sciences Économiques et Sociales" },
    ],
  },
];

export const assets = {
  logos: {
    principal:       "/assets/logos/LOGO-ANDROY.png",
    sceauOfficiel:   "/assets/logos/LOGO-ANDROY.png",
    dark:            "/assets/logos/LOGO-ANDROY.png",
    coupleAntandroy: "/assets/logos/illustration-couple-antandroy.jpeg",
  },
  president: {
    nomination:  "/assets/president/nomination-president-jonary-tolerant.jpeg",
    enConseil:   "/assets/president/president-en-conseil.jpeg",
  },
  campus: {
    batiment: "/assets/campus/batiment-universitaire.jpeg",
  },
  paysage: [
    "/assets/paysage/coucher-soleil-androy-01.jpeg",
    "/assets/paysage/coucher-soleil-androy-02.jpeg",
    "/assets/paysage/coucher-soleil-androy-03.jpeg",
    "/assets/paysage/coucher-soleil-androy-04.jpeg",
  ],
  evenements: {
    reunionsOfficielles: [
      "/assets/evenements/reunion-officielle-01.jpeg",
      "/assets/evenements/reunion-officielle-02.jpeg",
      "/assets/evenements/reunion-officielle-03.jpeg",
      "/assets/evenements/reunion-officielle-04.jpeg",
      "/assets/evenements/reunion-officielle-05.jpeg",
      "/assets/evenements/reunion-officielle-06.jpeg",
      "/assets/evenements/reunion-officielle-07.jpeg",
    ],
    diplomes: [
      "/assets/evenements/remise-diplome.jpeg",
      "/assets/evenements/promotion-diplomes.jpeg",
      "/assets/evenements/promotion-diplomes-02.jpeg",
    ],
    academiques: [
      "/assets/evenements/jury-soutenance.jpeg",
      "/assets/evenements/jury-academique.jpeg",
      "/assets/evenements/jury-academique-02.jpeg",
      "/assets/evenements/cours-magistral.jpeg",
      "/assets/evenements/presentation-domaines.jpeg",
    ],
    culturels: [
      "/assets/evenements/journee-culturelle-01.jpeg",
      "/assets/evenements/journee-culturelle-02.jpeg",
      "/assets/evenements/journee-culturelle-03.jpeg",
      "/assets/evenements/performance-etudiante.jpeg",
      "/assets/evenements/ceremonie-traditionnelle.jpeg",
    ],
    vieEtudiante: [
      "/assets/evenements/etudiantes.jpeg",
      "/assets/evenements/marche-universitaire.jpeg",
      "/assets/evenements/president-avec-etudiants.jpeg",
      "/assets/evenements/president-etudiants-02.jpeg",
      "/assets/evenements/signature-convention.jpeg",
      "/assets/evenements/campagne-universitaire.jpeg",
    ],
  },
};
