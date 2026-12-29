import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/SiteHeader"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <div className="site">
      <SiteHeader />
      <main id="main" tabIndex={-1} className="lost">
        <div className="wrap">
          <h1>This page fell to pieces.</h1>
          <p>There’s nothing at this address. The link may have a typo, or the page has moved.</p>
          <div className="acts">
            <Link className="key k-ink" href="/">
              Go to the home page
            </Link>
            <Link className="key" href="/cv">
              Read the CV
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
