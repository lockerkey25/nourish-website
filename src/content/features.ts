export type IconName = 'camera' | 'menu' | 'scale' | 'chart' | 'heart' | 'bell'
export interface Feature { id: string; title: string; description: string; icon: IconName }

export const features: readonly Feature[] = [
  { id: 'tray', title: 'Tray photo analysis', icon: 'camera', description: 'Before and after photos show how much of each served item was eaten, with a per-item percent estimate staff can edit.' },
  { id: 'menu', title: 'Menu editing with safety dots', icon: 'menu', description: 'Swap meals from the full menu. Each item shows green (safe), yellow (caution), or red (do not serve) based on allergies, texture, sodium, and preferences.' },
  { id: 'logging', title: 'Supplement and weight logging', icon: 'scale', description: 'Log supplement tablets and daily weight per resident. Supplements feed into the nutrient totals.' },
  { id: 'tracking', title: '30-day tracking', icon: 'chart', description: 'Charts compare each nutrient against age and sex targets, and track weight. Averages that fall short raise warning and severe alerts.' },
  { id: 'review', title: 'AI health review', icon: 'heart', description: 'On demand, Gemini reviews the 30-day summary, flags conditions worth a doctor’s check, suggests foods, and writes a shift handoff.' },
  { id: 'reminders', title: 'Meal reminders', icon: 'bell', description: 'Notifications fire when a meal has not been logged after breakfast, lunch, or dinner windows close.' },
]
