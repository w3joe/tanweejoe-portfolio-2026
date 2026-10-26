export type HackathonEntry = {
  name: string
  date: string
  detail: string
  href: string
  linkLabel: string
}

/** Drawn from published project and blog copy. */
export const HACKATHONS: HackathonEntry[] = [
  {
    name: 'Build: AI Festival 2026',
    date: 'Feb 2026',
    detail:
      'Shipped Sentrix, an agentic security layer for AI swarms, from idea to demo in one day and won the UCL AI Engine track.',
    href: '/blog/sentrix-ucl-ai-build-festival/',
    linkLabel: 'Read the write-up',
  },
  {
    name: 'DSTA BrainHack 2025',
    date: 'Jun 2025',
    detail:
      'Multi-domain AI across reinforcement learning, computer vision, ASR, and optical challenges.',
    href: 'https://github.com/w3joe/Hackoholics-BH25',
    linkLabel: 'View the repo',
  },
]
