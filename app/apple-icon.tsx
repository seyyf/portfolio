import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** The hero's cursor on yellow: app/icon.svg at home-screen size. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFD22E" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M8.5 7 25 17.2 17 19 13.4 26.5z" fill="#8CBCFF" stroke="#0E2A20" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size
  )
}
