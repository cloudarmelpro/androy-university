// Données admissions — Université Anjombakilala
// Année académique 2026–2027

export type Piece = {
  nom: string
  obligatoire: boolean
  notes?: string
}

export type Frais = {
  label: string
  montant: string
  devise: "Ar" | "EUR"
  frequence: "annuel" | "unique"
}

export type Bourse = {
  id: string
  nom: string
  organisme: string
  description: string
  criteres: string[]
}

export type NiveauAccueil = {
  niveau: string
  sigle: string
  prerequis: string
  dureeAnnees: number
}

export const admissions = {
  anneeAcademique: "2026–2027",
  rentree: "2026-10-06",
  periodeDossier: {
    ouverture: "2026-08-17",
    cloture: "2026-09-25",
    resultats: "2026-10-01",
  },
  capaciteTotale: 1800,
  taux: {
    admission: 0.62,
    premierChoix: 0.47,
  },
  niveaux: [
    {
      niveau: "Licence 1",
      sigle: "L1",
      prerequis: "Baccalauréat toutes séries",
      dureeAnnees: 3,
    },
    {
      niveau: "Licence 2 (intégration)",
      sigle: "L2",
      prerequis: "60 crédits validés en L1 équivalent",
      dureeAnnees: 2,
    },
    {
      niveau: "Master 1",
      sigle: "M1",
      prerequis: "Licence validée dans la mention",
      dureeAnnees: 2,
    },
    {
      niveau: "Master 2 (intégration)",
      sigle: "M2",
      prerequis: "M1 validé · dossier recherche",
      dureeAnnees: 1,
    },
    {
      niveau: "Doctorat",
      sigle: "D",
      prerequis: "Master recherche · projet thèse",
      dureeAnnees: 3,
    },
  ] satisfies NiveauAccueil[],
  piecesRequises: [
    { nom: "Acte de naissance (original ou copie certifiée)", obligatoire: true },
    { nom: "Diplôme du Baccalauréat ou équivalent", obligatoire: true },
    { nom: "Relevés de notes (3 dernières années)", obligatoire: true },
    { nom: "Certificat de résidence", obligatoire: true },
    { nom: "4 photos d'identité récentes", obligatoire: true },
    { nom: "Photocopie CIN ou passeport", obligatoire: true },
    { nom: "Lettre de motivation", obligatoire: true, notes: "Une page, français ou malagasy" },
    { nom: "Certificat médical", obligatoire: true, notes: "Moins de 3 mois" },
    { nom: "Certificat de scolarité antérieure", obligatoire: false, notes: "Si transfert" },
  ] satisfies Piece[],
  frais: [
    { label: "Droits d'inscription", montant: "35 000", devise: "Ar", frequence: "annuel" },
    { label: "Frais de scolarité", montant: "120 000", devise: "Ar", frequence: "annuel" },
    { label: "Frais de dossier (concours)", montant: "15 000", devise: "Ar", frequence: "unique" },
    { label: "Caution bibliothèque", montant: "20 000", devise: "Ar", frequence: "unique" },
  ] satisfies Frais[],
  bourses: [
    {
      id: "bee",
      nom: "Bourse d'Équité et d'Excellence",
      organisme: "Ministère de l'Enseignement Supérieur",
      description:
        "Bourse mensuelle attribuée aux étudiants boursiers de l'État malagasy, selon critères sociaux et de mérite.",
      criteres: [
        "Nationalité malagasy",
        "Moyenne ≥ 12/20 au Baccalauréat",
        "Critères sociaux (ressources familiales)",
      ],
    },
    {
      id: "merite-androy",
      nom: "Bourse régionale Androy",
      organisme: "Région Androy · Université Anjombakilala",
      description:
        "Soutien régional destiné aux bacheliers originaires de la région Androy, afin de favoriser l'accès supérieur local.",
      criteres: [
        "Bachelier originaire de l'Androy",
        "Moyenne ≥ 13/20 au Baccalauréat",
        "Inscription en L1",
      ],
    },
    {
      id: "excellence",
      nom: "Bourse d'Excellence Anjombakilala",
      organisme: "Université Anjombakilala",
      description:
        "Prime d'excellence accordée aux étudiants classés en tête de leur promotion (10 % supérieurs).",
      criteres: [
        "Classement top 10 % en fin de semestre",
        "Aucune absence injustifiée",
        "Renouvelable chaque semestre",
      ],
    },
  ] satisfies Bourse[],
  etapes: [
    {
      num: "01",
      titre: "Dossier de candidature",
      lead: "Rassembler les pièces requises et déposer le dossier en ligne ou au service de la scolarité.",
    },
    {
      num: "02",
      titre: "Concours d'entrée",
      lead: "Épreuves écrites et entretien oral selon la mention choisie (L1, Master, Doctorat).",
    },
    {
      num: "03",
      titre: "Résultats & inscription",
      lead: "Publication des listes d'admission, validation de l'inscription administrative et pédagogique.",
    },
    {
      num: "04",
      titre: "Rentrée universitaire",
      lead: "Séance d'accueil, remise des emplois du temps, démarrage des cours magistraux.",
    },
  ],
}
