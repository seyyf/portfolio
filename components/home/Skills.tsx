import { education, hobbies, languages } from "@/data/profile"
import { skills, type Level } from "@/data/skills"

function Keys({ title, level, colour }: { title: string; level: Level; colour: string }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {skills
          .filter((s) => s.level === level)
          .map((s) => (
            <li key={s.name}>
              <span className={`key ${colour}`}>{s.name}</span>
            </li>
          ))}
      </ul>
    </div>
  )
}

export function Skills() {
  return (
    <section className="skills" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="pop" aria-label="Skills">
          Skills
        </h2>
        <p>These keys work. Press them, or type a letter on your own keyboard.</p>
        <div className="board">
          <Keys title="In my current job" level="current" colour="k-mint" />
          <div className="two">
            <Keys title="In earlier jobs" level="earlier" colour="k-yellow" />
            <Keys title="Also in my toolbox" level="toolbox" colour="k-pink" />
          </div>
        </div>
        <div className="edu">
          <div>
            <h3>Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.degree}>
                  <b>{e.degree}</b>, {e.school}, {e.dates}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Languages</h3>
            <ul>
              {languages.map((l) => (
                <li key={l.name}>
                  {l.name}, {l.level}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Hobbies</h3>
            <ul>
              {hobbies.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
