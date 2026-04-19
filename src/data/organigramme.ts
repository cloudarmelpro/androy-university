// Organigramme institutionnel — Université Anjombakilala

export type Niveau = "presidence" | "vice-presidence" | "direction" | "domaine" | "service"

export type Poste = {
  id: string
  niveau: Niveau
  titre: string
  titulaire?: string
  role: string
  rattachement?: string
}

export const organigramme: Poste[] = [
  {
    id: "president",
    niveau: "presidence",
    titre: "Président de l'Université",
    titulaire: "Dr NOFISOA MAMPITOHY Jonary Tolérant",
    role:
      "Direction générale de l'établissement, représentation institutionnelle, présidence du conseil d'université.",
  },
  {
    id: "vp-academique",
    niveau: "vice-presidence",
    titre: "Vice-Président · Affaires académiques",
    role:
      "Coordination des domaines de formation, pilotage de l'offre de mentions, relations pédagogiques avec la tutelle.",
    rattachement: "president",
  },
  {
    id: "vp-recherche",
    niveau: "vice-presidence",
    titre: "Vice-Président · Recherche & Doctorat",
    role:
      "Politique scientifique, école doctorale, partenariats académiques nationaux et internationaux.",
    rattachement: "president",
  },
  {
    id: "vp-vie-etudiante",
    niveau: "vice-presidence",
    titre: "Vice-Président · Vie universitaire",
    role:
      "Vie étudiante, œuvres sociales, santé, logement, sport, culture, associations.",
    rattachement: "president",
  },
  {
    id: "sg",
    niveau: "direction",
    titre: "Secrétariat général",
    role:
      "Administration générale, ressources humaines, finances, patrimoine et affaires juridiques.",
    rattachement: "president",
  },
  {
    id: "scolarite",
    niveau: "service",
    titre: "Direction de la scolarité",
    role:
      "Inscriptions, examens, délivrance des diplômes, gestion des parcours pédagogiques.",
    rattachement: "sg",
  },
  {
    id: "bibliotheque",
    niveau: "service",
    titre: "Bibliothèque universitaire",
    role:
      "Fonds documentaire, ressources électroniques, services aux lecteurs et au chercheurs.",
    rattachement: "sg",
  },
  {
    id: "numerique",
    niveau: "service",
    titre: "Direction des systèmes d'information",
    role:
      "Environnement numérique de travail, sécurité, support, infrastructures réseau.",
    rattachement: "sg",
  },
  {
    id: "doyen-arts",
    niveau: "domaine",
    titre: "Doyen · Arts, Lettres & Sciences Humaines",
    role:
      "Pilotage des 7 mentions du domaine et coordination des équipes pédagogiques.",
    rattachement: "vp-academique",
  },
  {
    id: "doyen-societe",
    niveau: "domaine",
    titre: "Doyen · Sciences de la Société",
    role:
      "Pilotage des 5 mentions du domaine et coordination des équipes pédagogiques.",
    rattachement: "vp-academique",
  },
  {
    id: "doyen-exactes",
    niveau: "domaine",
    titre: "Doyen · Sciences Exactes & Technologies",
    role:
      "Pilotage des 7 mentions du domaine et coordination des équipes pédagogiques.",
    rattachement: "vp-academique",
  },
  {
    id: "doyen-sante",
    niveau: "domaine",
    titre: "Doyen · Sciences de la Santé",
    role:
      "Pilotage des 3 mentions du domaine, stages hospitaliers, conventions cliniques.",
    rattachement: "vp-academique",
  },
  {
    id: "doyen-ingenieur",
    niveau: "domaine",
    titre: "Doyen · Sciences de l'Ingénieur",
    role:
      "Pilotage des 2 mentions du domaine et coordination des équipes pédagogiques.",
    rattachement: "vp-academique",
  },
  {
    id: "doyen-education",
    niveau: "domaine",
    titre: "Doyen · Sciences de l'Éducation",
    role:
      "Pilotage des 3 mentions du domaine et coordination des équipes pédagogiques.",
    rattachement: "vp-academique",
  },
]
