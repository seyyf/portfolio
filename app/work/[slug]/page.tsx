import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ExternalLink } from "@/components/ExternalLink"
import { cardClass, Demo } from "@/components/demos"
import { SiteHeader } from "@/components/SiteHeader"
import { profile } from "@/data/profile"
import { cases } from "@/data/work"
import { pageMeta } from "@/lib/site"

export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const c = cases.find((x) => x.slug === slug)
  if (!c) return {}
  const title = `${c.name}: ${c.title}`
  const description = `${c.start.text} ${c.result}`
  return { title, description, ...pageMeta(`/work/${c.slug}`, `${title} · ${profile.name}`, description, "article") }
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params
  const i = cases.findIndex((x) => x.slug === slug)
  if (i < 0) notFound()
  const c = cases[i]
  const next = cases[(i + 1) % cases.length]

  return (
    <div className="site">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <div className="case">
          <div className={`case-hero ${cardClass[c.colour]}`}>
            <div className="txt">
              <h1>{c.title}</h1>
              <p className="big">
                {c.name}. {c.role}
              </p>
              {c.url && (
                <ExternalLink className="key" href={c.url.href}>
                  {c.url.label}
                </ExternalLink>
              )}
            </div>
            <Demo slug={c.slug} />
          </div>
        </div>
        <div className="wrap">
          <section className="case-body">
            <h2>{c.start.heading}</h2>
            <p>{c.start.text}</p>
          </section>
          <section className="case-body">
            <h2>What I did</h2>
            <ul className="did">
              {c.did.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
          <section className="case-body">
            <h2>The result</h2>
            <p>{c.result}</p>
          </section>
          {c.stack.length > 0 && (
            <section className="case-body">
              <h2>Built with</h2>
              <ul className="caps">
                {c.stack.map((s) => (
                  <li key={s}>
                    <span className="key k-mint">{s}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="case-next">
            <h2>
              Next:{" "}
              <Link className="name" href={`/work/${next.slug}`}>
                {next.name}
              </Link>
            </h2>
            <Link className="key k-yellow" href="/#contact">
              Contact me
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
