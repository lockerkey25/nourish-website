export interface Step { n: number; title: string; description: string }

export const steps: readonly Step[] = [
  { n: 1, title: 'Photo before', description: 'Pick a resident and meal, then photograph the tray before it is served. Allergen, texture, and preference conflicts are checked right away.' },
  { n: 2, title: 'Photo after', description: 'Photograph the tray again when the resident is done. Gemini compares the two photos item by item.' },
  { n: 3, title: 'Review percent eaten', description: 'See the estimated percent eaten for each served item and adjust anything that looks off.' },
  { n: 4, title: 'Confirm', description: 'Staff confirm the estimate. Only confirmed results count toward the resident’s record.' },
]
