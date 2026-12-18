import type { IconName } from '../content/features'

const paths: Record<IconName | 'close' | 'burger', string> = {
  camera: 'M9 4 7.2 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.2L15 4H9zm3 4.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5zm0 2A2.5 2.5 0 1 0 14.5 13 2.5 2.5 0 0 0 12 10.5z',
  menu: 'M8 3v8a2 2 0 0 0 1 1.7V21h2v-8.3A2 2 0 0 0 12 11V3h-1.5v5h-1V3H8zm8 0c-1.7 1.3-3 3.5-3 6 0 1.7.8 2.8 2 3.3V21h2V3h-1z',
  scale: 'M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9zm0 2a7 7 0 0 1 6.9 6H5.1A7 7 0 0 1 12 5zm.8 2.2-1.6 3.4 1.8.8 1.6-3.4-1.8-.8z',
  chart: 'M4 19V5h2v14h14v2H4v-2zm4-3 3-4 3 2 4-6 1.6 1.2-5 7.5-3-2-2.6 3.5L8 16z',
  heart: 'M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.700-8 11-8 11z',
  bell: 'M12 22a2.500 2.500 0 0 0 2.500-2.500h-5A2.500 2.500 0 0 0 12 22zm6-6V11a6 6 0 0 0-5-5.900V4a1 1 0 0 0-2 0v1.100A6 6 0 0 0 6 11v5l-2 2v1h16v-1l-2-2z',
  close: 'M6.400 5 5 6.400 10.600 12 5 17.600 6.400 19 12 13.400 17.600 19 19 17.600 13.400 12 19 6.400 17.600 5 12 10.600z',
  burger: 'M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z',
}

export function Icon({ name }: { name: IconName | 'close' | 'burger' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  )
}
