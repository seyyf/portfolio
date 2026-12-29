import gsap from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollToPlugin)

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s)!
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)]
const rnd = gsap.utils.random as (min: number, max: number) => number

// The pinned hero makes the page taller only once the scenes run, so the browser can't restore the
// scroll position itself on Back or reload. Remember it here instead.
const SCROLL_KEY = "home-scroll"
let cameBack = typeof performance !== "undefined" && (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type !== "navigate"
if (typeof window !== "undefined") addEventListener("popstate", () => (cameBack = true))

/** Starts every scene on the home page and returns a function that undoes all of it. */
export function start() {
  const listeners = new AbortController()
  const { signal } = listeners
  const timers: ReturnType<typeof setTimeout>[] = []
  const canHover = matchMedia("(hover: hover)").matches
  const small = innerWidth <= 600
  const stacked = innerWidth > 860 && innerHeight >= 680 // matches the sticky cards in globals.css
  let removeTiles = () => {}

  const letters = (el: Element) => new SplitText(el, { type: "words,chars", charsClass: "ch", aria: "none" }).chars as HTMLElement[]

  /** Letters stretch up towards the pointer. */
  function stretchy(host: HTMLElement, chars: HTMLElement[]) {
    if (!canHover) return
    const to = chars.map((c) => gsap.quickTo(c, "scaleY", { duration: 0.35, ease: "power3" }))
    host.addEventListener(
      "pointermove",
      (e) => {
        const boxes = chars.map((c) => c.getBoundingClientRect())
        boxes.forEach((r, i) => to[i](1 + 0.38 * Math.max(0, 1 - Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.bottom) / 200)))
      },
      { signal }
    )
    host.addEventListener("pointerleave", () => to.forEach((f) => f(1)), { signal })
  }

  function hero() {
    const scene = $(".scene")
    const line1 = $(".l1", scene)
    const line2 = $(".l2", scene)
    const lede = $(".lede", scene)
    const stage = $(".stage", scene)
    const win = $(".win", scene)
    const old = $(".old", scene)

    // Cut the old screen into tiles: each is a copy of the sheet clipped to its own cell.
    const cols = small ? 4 : 6
    const rows = small ? 5 : 4
    const w = 100 / cols
    const h = 100 / rows
    const sheet = old.firstElementChild!
    const tiles = Array.from({ length: cols * rows }, (_, i) => {
      const c = i % cols
      const r = Math.floor(i / cols)
      const tile = document.createElement("div")
      tile.className = "tile"
      tile.style.clipPath = `inset(${r * h}% ${100 - (c + 1) * w - 0.05}% ${100 - (r + 1) * h - 0.05}% ${c * w}%)`
      tile.style.transformOrigin = `${(c + 0.5) * w}% ${(r + 0.5) * h}%`
      tile.append(sheet.cloneNode(true))
      return { el: tile, c, r }
    })
    const els = tiles.map((t) => t.el)
    old.append(...els)
    old.classList.add("cut")
    removeTiles = () => {
      els.forEach((t) => t.remove())
      old.classList.remove("cut")
    }

    const chars = [...letters(line1), ...letters(line2)]
    // Only on arrival at the top: coming back mid-page shouldn't replay it.
    if (scrollY < 50) {
      gsap.from(chars, { yPercent: () => rnd(-70, -30), rotation: () => rnd(-25, 25), duration: 0.8, ease: "bounce.out", stagger: { amount: 0.25, from: "random" } })
      gsap.from(".bit > *", { scale: 0, rotation: -90, duration: 0.9, delay: 0.3, stagger: 0.1, ease: "back.out(2)" })
    }
    stretchy($("h1", scene), chars)

    // Layout positions inside the scene, unaffected by transforms.
    const top = (el: HTMLElement) => {
      let y = 0
      for (let n: HTMLElement | null = el; n && n !== scene; n = n.offsetParent as HTMLElement | null) y += n.offsetTop
      return y
    }
    const headline = () => top(line1) + line2.offsetHeight
    const fit = () => Math.min(1, (scene.offsetHeight - 60 - headline() - 24) / win.offsetHeight)
    const rest = () => headline() + Math.max(small ? 16 : 24, (scene.offsetHeight - 44 - headline() - win.offsetHeight * fit()) / 2)

    const parts = $$(".new .p", win)
    gsap.set(".new", { backgroundColor: "rgba(238,244,240,0)" })
    gsap.set(".toast", { scale: 0, visibility: "visible" })
    const grid = { amount: 0.7, from: "center" as const, grid: [rows, cols] as [number, number] }

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: scene, start: "top top", end: () => `+=${innerHeight * (small ? 1.7 : 2.1)}`, pin: true, scrub: 0.5, invalidateOnRefresh: true },
      })
      // The old line leaves, the new line takes its place, the screen comes up to face you.
      .to(line1, { x: () => -innerWidth * 1.1, rotation: -8, duration: 2.2, ease: "power2.in" }, 0)
      .to(lede, { y: -120, autoAlpha: 0, duration: 1.4 }, 0)
      .to(".bit", { y: (_, b: HTMLElement) => -innerHeight * 0.45 * Number(b.dataset.z), rotation: (_, b: HTMLElement) => Number(b.dataset.z) * 30, duration: 3.4 }, 0)
      .to(line2, { y: () => -line1.offsetHeight, duration: 2.4, ease: "power2.inOut" }, 0.4)
      .fromTo(stage, { y: 0 }, { y: () => rest() - top(stage), duration: 2.8, ease: "power1.inOut" }, 0)
      .fromTo(win, { rotationX: 24, scale: 1 }, { rotationX: 0, scale: fit, duration: 2.8 }, 0)
      // It breaks.
      .to(
        els,
        {
          x: (i: number) => (tiles[i].c - (cols - 1) / 2) * rnd(130, 260),
          y: (i: number) => (tiles[i].r - (rows - 1) / 2) * rnd(120, 240) + rnd(-80, 80),
          rotation: () => rnd(-170, 170),
          rotationY: () => rnd(-120, 120),
          scale: () => rnd(0.3, 1.1),
          duration: 3,
          ease: "power2.in",
          stagger: grid,
        },
        2.5
      )
      .to(els, { opacity: 0, duration: 0.8, stagger: grid }, 4.7)
      .to(scene, { backgroundColor: "#79e2ac", duration: 1.6 }, 4)
      // The new one is built.
      .to(".new", { backgroundColor: "rgba(238,244,240,1)", duration: 1 }, 5.2)
      .from(parts, { x: () => rnd(-1, 1) * innerWidth * 0.6, y: () => rnd(-1, 1) * innerHeight * 0.7, rotation: () => rnd(-120, 120), scale: () => rnd(0.2, 0.6), duration: 2.6, ease: "back.out(1.15)", stagger: 0.13 }, 4.2)
      .from(parts, { opacity: 0, duration: 0.4, stagger: 0.13 }, 4.2)
      .to(".toast", { scale: 1, rotation: -4, duration: 0.8, ease: "back.out(2.5)" }, 7.9)
      .to(".note", { opacity: 1, duration: 0.5 }, 8)
      .to({}, { duration: 1 }) // hold on the finished screen

    if (canHover) {
      const near = $$(".bit", scene).map((b) => {
        const el = b.firstElementChild!
        return { x: gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" }), z: Number(b.dataset.z) }
      })
      const lean = gsap.quickTo(stage, "rotation", { duration: 0.8, ease: "power3" })
      scene.addEventListener(
        "pointermove",
        (e) => {
          const x = e.clientX / innerWidth - 0.5
          const y = e.clientY / innerHeight - 0.5
          near.forEach((n) => {
            n.x(-x * 28 * n.z)
            n.y(-y * 28 * n.z)
          })
          lean(x * 1.5)
        },
        { signal }
      )
    }
  }

  function headings() {
    gsap.fromTo(
      new SplitText(".say p", { type: "words", aria: "none" }).words,
      { opacity: 0.16, y: 14 },
      { opacity: 1, y: 0, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".say p", start: "top 82%", end: "bottom 48%", scrub: 0.4 } }
    )
    $$(".pop").forEach((h) => {
      // aria: "none" because the heading carries its own aria-label.
      const { chars } = new SplitText(h, { type: "chars", aria: "none" })
      gsap.from(chars, { yPercent: 90, rotation: () => rnd(-30, 30), scale: 0.3, opacity: 0, duration: 0.8, stagger: 0.025, ease: "back.out(2.2)", scrollTrigger: { trigger: h, start: "top 88%" } })
    })
  }

  function deck() {
    const slots = $$(".slot")
    slots.forEach((slot, i) => {
      const next = slots[i + 1]
      // A covered card shrinks and tips back.
      if (next && stacked) gsap.to(slot.firstElementChild, { scale: 0.9 + i * 0.02, rotation: i % 2 ? 2 : -2, ease: "none", scrollTrigger: { trigger: next, start: "top 80%", end: "top 104px", scrub: true } })
      gsap.from($$(".txt > *", slot), { x: -50, opacity: 0, stagger: 0.06, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: slot, start: "top 62%" } })
    })
    const hub = { trigger: ".hub", start: "top 60%" }
    gsap.set(".hub .key", { transition: "none" }) // the keycap hover transition would fight the tween
    gsap.from(".hub .key", { left: "50%", top: "50%", scale: 0, duration: 1, stagger: 0.08, ease: "elastic.out(1,.6)", scrollTrigger: hub, clearProps: "transform,translate,rotate,scale,transition" })
    // Only the offset moves. Tweening the dash length towards zero makes Chrome paint endless tiny dashes and stall.
    gsap.set(".hub path", { strokeDasharray: 60 })
    gsap.fromTo(".hub path", { strokeDashoffset: 60 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.08, scrollTrigger: hub })
    gsap.from("[data-rise]", { yPercent: 70, ease: "none", scrollTrigger: { trigger: ".c2", start: "top 90%", end: "top 25%", scrub: 0.5 } })
    gsap.from(".sites a", { xPercent: 100, stagger: 0.12, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".c4", start: "top 60%" } })

    if (canHover) {
      $$(".hub, .phone").forEach((el) => {
        const area = el.parentElement!
        gsap.set(el, { transformPerspective: 900 })
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.6 })
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.6 })
        area.addEventListener(
          "pointermove",
          (e) => {
            const r = area.getBoundingClientRect()
            ry(((e.clientX - r.left) / r.width - 0.5) * 22)
            rx(-((e.clientY - r.top) / r.height - 0.5) * 16)
          },
          { signal }
        )
        area.addEventListener(
          "pointerleave",
          () => {
            ry(0)
            rx(0)
          },
          { signal }
        )
      })
    }
  }

  /** The counter rolls to the start year of the job being read. */
  function experience() {
    const jobs = $$(".job")
    const reels = $$(".digits > div")
    const first = jobs[0].dataset.year!
    gsap.set(reels, { yPercent: (i: number) => -100 * Number(first[i]) })
    jobs.forEach((job) =>
      ScrollTrigger.create({
        trigger: job,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: ({ isActive }) => {
          if (!isActive) return
          jobs.forEach((j) => j.classList.toggle("on", j === job))
          gsap.to(reels, { yPercent: (i: number) => -100 * Number(job.dataset.year![i]), duration: 0.8, ease: "back.out(1.3)", stagger: 0.05, overwrite: true })
          gsap.to(".year", { backgroundColor: getComputedStyle(job).getPropertyValue("--c").trim(), duration: 0.4 })
        },
      })
    )
  }

  function keyboard() {
    const keys = $$(".board .key")
    const press = (k: HTMLElement, after = 0) => {
      timers.push(setTimeout(() => k.classList.add("down"), after), setTimeout(() => k.classList.remove("down"), after + 170))
    }
    gsap.from(".board", { rotationX: 48, y: 90, scale: 0.86, transformOrigin: "50% 100%", ease: "none", scrollTrigger: { trigger: ".board", start: "top bottom", end: "top 62%", scrub: 0.5 } })
    ScrollTrigger.create({ trigger: ".board", start: "top 60%", once: true, onEnter: () => keys.forEach((k, i) => press(k, i * 45)) })
    document.addEventListener(
      "keydown",
      (e) => {
        const typing = e.target instanceof Element && e.target.closest("input, textarea")
        if (typing || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return
        keys.filter((k) => k.textContent![0].toLowerCase() === e.key.toLowerCase()).forEach((k) => press(k))
      },
      { signal }
    )
  }

  function contact() {
    const chars = letters($(".contact .drop"))
    gsap.from(chars, { yPercent: () => rnd(-220, -120), rotation: () => rnd(-60, 60), opacity: 0, duration: 1.1, stagger: 0.035, ease: "bounce.out", scrollTrigger: { trigger: ".contact", start: "top 55%" } })
    stretchy($(".contact h2"), chars)
    $$<SVGElement>(".shape").forEach((s) => {
      const drift = Number(s.dataset.drift)
      gsap.fromTo(s, { y: -drift * 3, rotation: 40 }, { y: drift * 1.2, rotation: -12, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom bottom", scrub: 0.6 } })
    })
  }

  /** Links to a section glide there, and keyboard focus follows. */
  function navigation() {
    const goTo = (id: string, smooth: boolean) => {
      const target = document.getElementById(id)
      if (!target) return false
      gsap.to(window, {
        scrollTo: { y: target, offsetY: id === "work" ? 110 : 0, autoKill: smooth },
        duration: smooth ? 1 : 0,
        ease: "power3.inOut",
        onComplete: () => target.focus({ preventScroll: true }),
      })
      return true
    }
    const links = $$<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]')
    links.forEach((a) =>
      a.addEventListener(
        "click",
        (e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || !goTo(a.hash.slice(1), true)) return
          // Also stops next/link, which skips navigation when the click was already handled.
          e.preventDefault()
        },
        { signal }
      )
    )
    $$<HTMLAnchorElement>(".top nav a").forEach((a) =>
      ScrollTrigger.create({ trigger: a.hash, start: "top 50%", end: "bottom 50%", onToggle: ({ isActive }) => a.classList.toggle("on", isActive) })
    )

    ScrollTrigger.refresh()
    const saved = Number(sessionStorage.getItem(SCROLL_KEY))
    if (cameBack && saved) scrollTo(0, saved)
    else if (location.hash) goTo(location.hash.slice(1), false)
    // A leftover #section would win over the saved position on the next Back.
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search)
    cameBack = false
    addEventListener("scroll", () => sessionStorage.setItem(SCROLL_KEY, String(Math.round(scrollY))), { passive: true, signal })
  }

  const context = gsap.context(() => {
    hero()
    headings()
    deck()
    experience()
    keyboard()
    contact()
    navigation()
  })

  return () => {
    listeners.abort()
    timers.forEach(clearTimeout)
    context.revert()
    removeTiles()
    $$(".job.on, .top nav a.on, .key.down").forEach((el) => el.classList.remove("on", "down"))
  }
}
