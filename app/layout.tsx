import type { Metadata, Viewport } from "next"
import { Mona_Sans } from "next/font/google"

import { education, languages, profile } from "@/data/profile"
import { skills } from "@/data/skills"
import { jobs } from "@/data/work"
import { siteName, siteUrl } from "@/lib/site"
import "./globals.css"

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" })

const title = `${profile.name}, ${profile.title}`

export const metadata: Metadata = {
  // Every URL below (canonical, og:url, og:image, twitter:image) is resolved against this base.
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.description,
  applicationName: siteName,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  keywords: ["Seyf Mejri", "Fullstack JavaScript Developer", "React", "Next.js", "Node.js", "TypeScript", "Tunis", "portfolio"],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", siteName, title, description: profile.description, url: "/", locale: "en_US", firstName: "Seyf", lastName: "Mejri" },
  twitter: { card: "summary_large_image", title, description: profile.description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: "#ffd22e", colorScheme: "light" }

// Before first paint: turn on the animated layouts unless the visitor prefers reduced motion.
const motionScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("anim")`

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.summary,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
  sameAs: [profile.linkedin],
  worksFor: { "@type": "Organization", name: jobs[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: "ISAMM", description: education.map((e) => e.degree).join("; ") },
  knowsLanguage: languages.map((l) => l.name),
  knowsAbout: skills.filter((s) => s.area !== "Tools").map((s) => s.name),
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          // Static data from data/; "<" is escaped so the JSON can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  )
}
