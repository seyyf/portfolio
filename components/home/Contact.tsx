import { ExternalLink } from "@/components/ExternalLink"
import { profile } from "@/data/profile"

import { ContactForm } from "./ContactForm"

export function Contact() {
  return (
    <section className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <svg className="shape" data-drift="-55" style={{ left: "calc(11rem + 30%)", top: "13%", width: "clamp(5rem,9vw,8.5rem)" }} viewBox="0 0 88 88" aria-hidden="true">
        <rect width="88" height="88" rx="24" fill="#ffa3cf" />
        <path d="M44 66 24 46c-9-11 6-27 20-12 14-15 29 1 20 12z" fill="#0e2a20" />
      </svg>
      <svg className="shape" data-drift="-130" style={{ left: "33%", bottom: "-17%", width: "clamp(5rem,11vw,10rem)" }} viewBox="0 0 70 78" aria-hidden="true">
        <path d="M8 6 62 40 36 46 24 71z" fill="#8cbcff" stroke="#0e2a20" strokeWidth="6" strokeLinejoin="round" />
      </svg>
      <svg className="shape" data-drift="-90" style={{ left: "-4%", bottom: "-9%", width: "clamp(7rem,17vw,16rem)" }} viewBox="0 0 104 54" aria-hidden="true">
        <rect width="104" height="54" rx="27" fill="#00573a" />
        <circle cx="77" cy="27" r="20" fill="#79e2ac" />
      </svg>
      <div className="wrap">
        <div className="reach">
          <div>
            <h2 id="contact-title" aria-label="Let’s build yours.">
              <span aria-hidden="true" className="drop">
                Let’s build <br />
                yours.
              </span>
            </h2>
            <p className="pitch">Tell me about the role or the project. I’m based in Tunis and work in English, French and Arabic.</p>
            <div className="acts">
              <a className="key k-ink" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <ExternalLink className="key" href={profile.linkedin}>
                LinkedIn
              </ExternalLink>
              <a className="key" href={profile.cvPdf} download>
                Download CV
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
