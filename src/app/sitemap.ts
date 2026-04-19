import type { MetadataRoute } from "next"
import { APP_CONFIG } from "@/lib/constants/config"
import { ROUTES } from "@/lib/constants/routes"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const base = APP_CONFIG.url

  const entries: Array<{
    path: string
    priority: number
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  }> = [
    { path: ROUTES.HOME, priority: 1.0, changeFrequency: "weekly" },
    { path: ROUTES.UNIVERSITE, priority: 0.9, changeFrequency: "monthly" },
    { path: ROUTES.FORMATION, priority: 0.9, changeFrequency: "monthly" },
    { path: ROUTES.ADMISSIONS, priority: 0.9, changeFrequency: "monthly" },
    { path: ROUTES.RECHERCHE, priority: 0.8, changeFrequency: "monthly" },
    { path: ROUTES.ACTUALITES, priority: 0.8, changeFrequency: "weekly" },
    { path: ROUTES.CALENDRIER, priority: 0.7, changeFrequency: "monthly" },
    { path: ROUTES.VIE_ETUDIANTE, priority: 0.7, changeFrequency: "monthly" },
    { path: ROUTES.VIE_PRATIQUE, priority: 0.6, changeFrequency: "monthly" },
    { path: ROUTES.FAQ, priority: 0.6, changeFrequency: "monthly" },
    { path: ROUTES.CONTACT, priority: 0.6, changeFrequency: "yearly" },
    { path: ROUTES.MENTIONS_LEGALES, priority: 0.3, changeFrequency: "yearly" },
    { path: ROUTES.CONFIDENTIALITE, priority: 0.3, changeFrequency: "yearly" },
  ]

  return entries.map(({ path, priority, changeFrequency }) => ({
    url: `${base}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }))
}
