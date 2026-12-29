import { profile } from "@/data/profile"

import { Toggle } from "./Toggle"

// Fictional applicants, shown in both the old and the new screen.
const PEOPLE = [
  { name: "Lina Haddad", course: "Nursing", status: "New", tone: "" },
  { name: "Jonas Weber", course: "German B2", status: "Accepted", tone: "ok" },
  { name: "Omar Trabelsi", course: "IT training", status: "Needs documents", tone: "wait" },
  { name: "Marta Costa", course: "Nursing", status: "Accepted", tone: "ok" },
  { name: "Minh Nguyen", course: "German B1", status: "New", tone: "" },
]
const DEPARTMENTS = ["Admissions", "Sales", "Support", "Recruiting", "Finance", "Teaching"]

/** The old screen. scenes.ts cuts copies of it into tiles and scatters them. */
function OldScreen() {
  return (
    <div className="sheet">
      <div className="bar">CRM System - Admissions Management</div>
      <div className="menu">
        {["File", "Contacts", ...DEPARTMENTS, "Reports", "Admin", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="cols">
        <div className="tree">
          {"[-] Admissions\n     All applications\n     New\n     Pending docs\n     Accepted\n     Archive 1\n     Archive 2\n[+] Sales\n[+] Support\n[+] Recruiting\n[+] Finance\n[+] Teaching\n[+] Settings"}
        </div>
        <div className="main">
          <div className="filter">
            {["Name", "Course", "Status", "From", "To"].map((f) => (
              <span key={f}>
                {f}:<i />
              </span>
            ))}
            {["Search", "Reset", "Export"].map((b) => (
              <span className="b" key={b}>
                {b}
              </span>
            ))}
          </div>
          <table>
            <tbody>
              <tr>
                {["ID", "Name", "Course", "Agent", "Stat.", "Doc1", "Doc2", "Action"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
              {Array.from({ length: 20 }, (_, i) => {
                const p = PEOPLE[i % PEOPLE.length]
                return (
                  <tr key={i}>
                    <td>{10482 - i}</td>
                    <td>
                      <u>{p.name}</u>
                    </td>
                    <td>{p.course}</td>
                    <td>Agent {(i % 3) + 1}</td>
                    <td>{p.status.slice(0, 3)}.</td>
                    <td>Y</td>
                    <td>N</td>
                    <td>
                      <u>Edit</u> <u>Del</u>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/** The new screen. Everything marked `p` flies in on its own. */
function NewScreen() {
  return (
    <div className="new">
      <div className="n-side p">
        <b>CRM</b>
        {DEPARTMENTS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="n-title p">
        <strong>Applications</strong>
        <em>Add applicant</em>
      </div>
      <div className="n-tile t1 p">
        This week
        <svg viewBox="0 0 120 40" preserveAspectRatio="none" fill="#0e2a20">
          <rect x="0" y="22" width="16" height="18" rx="3" />
          <rect x="26" y="12" width="16" height="28" rx="3" />
          <rect x="52" y="18" width="16" height="22" rx="3" />
          <rect x="78" y="4" width="16" height="36" rx="3" />
          <rect x="104" y="10" width="16" height="30" rx="3" />
        </svg>
      </div>
      <div className="n-tile t2 p">
        Replies
        <svg viewBox="0 0 120 40" preserveAspectRatio="none">
          <path d="M2 34C20 34 24 14 42 20s22 12 38-2S104 6 118 4" fill="none" stroke="#0e2a20" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="n-tile t3 p">
        Documents
        <svg viewBox="0 0 120 40" preserveAspectRatio="none">
          <rect y="14" width="120" height="14" rx="7" fill="#fff" />
          <rect y="14" width="82" height="14" rx="7" fill="#0e2a20" />
        </svg>
      </div>
      <div className="n-rows">
        {PEOPLE.map((p) => (
          <div className="n-row p" key={p.name}>
            <i>
              {p.name
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </i>
            <b>{p.name}</b>
            <span className="crs">{p.course}</span>
            <span className={p.tone}>{p.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="scene" aria-label="Introduction">
      <div className="wrap">
        <h1 aria-label="Old software in, new software out.">
          <span className="l1" aria-hidden="true">
            Old <br />
            software in,
          </span>
          <span className="l2" aria-hidden="true">
            new <br />
            software out.
          </span>
        </h1>
        <div className="lede">
          <p>{profile.intro}</p>
          <div className="acts">
            <a className="key k-ink" href="#work">
              See my work
            </a>
            <a className="key" href="#contact">
              Contact me
            </a>
          </div>
        </div>
      </div>

      {/* Loose parts. data-z is how near each one is: nearer moves further. */}
      <div className="bit wide" data-z="1.5" style={{ right: "7%", top: "17%" }}>
        <Toggle />
      </div>
      <div className="bit wide" data-z="2.3" style={{ right: "2.5%", top: "34%" }} aria-hidden="true">
        <svg width="88" height="88" viewBox="0 0 88 88">
          <rect width="88" height="88" rx="24" fill="#ffa3cf" />
          <path d="M44 66 24 46c-9-11 6-27 20-12 14-15 29 1 20 12z" fill="#0e2a20" />
        </svg>
      </div>
      <div className="bit wide" data-z="3" style={{ right: "17%", top: "28%" }} aria-hidden="true">
        <svg width="70" height="78" viewBox="0 0 70 78">
          <path d="M8 6 62 40 36 46 24 71z" fill="#8cbcff" stroke="#0e2a20" strokeWidth="6" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="stage" aria-hidden="true">
        <div className="win">
          <NewScreen />
          <div className="old">
            <OldScreen />
          </div>
          <div className="toast">
            <svg viewBox="0 0 24 24" fill="none" stroke="#79e2ac" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 13 5 5L20 6" />
            </svg>
            New version is live
          </div>
        </div>
      </div>
      <p className="note">A recreation with made-up data, not the real system</p>
    </section>
  )
}
