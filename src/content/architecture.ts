export interface ArchNode { id: 'app' | 'api' | 'gemini'; title: string; tech: string[] }

export const architecture: readonly ArchNode[] = [
  { id: 'app', title: 'Mobile app', tech: ['Expo', 'React Native', 'TypeScript'] },
  { id: 'api', title: 'Backend API', tech: ['Spring Boot', 'Java', 'PostgreSQL', 'Flyway', 'Docker'] },
  { id: 'gemini', title: 'Gemini API', tech: ['Vision', 'Text'] },
]
