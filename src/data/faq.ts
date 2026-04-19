// Foire aux questions — Université Anjombakilala

export type QuestionFaq = {
  id: string
  question: string
  reponse: string
}

export type CategorieFaq = {
  id: string
  titre: string
  titreMalgache?: string
  lead: string
  questions: QuestionFaq[]
}

export const faq: CategorieFaq[] = [
  {
    id: "admissions",
    titre: "Admissions & candidatures",
    titreMalgache: "Fampidirana",
    lead: "Candidater à l'Université Anjombakilala.",
    questions: [
      {
        id: "comment-candidater",
        question: "Comment candidater à l'Université Anjombakilala ?",
        reponse:
          "Le dossier de candidature se dépose en ligne ou au service de la scolarité entre le 17 août et le 25 septembre de chaque année, suivi d'un concours d'entrée pour la plupart des mentions.",
      },
      {
        id: "pieces-obligatoires",
        question: "Quelles pièces sont obligatoires dans le dossier ?",
        reponse:
          "Acte de naissance, diplôme du baccalauréat, relevés de notes des 3 dernières années, certificat de résidence, 4 photos, photocopie CIN, lettre de motivation, certificat médical récent.",
      },
      {
        id: "integration-l2-m1",
        question: "Puis-je intégrer directement en L2 ou M1 ?",
        reponse:
          "Oui, sur dossier et sur équivalence. L'intégration en L2 demande 60 crédits validés ; l'intégration en M1 exige une licence validée dans la mention visée.",
      },
      {
        id: "frais-inscription",
        question: "Quels sont les frais d'inscription ?",
        reponse:
          "Droits d'inscription 35 000 Ar, frais de scolarité 120 000 Ar/an, frais de dossier 15 000 Ar, caution bibliothèque 20 000 Ar (remboursable).",
      },
    ],
  },
  {
    id: "bourses",
    titre: "Bourses & financement",
    lead: "Soutiens financiers et bourses disponibles.",
    questions: [
      {
        id: "bee",
        question: "Comment demander la Bourse d'État (BEE) ?",
        reponse:
          "La demande s'effectue après l'inscription définitive, auprès du service des affaires sociales, avec justificatifs de ressources et de nationalité malagasy.",
      },
      {
        id: "bourse-regionale",
        question: "La bourse régionale Androy est-elle cumulable ?",
        reponse:
          "Oui, dans la limite des plafonds fixés chaque année par le conseil régional. Se rapprocher du service des bourses pour le calcul.",
      },
      {
        id: "bourse-excellence",
        question: "Comment obtenir la bourse d'excellence ?",
        reponse:
          "Elle est attribuée aux 10 % supérieurs de chaque promotion en fin de semestre, sans demande préalable — sur décision du jury.",
      },
    ],
  },
  {
    id: "vie-campus",
    titre: "Vie sur le campus",
    titreMalgache: "Fiainana eny an-toerana",
    lead: "Logement, restauration, services du quotidien.",
    questions: [
      {
        id: "logement-prioritaire",
        question: "Qui est prioritaire pour le logement universitaire ?",
        reponse:
          "Les étudiants boursiers et les étudiants originaires d'une région autre que l'Androy, sur dossier déposé avant le 30 septembre.",
      },
      {
        id: "navette",
        question: "Les navettes sont-elles gratuites ?",
        reponse:
          "Oui, les navettes universitaires sont gratuites sur présentation de la carte étudiante. Trois lignes desservent le campus en période de cours.",
      },
      {
        id: "sante-frais",
        question: "Les consultations médicales sont-elles payantes ?",
        reponse:
          "Non. Les consultations auprès du service de santé universitaire sont gratuites pour les étudiants régulièrement inscrits.",
      },
    ],
  },
  {
    id: "scolarite",
    titre: "Scolarité & diplômes",
    lead: "Déroulé pédagogique, examens, attestations.",
    questions: [
      {
        id: "rythme",
        question: "Quel est le rythme universitaire ?",
        reponse:
          "Deux semestres par an : Semestre 1 d'octobre à février, Semestre 2 de mars à juillet. Examens en fin de semestre, soutenances Master en juillet.",
      },
      {
        id: "attestation",
        question: "Comment obtenir une attestation de scolarité ?",
        reponse:
          "Via l'espace numérique étudiant, rubrique « Mes documents », ou auprès du service scolarité sur demande écrite.",
      },
      {
        id: "reorientation",
        question: "Puis-je changer de mention en cours d'année ?",
        reponse:
          "La réorientation est possible entre le S1 et le S2, sur avis du responsable de mention et dans la limite des places disponibles.",
      },
    ],
  },
]
