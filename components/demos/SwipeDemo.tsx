"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"

const shirt = (c: string) => <path d="M76 46 34 70l16 38 18-8v98h84v-98l18 8 16-38-42-24q-34 28-68 0z" fill={c} />
const CLOTHES = [
  { name: "Denim shirt", size: "Size M", bg: "#ffd22e", art: shirt("#2d5ea8") },
  { name: "Summer dress", size: "Size S", bg: "#79e2ac", art: <path d="M82 36h12q16 20 32 0h12l-6 62 34 104H54l34-104z" fill="#d4621a" /> },
  { name: "Wool trousers", size: "Size L", bg: "#8cbcff", art: <path d="M66 42h88l12 160h-40L110 92l-16 110H54z" fill="#0e2a20" /> },
  { name: "Linen shirt", size: "Size L", bg: "#ff8a3d", art: shirt("#fff") },
]
const TILT = [-3, 5, -7, 9]
const FLING_MS = 360

/** Fripa: drag a piece away, or use the buttons. The pile never runs out. */
export function SwipeDemo() {
  const [pile, setPile] = useState([0, 1, 2, 3])
  const [drag, setDrag] = useState<number | null>(null)
  const [leaving, setLeaving] = useState(0) // -1 skip, 1 keep
  const start = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  function fling(direction: number) {
    if (leaving) return
    setDrag(null)
    setLeaving(direction)
    timer.current = setTimeout(() => {
      setPile(([first, ...rest]) => [...rest, first])
      setLeaving(0)
    }, FLING_MS)
  }
  function down(e: PointerEvent<HTMLDivElement>) {
    if (leaving || e.button) return
    start.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag(0)
  }
  function up() {
    if (drag === null) return
    if (Math.abs(drag) > 80) fling(Math.sign(drag))
    else setDrag(null)
  }

  function styleOf(i: number): CSSProperties {
    if (i === 0 && leaving) return { zIndex: 9, opacity: 0, transform: `translateX(${leaving * 420}px) rotate(${leaving * 38}deg)`, transition: `transform ${FLING_MS}ms ease-in, opacity ${FLING_MS}ms ease-in` }
    if (i === 0 && drag !== null) return { zIndex: 9, transform: `translateX(${drag}px) rotate(${drag / 12}deg)`, transition: "none" }
    return { zIndex: 9 - i, transform: `translateY(${i * 12}px) rotate(${TILT[i]}deg) scale(${1 - i * 0.04})` }
  }

  return (
    <>
      <div className="swipe" onPointerDown={down} onPointerMove={(e) => drag !== null && setDrag(e.clientX - start.current)} onPointerUp={up} onPointerCancel={() => setDrag(null)}>
        {CLOTHES.map((c, id) => {
          const i = pile.indexOf(id)
          return (
            <div className="piece" key={c.name} style={styleOf(i)} aria-hidden={i > 0}>
              <svg viewBox="0 0 220 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="220" height="230" fill={c.bg} />
                {c.art}
              </svg>
              <b>{c.name}</b>
              <span>{c.size}</span>
            </div>
          )
        })}
      </div>
      <div className="choice">
        <button className="key" type="button" onClick={() => fling(-1)}>
          Skip
        </button>
        <button className="key k-ink" type="button" onClick={() => fling(1)}>
          Keep
        </button>
      </div>
    </>
  )
}
