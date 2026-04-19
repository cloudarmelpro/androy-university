import type { Metadata } from "next"
import "./globals.css"
import { DM_Sans } from "next/font/google"
import { APP_CONFIG } from "@/lib/constants/config"
import { university } from "@/data/university"

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.url),
  title: {
    default: `${APP_CONFIG.name} — Androy, Madagascar`,
    template: `%s — ${APP_CONFIG.name}`,
  },
  description: APP_CONFIG.description,
  applicationName: APP_CONFIG.name,
  keywords: [
    "Université Anjombakilala",
    "Oniversiten'Androy",
    "Androy",
    "Madagascar",
    "Ambovombe",
    "enseignement supérieur",
    "université publique",
    "Antandroy",
  ],
  authors: [{ name: APP_CONFIG.name, url: APP_CONFIG.url }],
  creator: APP_CONFIG.name,
  publisher: APP_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_MG",
    url: APP_CONFIG.url,
    siteName: APP_CONFIG.name,
    title: `${APP_CONFIG.name} — Androy, Madagascar`,
    description: APP_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_CONFIG.name} — Androy, Madagascar`,
    description: APP_CONFIG.description,
  },
  icons: {
    icon: "/favicon.ico",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: university.nom,
  alternateName: university.nomMalgache,
  url: APP_CONFIG.url,
  email: APP_CONFIG.email,
  foundingDate: String(university.fondation),
  slogan: university.devise.malgache,
  description: APP_CONFIG.description,
  logo: `${APP_CONFIG.url}/assets/logos/LOGO-ANDROY.png`,
  image: `${APP_CONFIG.url}/assets/logos/LOGO-ANDROY.png`,
  inLanguage: ["fr", "mg"],
  address: {
    "@type": "PostalAddress",
    addressLocality: university.localisation.ville,
    addressRegion: university.localisation.region,
    addressCountry: "MG",
  },
  parentOrganization: {
    "@type": "GovernmentOrganization",
    name: university.tutelleMinistere,
  },
  employee: {
    "@type": "Person",
    name: university.president,
    jobTitle: "Président de l'Université",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={APP_CONFIG.locale}>
      <body className={`${dmSans.variable} ${dmSans.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}