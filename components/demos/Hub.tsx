const SPOKES = [
  { name: "Admissions", key: "k-mint", left: "50%", top: "11%" },
  { name: "Sales", key: "k-pink", left: "84%", top: "30%" },
  { name: "Support", key: "k-sky", left: "84%", top: "70%" },
  { name: "Recruiting", key: "k-orange", left: "50%", top: "89%" },
  { name: "Finance", key: "", left: "16%", top: "70%" },
  { name: "Teaching", key: "k-yellow", left: "16%", top: "30%" },
]

/** Educaro: the six departments around the CRM. */
export function Hub() {
  return (
    <div className="hub">
      <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#79e2ac" strokeWidth="1.2" strokeLinecap="round">
        <path d="M50 50V11" />
        <path d="M50 50 84 30" />
        <path d="M50 50 84 70" />
        <path d="M50 50V89" />
        <path d="M50 50 16 70" />
        <path d="M50 50 16 30" />
      </svg>
      <div className="core">CRM</div>
      {SPOKES.map((s) => (
        <span key={s.name} className={`key ${s.key}`} style={{ left: s.left, top: s.top }}>
          {s.name}
        </span>
      ))}
    </div>
  )
}
