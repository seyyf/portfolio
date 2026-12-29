"use client"

import { useLayoutEffect } from "react"

/**
 * Loads GSAP and starts the scroll scenes. Renders nothing. A layout effect, so everything GSAP moved
 * in the DOM is put back before React hides or removes the page.
 */
export function HomeMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains("anim")) return
    let stop: (() => void) | undefined
    let gone = false
    // Phone, tablet and desktop get different scenes, so crossing a breakpoint restarts them.
    const sizes = [matchMedia("(max-width: 600px)"), matchMedia("(max-width: 860px)"), matchMedia("(min-height: 680px)")]
    const run = async () => {
      try {
        const [{ start }] = await Promise.all([import("./scenes"), document.fonts.ready])
        if (gone) return
        stop?.()
        stop = start()
      } catch (e) {
        // Without the scenes, fall back to the plain page.
        console.error("scenes failed to start", e)
        root.classList.remove("anim")
      }
    }
    void run()
    sizes.forEach((m) => m.addEventListener("change", run))
    return () => {
      gone = true
      sizes.forEach((m) => m.removeEventListener("change", run))
      stop?.()
    }
  }, [])
  return null
}
