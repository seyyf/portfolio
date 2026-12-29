import Link from "next/link"

import { profile } from "@/data/profile"

/** The floating bar: who this is, the sections, and the two things a recruiter needs. */
export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <Link className="who" href="/">
          <b>{profile.name}</b>
          <span>{profile.title}</span>
        </Link>
        <nav aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#skills">Skills</Link>
        </nav>
        <Link className="key k-mint" href="/#contact">
          Contact
        </Link>
        <a className="key k-ink" href={profile.cvPdf} download>
          <span className="long">Download </span>CV
        </a>
      </header>
    </>
  )
}
