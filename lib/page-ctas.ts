export type PageCtaContent = {
  eyebrow: string
  title: string
  titleHighlight?: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
  image?: string
  imageAlt?: string
}

export const pageCtas = {
  home: {
    eyebrow: 'Get started',
    title: 'Ready to transform your',
    titleHighlight: 'advocacy?',
    description:
      'Join hundreds of organizations making a real difference with GAA.',
    primaryLabel: 'Start Your Journey',
    primaryHref: '/contact',
    secondaryLabel: 'Explore Solutions',
    secondaryHref: '/solutions',
    image: '/cta/advocacy-impact.png',
    imageAlt: 'An advocate addressing a community gathering',
  },
  'notre-histoire': {
    eyebrow: 'Join our mission',
    title: 'Be part of the story we are',
    titleHighlight: 'writing together',
    description:
      'Discover how our journey can align with yours — and help shape the future of global advocacy.',
    primaryLabel: 'Work With Us',
    primaryHref: '/contact',
    secondaryLabel: 'Explore GAA',
    secondaryHref: '/gaa-2030',
    image: '/hero/community-impact.png',
    imageAlt: 'Community advocates working together',
  },
  'gaa-2030': {
    eyebrow: 'Vision 2030',
    title: 'Help us build the future of',
    titleHighlight: 'global advocacy',
    description:
      'Partner with GAA to democratize advocacy tools, connect global networks, and measure real impact.',
    primaryLabel: 'Become a Partner',
    primaryHref: '/contact',
    secondaryLabel: 'Our Methodology',
    secondaryHref: '/transformaction',
    image: '/hero/leadership-summit.png',
    imageAlt: 'Leaders collaborating on advocacy strategy',
  },
  transformaction: {
    eyebrow: 'TransformAction™',
    title: 'Ready to put the framework',
    titleHighlight: 'into action?',
    description:
      'Apply our four-phase methodology to your organization and create systems-level change that lasts.',
    primaryLabel: 'Start a Project',
    primaryHref: '/contact',
    secondaryLabel: 'View Solutions',
    secondaryHref: '/solutions',
    image: '/hero/strategy-session.png',
    imageAlt: 'Strategy planning session',
  },
  solutions: {
    eyebrow: 'Next step',
    title: 'Find the right solution for',
    titleHighlight: 'your organization',
    description:
      'From strategic planning to digital transformation — we tailor every engagement to your goals and context.',
    primaryLabel: 'Talk to an Expert',
    primaryHref: '/contact',
    secondaryLabel: 'See Our Impact',
    secondaryHref: '/impact',
    image: '/cta/advocacy-impact.png',
    imageAlt: 'Advocacy team in action',
  },
  academy: {
    eyebrow: 'GAA Academy',
    title: 'Turn learning into',
    titleHighlight: 'lasting impact',
    description:
      'Enroll in expert-led courses designed for advocacy professionals who want practical skills they can use immediately.',
    primaryLabel: 'Enroll Today',
    primaryHref: '/contact',
    secondaryLabel: 'Browse Solutions',
    secondaryHref: '/solutions',
    image: '/hero/strategy-session.png',
    imageAlt: 'Professional learning environment',
  },
  expertises: {
    eyebrow: 'Expert support',
    title: 'Access the expertise your',
    titleHighlight: 'campaign needs',
    description:
      'Our team brings decades of experience in policy advocacy, accountability, mobilization, and communications.',
    primaryLabel: 'Meet Our Team',
    primaryHref: '/contact',
    secondaryLabel: 'View Expertises',
    secondaryHref: '/expertises',
    image: '/hero/leadership-summit.png',
    imageAlt: 'Expert advocacy team',
  },
  impact: {
    eyebrow: 'Real results',
    title: 'Ready to create impact you can',
    titleHighlight: 'measure?',
    description:
      'Join organizations across 10+ countries who trust GAA to turn principled advocacy into measurable progress.',
    primaryLabel: 'Start Your Journey',
    primaryHref: '/contact',
    secondaryLabel: 'Explore Solutions',
    secondaryHref: '/solutions',
    image: '/cta/advocacy-impact.png',
    imageAlt: 'Measurable advocacy impact',
  },
  insights: {
    eyebrow: 'Stay informed',
    title: 'Turn insights into',
    titleHighlight: 'action',
    description:
      'Subscribe to our perspective on advocacy trends — or speak with our team about applying these ideas to your work.',
    primaryLabel: 'Contact Us',
    primaryHref: '/contact',
    secondaryLabel: 'Explore Academy',
    secondaryHref: '/academy',
    image: '/hero/community-impact.png',
    imageAlt: 'Advocacy insights in practice',
  },
  'insights-article': {
    eyebrow: 'Continue reading',
    title: 'Want more perspectives on',
    titleHighlight: 'advocacy?',
    description:
      'Explore our latest insights or connect with our team to discuss how these ideas apply to your organization.',
    primaryLabel: 'All Insights',
    primaryHref: '/insights',
    secondaryLabel: 'Get in Touch',
    secondaryHref: '/contact',
    image: '/hero/strategy-session.png',
    imageAlt: 'Reading and research on advocacy',
  },
  contact: {
    eyebrow: 'Explore first',
    title: 'Not sure where to',
    titleHighlight: 'begin?',
    description:
      'Browse our solutions, courses, and methodology while you prepare your message — we are here when you are ready.',
    primaryLabel: 'View Solutions',
    primaryHref: '/solutions',
    secondaryLabel: 'Join the Academy',
    secondaryHref: '/academy',
    image: '/hero/leadership-summit.png',
    imageAlt: 'Getting started with GAA',
  },
  media: {
    eyebrow: 'Media resources',
    title: 'Need assets or an',
    titleHighlight: 'interview?',
    description:
      'Our media team provides logos, b-roll, and spokesperson access for journalists and content partners worldwide.',
    primaryLabel: 'Media Inquiry',
    primaryHref: '/contact',
    secondaryLabel: 'Press Room',
    secondaryHref: '/press',
    image: '/cta/advocacy-impact.png',
    imageAlt: 'Media and press resources',
  },
  press: {
    eyebrow: 'Press office',
    title: 'Covering advocacy and',
    titleHighlight: 'global impact?',
    description:
      'Request statements, interviews, and press materials from the GAA communications team.',
    primaryLabel: 'Press Contact',
    primaryHref: '/contact',
    secondaryLabel: 'Media Assets',
    secondaryHref: '/media',
    image: '/hero/leadership-summit.png',
    imageAlt: 'Press and media relations',
  },
} satisfies Record<string, PageCtaContent>

export type PageCtaKey = keyof typeof pageCtas
