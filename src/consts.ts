import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'Tan Wee Joe',
  description:
    'Software engineer at Refractal and penultimate-year Computer Science student at UCL. AI security, agent systems, and infrastructure that is not allowed to fail.',
  href: 'https://tanweejoe.com',
  author: 'Tan Wee Joe',
  locale: 'en-US',
  featuredPostCount: 2,
  postsPerPage: 3,
}

export const SITE_AUTHOR_ID = 'tan-wee-joe'
export const WRITING_HREF = '/#blog'

export const NAV_LINKS: SocialLink[] = [
  {
    href: WRITING_HREF,
    label: 'blog',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://github.com/w3joe',
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/tanweejoe',
    label: 'LinkedIn',
  },
  {
    href: 'https://x.com/tanweejoe',
    label: 'X',
  },
  {
    href: 'mailto:joe.tan.25@ucl.ac.uk',
    label: 'Email',
  },
  {
    href: 'https://huggingface.co/w3joe',
    label: 'Hugging Face',
  },
  {
    href: 'https://scholar.google.com/citations?user=VRQuj7sAAAAJ&hl=en',
    label: 'Google Scholar',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Twitter: 'lucide:twitter',
  X: 'simple-icons:x',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
  'Hugging Face': 'lucide:brain',
  'Google Scholar': 'lucide:graduation-cap',
}
