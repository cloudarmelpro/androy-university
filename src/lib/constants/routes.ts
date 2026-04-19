export const ROUTES = {
  HOME:              "/",
  UNIVERSITE:        "/universite",
  FORMATION:         "/formation",
  VIE_ETUDIANTE:     "/vie-etudiante",
  CONTACT:           "/contact",
  ADMISSIONS:        "/admissions",
  ACTUALITES:        "/actualites",
  CALENDRIER:        "/calendrier",
  RECHERCHE:         "/recherche",
  VIE_PRATIQUE:      "/vie-pratique",
  FAQ:               "/faq",
  MENTIONS_LEGALES:  "/mentions-legales",
  CONFIDENTIALITE:   "/confidentialite",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
