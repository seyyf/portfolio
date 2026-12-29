import type { CaseStudy } from "@/data/work"

import { Hub } from "./Hub"
import { OrderDemo } from "./OrderDemo"
import { SwipeDemo } from "./SwipeDemo"

/** The playable picture for each case study, used on its card and its page. */
export function Demo({ slug }: { slug: CaseStudy["slug"] }) {
  return <div className="vis">{slug === "educaro" ? <Hub /> : slug === "global-enr" ? <OrderDemo /> : <SwipeDemo />}</div>
}

/** Card colour classes in app/globals.css. */
export const cardClass: Record<CaseStudy["colour"], string> = { green: "c1", orange: "c2", pink: "c3" }
