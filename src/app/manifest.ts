import type { MetadataRoute } from "next"
import { APP_CONFIG } from "@/lib/constants/config"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_CONFIG.name,
    short_name: APP_CONFIG.shortName,
    description: APP_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F3",
    theme_color: "#0D0500",
    lang: APP_CONFIG.locale,
    icons: [
      {
        src: "/assets/logos/LOGO-ANDROY.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  }
}
