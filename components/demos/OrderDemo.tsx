"use client"

import { useRef, useState } from "react"

const DISHES = [
  { name: "Grilled chicken", plate: "#ffd22e", art: <path d="M11 28q15-20 30 0-15 17-30 0" fill="#d4621a" /> },
  { name: "Garden salad", plate: "#79e2ac", art: <path d="M12 32q-2-18 14-19 16 1 14 19z" fill="#00573a" /> },
  { name: "Mint tea", plate: "#8cbcff", art: <path d="M16 15h20l-4 23H20z" fill="#0e2a20" /> },
]

/** Global ENR: a tiny version of the ordering app. Dishes fly into the order button. */
export function OrderDemo() {
  const [count, setCount] = useState(0)
  const [placed, setPlaced] = useState(false)
  const send = useRef<HTMLButtonElement>(null)

  function add(button: HTMLElement) {
    setPlaced(false)
    setCount((n) => n + 1)
    const plate = button.parentElement?.querySelector("svg")
    if (!plate || !send.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const from = plate.getBoundingClientRect()
    const to = send.current.getBoundingClientRect()
    const fly = plate.cloneNode(true) as SVGElement
    Object.assign(fly.style, { position: "fixed", left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, zIndex: "70", pointerEvents: "none" })
    document.body.append(fly)
    const x = to.left + to.width / 2 - from.left - from.width / 2
    const y = to.top - from.top
    const flight = fly.animate(
      [
        { transform: "none" },
        { transform: `translate(${x * 0.45}px, -46px) scale(.85)`, offset: 0.45, easing: "ease-in" },
        { transform: `translate(${x}px, ${y}px) scale(.3)` },
      ],
      { duration: 520, easing: "ease-out" }
    )
    flight.onfinish = flight.oncancel = () => fly.remove()
    send.current.animate([{ scale: "1" }, { scale: "1.06 .88" }, { scale: ".98 1.05" }, { scale: "1" }], { duration: 380, delay: 480 })
  }

  return (
    <div className="phone" data-rise>
      <b>Lunch menu</b>
      {DISHES.map((d) => (
        <div className="dish" key={d.name}>
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="26" fill={d.plate} />
            {d.art}
          </svg>
          {d.name}
          <button className="key k-mint" type="button" aria-label={`Add ${d.name.toLowerCase()}`} onClick={(e) => add(e.currentTarget)}>
            +
          </button>
        </div>
      ))}
      <button
        ref={send}
        className="key k-ink send"
        type="button"
        onClick={() => {
          setPlaced(count > 0)
          setCount(0)
        }}
      >
        <span aria-live="polite">{placed ? "Order placed, enjoy!" : count ? `Place order (${count})` : "Pick a dish"}</span>
      </button>
    </div>
  )
}
