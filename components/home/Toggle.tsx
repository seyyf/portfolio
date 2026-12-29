"use client"

import { useState } from "react"

/** One of the loose parts in the hero. It does nothing, on purpose. */
export function Toggle() {
  const [on, setOn] = useState(false)
  return <button className="toggle" type="button" role="switch" aria-checked={on} aria-label="A toggle, just for fun" onClick={() => setOn(!on)} />
}
