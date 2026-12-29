import type { CSSProperties } from "react"

import { jobs } from "@/data/work"

export function Experience() {
  return (
    <section className="exp" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="pop" aria-label="Experience">
          Experience
        </h2>
        <div className="timeline">
          {/* The rolling year: four reels of 0 to 9, moved by scenes.ts. */}
          <div aria-hidden="true">
            <div className="year">
              <div className="digits">
                {[0, 1, 2, 3].map((reel) => (
                  <div key={reel}>
                    {Array.from({ length: 10 }, (_, n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            {jobs.map((j) => (
              <article className="job" key={j.company} data-year={j.year} style={{ "--c": `var(--${j.colour})` } as CSSProperties}>
                <h3>{j.company}</h3>
                <p>
                  {j.role}, {j.dates}
                  {j.note && `, ${j.note}`}
                </p>
                <ul>
                  {j.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
