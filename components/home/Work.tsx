import Link from "next/link"

import { ExternalLink } from "@/components/ExternalLink"
import { cardClass, Demo } from "@/components/demos"
import { cases, clientSites } from "@/data/work"

export function Work() {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="pop" aria-label="Selected work">
          Selected work
        </h2>
        <div className="deck">
          {cases.map((c) => (
            <div className="slot" key={c.slug}>
              <article className={`card ${cardClass[c.colour]}`}>
                <div className="txt">
                  <h3>{c.name}</h3>
                  <p className="role">{c.role}</p>
                  <p className="big">{c.lead}</p>
                  <p>{c.more}</p>
                  <div className="acts">
                    <Link className="key" href={`/work/${c.slug}`}>
                      Read the case study
                    </Link>
                    {c.url && (
                      <ExternalLink className="key k-yellow" href={c.url.href}>
                        {c.url.label}
                      </ExternalLink>
                    )}
                  </div>
                  {c.stack.length > 0 && <p className="foot">{c.stack.join(", ")}</p>}
                </div>
                <Demo slug={c.slug} />
              </article>
            </div>
          ))}
          <div className="slot">
            <article className="card c4">
              <div className="txt">
                <h3>Client websites</h3>
                <p className="big">Stores and product sites for brands in the US and France.</p>
              </div>
              <div className="sites">
                {clientSites.map((s) => (
                  <ExternalLink href={s.url} key={s.name}>
                    <b>{s.name}</b>
                    {s.description}
                  </ExternalLink>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
