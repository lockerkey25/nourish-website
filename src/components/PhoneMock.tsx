export function PhoneMock() {
  const rows = [
    { y: 150, name: 'Oatmeal', pct: 90, color: '#2F6B4F' },
    { y: 200, name: 'Scrambled eggs', pct: 60, color: '#2F6B4F' },
    { y: 250, name: 'Orange juice', pct: 30, color: '#8A5A00' },
    { y: 300, name: 'Toast', pct: 10, color: '#B3261E' },
  ]
  return (
    <svg viewBox="0 0 280 520" role="img"
         aria-label="Illustration of the Nourish app showing the estimated percent eaten for four breakfast items">
      <rect x="4" y="4" width="272" height="512" rx="40" fill="#1F2A24" />
      <rect x="14" y="14" width="252" height="492" rx="32" fill="#F6F7F4" />
      <rect x="100" y="24" width="80" height="16" rx="8" fill="#1F2A24" />
      <text x="32" y="82" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700" fill="#1F2A24">Review breakfast</text>
      <text x="32" y="104" fontFamily="Inter, sans-serif" fontSize="13" fill="#5E6B63">Estimated percent eaten</text>
      {rows.map((r) => (
        <g key={r.name}>
          <rect x="28" y={r.y - 24} width="224" height="44" rx="14" fill="#FFFFFF" stroke="#DDE3DE" />
          <text x="42" y={r.y - 6} fontFamily="Inter, sans-serif" fontSize="13" fontWeight="500" fill="#1F2A24">{r.name}</text>
          <text x="238" y={r.y - 6} textAnchor="end" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="700" fill={r.color}>{r.pct}%</text>
          <rect x="42" y={r.y + 2} width="196" height="8" rx="4" fill="#E7F3EC" />
          <rect x="42" y={r.y + 2} width={(196 * r.pct) / 100} height="8" rx="4" fill={r.color} />
        </g>
      ))}
      <rect x="28" y="352" width="224" height="52" rx="26" fill="#2F6B4F" />
      <text x="140" y="384" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="500" fill="#FFFFFF">Confirm</text>
      <rect x="28" y="420" width="224" height="52" rx="16" fill="#FFF4D6" />
      <text x="42" y="442" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700" fill="#8A5A00">Intake trending down</text>
      <text x="42" y="460" fontFamily="Inter, sans-serif" fontSize="11" fill="#8A5A00">Average 62% over the last 7 days</text>
    </svg>
  )
}
