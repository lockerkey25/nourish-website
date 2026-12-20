export interface RepoLink { id: string; label: string; url: string; note?: string }

export const links: readonly RepoLink[] = [
  { id: 'app', label: 'lockerkey25/nourish-app', url: 'https://github.com/lockerkey25/nourish-app', note: 'The mobile app (Expo, React Native)' },
  { id: 'api', label: 'lockerkey25/nourish-api', url: 'https://github.com/lockerkey25/nourish-api', note: 'The backend, ported from FastAPI to Spring Boot' },
  { id: 'website', label: 'lockerkey25/nourish-website', url: 'https://github.com/lockerkey25/nourish-website', note: 'This website' },
  { id: 'proto', label: 'lockerkey25/Nourish', url: 'https://github.com/lockerkey25/Nourish', note: 'Original hackathon prototype' },
]
