export function ArchDiagram() {
  const box = (x: number, title: string, sub: string) => (
    <g>
      <rect x={x} y="40" width="200" height="100" rx="24" fill="#E7F3EC" stroke="#2F6B4F" strokeWidth="2" />
      <text x={x + 100} y="84" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" fill="#1F2A24">{title}</text>
      <text x={x + 100} y="110" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fill="#5E6B63">{sub}</text>
    </g>
  )
  const arrow = (x1: number, x2: number, label: string) => (
    <g>
      <line x1={x1} y1="90" x2={x2 - 8} y2="90" stroke="#2F6B4F" strokeWidth="3" />
      <path d={`M${x2} 90 l-12 -7 v14 z`} fill="#2F6B4F" />
      <text x={(x1 + x2) / 2} y="78" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#1F2A24">{label}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 800 180" role="img"
         aria-label="Diagram: the Expo mobile app sends HTTPS requests to the Spring Boot backend, which sends requests to the Gemini API.">
      {box(20, 'Mobile app', 'Expo · React Native')}
      {box(300, 'Backend API', 'Spring Boot')}
      {box(580, 'Gemini API', 'vision + text')}
      {arrow(220, 300, 'HTTPS')}
      {arrow(500, 580, 'HTTPS')}
      <text x="400" y="168" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#5E6B63">The Gemini key stays on the server</text>
    </svg>
  )
}
