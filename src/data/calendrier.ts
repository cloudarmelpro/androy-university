// Calendrier académique — Université Anjombakilala
// Année universitaire 2026–2027

export type TypeEvenement =
  | "rentree"
  | "cours"
  | "examen"
  | "vacances"
  | "ceremonie"
  | "administratif"

export type EvenementCalendrier = {
  id: string
  dateDebut: string // ISO
  dateFin?: string // ISO
  type: TypeEvenement
  titre: string
  lieu?: string
  description?: string
}

export const anneeAcademique = "2026–2027"

export const evenements: EvenementCalendrier[] = [
  {
    id: "resultats-concours",
    dateDebut: "2026-10-01",
    type: "administratif",
    titre: "Publication des résultats du concours d'entrée",
    lieu: "Service de la scolarité",
  },
  {
    id: "inscriptions-administratives",
    dateDebut: "2026-10-01",
    dateFin: "2026-10-05",
    type: "administratif",
    titre: "Inscriptions administratives et pédagogiques",
    lieu: "Service de la scolarité",
    description:
      "Validation du dossier administratif, paiement des droits et constitution du dossier pédagogique.",
  },
  {
    id: "rentree-solennelle",
    dateDebut: "2026-10-06",
    type: "ceremonie",
    titre: "Cérémonie de rentrée solennelle",
    lieu: "Amphithéâtre principal · Campus d'Ambovombe",
    description:
      "Discours du président, présentation des domaines, accueil des nouveaux étudiants.",
  },
  {
    id: "debut-cours-s1",
    dateDebut: "2026-10-12",
    type: "cours",
    titre: "Début des cours — Semestre 1",
  },
  {
    id: "vacances-toussaint",
    dateDebut: "2026-11-01",
    dateFin: "2026-11-02",
    type: "vacances",
    titre: "Toussaint",
  },
  {
    id: "vacances-noel",
    dateDebut: "2026-12-21",
    dateFin: "2027-01-03",
    type: "vacances",
    titre: "Vacances de Noël",
  },
  {
    id: "examens-s1",
    dateDebut: "2027-02-09",
    dateFin: "2027-02-20",
    type: "examen",
    titre: "Examens du Semestre 1",
    description: "Session principale · Contrôles écrits et oraux pour toutes les mentions.",
  },
  {
    id: "journee-culturelle",
    dateDebut: "2027-02-27",
    type: "ceremonie",
    titre: "Journée culturelle Antandroy",
    lieu: "Esplanade centrale",
    description: "Ouverture au public · danses, conférences, expositions.",
  },
  {
    id: "debut-cours-s2",
    dateDebut: "2027-03-02",
    type: "cours",
    titre: "Début des cours — Semestre 2",
  },
  {
    id: "vacances-paques",
    dateDebut: "2027-04-05",
    dateFin: "2027-04-11",
    type: "vacances",
    titre: "Vacances de Pâques",
  },
  {
    id: "fete-travail",
    dateDebut: "2027-05-01",
    type: "vacances",
    titre: "Fête du travail",
  },
  {
    id: "independance",
    dateDebut: "2027-06-26",
    type: "ceremonie",
    titre: "Fête de l'Indépendance malagasy",
    description: "Cérémonie institutionnelle · levée du drapeau au campus.",
  },
  {
    id: "examens-s2",
    dateDebut: "2027-07-05",
    dateFin: "2027-07-17",
    type: "examen",
    titre: "Examens du Semestre 2",
    description: "Session principale · fin de l'année académique.",
  },
  {
    id: "soutenances-master",
    dateDebut: "2027-07-19",
    dateFin: "2027-07-31",
    type: "examen",
    titre: "Soutenances de Master",
    lieu: "Salles de jury · Campus",
  },
  {
    id: "remise-diplomes",
    dateDebut: "2027-09-11",
    type: "ceremonie",
    titre: "Cérémonie de remise des diplômes",
    lieu: "Esplanade centrale",
    description: "Remise officielle aux diplômés de la promotion 2026–2027.",
  },
]
