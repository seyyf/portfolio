import { Contact } from "@/components/home/Contact"
import { Experience } from "@/components/home/Experience"
import { Hero } from "@/components/home/Hero"
import { HomeMotion } from "@/components/home/HomeMotion"
import { Skills } from "@/components/home/Skills"
import { Work } from "@/components/home/Work"
import { SiteHeader } from "@/components/SiteHeader"
import { profile } from "@/data/profile"

export default function Home() {
  return (
    <div className="site">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <section className="say" aria-label="In short">
          <div className="wrap">
            <p>{profile.statement}</p>
          </div>
        </section>
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <HomeMotion />
    </div>
  )
}
