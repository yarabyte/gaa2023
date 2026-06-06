import {
  IconTarget,
  IconChartBar,
  IconDeviceLaptop,
  IconUsersGroup,
  IconReportSearch,
  IconRocket,
  IconChartLine,
  IconBook,
  IconCertificate,
  IconScale,
  IconShieldCheck,
  IconSpeakerphone,
  IconWorld,
  IconHeartHandshake,
  IconSparkles,
  IconBuildingCommunity,
  type Icon,
} from '@tabler/icons-react'

// Mock data for the GAA website
export const siteConfig = {
  name: 'GAA',
  description: 'Global Advocacy Alliance - Building tomorrow\'s advocacy landscape',
  year: 2030,
  defaultPageHeroImage: '/hero/leadership-summit.png',
}

/** Matches fixed header overlap on internal pages (secondary bar + main nav) */
export const PAGE_HERO_HEADER_OFFSET = '7.5rem'

export const navigationItems = [
  { href: '/', label: 'Home' },
  { href: '/notre-histoire', label: 'Our Story' },
  { href: '/gaa-2030', label: 'GAA 2030' },
  { href: '/transformaction', label: 'TransformAction™' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/academy', label: 'Academy' },
  { href: '/expertises', label: 'Expertise' },
  { href: '/impact', label: 'Impact' },
  { href: '/insights', label: 'Insights' },
  { href: '/media', label: 'Media' },
  { href: '/press', label: 'Press' },
  { href: '/contact', label: 'Contact' },
]

export const articles = [
  {
    id: 1,
    slug: 'advocacy-trends-2030',
    title: 'Advocacy Trends Shaping 2030',
    excerpt: 'Explore the major advocacy trends that will define the next decade.',
    content: 'Full article content about advocacy trends and their implications...',
    date: '2024-01-15',
    category: 'Trends',
    readTime: '6 min read',
    image: '/hero/leadership-summit.png',
  },
  {
    id: 2,
    slug: 'digital-advocacy-revolution',
    title: 'The Digital Advocacy Revolution',
    excerpt: 'How technology is transforming advocacy strategies worldwide.',
    content: 'Full article content about digital transformation in advocacy...',
    date: '2024-01-10',
    category: 'Technology',
    readTime: '5 min read',
    image: '/hero/strategy-session.png',
  },
  {
    id: 3,
    slug: 'community-led-change',
    title: 'Community-Led Change at Scale',
    excerpt: 'Why grassroots movements are reshaping how organizations create lasting impact.',
    content: 'Full article content about community-led advocacy and mobilization...',
    date: '2023-12-05',
    category: 'Mobilization',
    readTime: '7 min read',
    image: '/hero/community-impact.png',
  },
]

export const insightCategories = ['All', 'Trends', 'Technology', 'Mobilization'] as const

export const insightsStats = [
  { value: '3', label: 'Published articles' },
  { value: '3', label: 'Topic areas' },
  { value: 'Monthly', label: 'New perspectives' },
]

export const solutions: {
  id: number
  title: string
  description: string
  longDescription: string
  tag: string
  highlights: string[]
  icon: Icon
}[] = [
  {
    id: 1,
    title: 'Strategic Advocacy Planning',
    description: 'Comprehensive strategies tailored to your organization\'s goals.',
    longDescription:
      'Comprehensive strategies tailored to your organization\'s goals, built on deep stakeholder analysis and evidence-led planning.',
    tag: 'Strategy',
    highlights: [
      'Stakeholder mapping & landscape analysis',
      'Campaign roadmaps aligned to your objectives',
      'Risk assessment and contingency planning',
    ],
    icon: IconTarget,
  },
  {
    id: 2,
    title: 'Impact Measurement',
    description: 'Track and measure the real-world impact of your advocacy efforts.',
    longDescription:
      'Track and measure the real-world impact of your advocacy efforts with frameworks designed for accountability and learning.',
    tag: 'Analytics',
    highlights: [
      'Custom KPIs and impact frameworks',
      'Real-time dashboards and reporting',
      'Continuous optimization cycles',
    ],
    icon: IconChartBar,
  },
  {
    id: 3,
    title: 'Digital Transformation',
    description: 'Leverage cutting-edge technology for modern advocacy.',
    longDescription:
      'Leverage cutting-edge technology to reach audiences, mobilize supporters, and scale advocacy in a connected world.',
    tag: 'Technology',
    highlights: [
      'Digital campaign architecture',
      'CRM and engagement tooling',
      'Data-driven audience targeting',
    ],
    icon: IconDeviceLaptop,
  },
  {
    id: 4,
    title: 'Community Engagement',
    description: 'Build strong connections with your stakeholders and communities.',
    longDescription:
      'Build strong, lasting connections with stakeholders and communities to drive authentic, grassroots change.',
    tag: 'Engagement',
    highlights: [
      'Co-design with affected communities',
      'Mobilization and coalition building',
      'Sustained stakeholder relationships',
    ],
    icon: IconUsersGroup,
  },
]

export const transformActionPhases: {
  phase: number
  title: string
  text: string
  icon: Icon
}[] = [
  {
    phase: 1,
    title: 'Discovery & Analysis',
    text: "Deep research into your organization's goals, stakeholders, and the landscape where change needs to happen.",
    icon: IconReportSearch,
  },
  {
    phase: 2,
    title: 'Strategic Planning',
    text: 'Developing comprehensive strategies tailored to your specific context and objectives.',
    icon: IconTarget,
  },
  {
    phase: 3,
    title: 'Implementation & Engagement',
    text: 'Executing campaigns with precision while maintaining flexibility to adapt to changing circumstances.',
    icon: IconRocket,
  },
  {
    phase: 4,
    title: 'Measurement & Impact',
    text: 'Rigorous tracking of outcomes and continuous optimization for maximum real-world impact.',
    icon: IconChartLine,
  },
]

export const academyCourses: {
  id: number
  title: string
  description: string
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  format: string
  highlights: string[]
  icon: Icon
}[] = [
  {
    id: 1,
    title: 'Foundations of Effective Advocacy',
    description:
      'Build a solid grounding in advocacy principles, stakeholder engagement, and campaign design for lasting impact.',
    duration: '6 weeks',
    level: 'Beginner',
    format: 'Online · Self-paced',
    highlights: [
      'Core advocacy frameworks and terminology',
      'Stakeholder mapping exercises',
      'Campaign planning templates',
    ],
    icon: IconBook,
  },
  {
    id: 2,
    title: 'Advanced Advocacy Strategies',
    description:
      'Master sophisticated tactics for policy change, coalition building, and systems-level advocacy at scale.',
    duration: '8 weeks',
    level: 'Advanced',
    format: 'Hybrid · Cohort-based',
    highlights: [
      'Policy influence and legislative strategy',
      'Coalition design and governance',
      'Systems change methodologies',
    ],
    icon: IconCertificate,
  },
  {
    id: 3,
    title: 'Digital Advocacy Toolkit',
    description:
      'Learn to leverage digital channels, data, and engagement tools to amplify your advocacy reach and impact.',
    duration: '4 weeks',
    level: 'Intermediate',
    format: 'Online · Live sessions',
    highlights: [
      'Social and digital campaign design',
      'Audience segmentation and analytics',
      'Content and messaging strategy',
    ],
    icon: IconDeviceLaptop,
  },
]

export const academyBenefits = [
  'Expert-led curriculum developed by advocacy leaders',
  'Flexible, self-paced learning designed for professionals',
  'Practical tools and templates you can use immediately',
  'Lifetime access to course materials and updates',
]

export const academyStats = [
  { value: '3', label: 'Specialized courses' },
  { value: '500+', label: 'Graduates worldwide' },
  { value: '15+', label: 'Expert instructors' },
]

export const agendaEvents = [
  {
    id: 1,
    date: '2026-09-18',
    title: 'Global Advocacy Summit 2026',
    location: 'Geneva · Hybrid',
    type: 'Summit',
  },
  {
    id: 2,
    date: '2026-10-08',
    title: 'TransformAction™ Leadership Lab',
    location: 'Online',
    type: 'Workshop',
  },
  {
    id: 3,
    date: '2026-11-14',
    title: 'Measuring Advocacy Impact',
    location: 'Nairobi · In person',
    type: 'Masterclass',
  },
]

export const impactMetrics = [
  {
    label: 'Organizations Reached',
    value: 50,
    prefix: '',
    suffix: '+',
  },
  {
    label: 'Countries Active',
    value: 10,
    prefix: '',
    suffix: '+',
  },
  {
    label: 'Lives Impacted',
    value: 5000,
    prefix: '',
    suffix: '+',
  },
]

export const expertises: {
  id: number
  title: string
  description: string
  longDescription: string
  tag: string
  highlights: string[]
  icon: Icon
}[] = [
  {
    id: 1,
    title: 'Policy Advocacy',
    description: 'Navigate complex policy landscapes and drive legislative change.',
    longDescription:
      'Navigate complex policy landscapes and drive legislative change with strategies grounded in political analysis and stakeholder intelligence.',
    tag: 'Policy',
    highlights: [
      'Legislative and regulatory mapping',
      'Government relations strategy',
      'Policy brief development',
    ],
    icon: IconScale,
  },
  {
    id: 2,
    title: 'Corporate Accountability',
    description: 'Hold organizations responsible for social and environmental impact.',
    longDescription:
      'Hold organizations responsible for social and environmental impact through rigorous advocacy, transparency, and stakeholder pressure.',
    tag: 'Accountability',
    highlights: [
      'ESG and sustainability advocacy',
      'Shareholder and investor engagement',
      'Corporate campaign design',
    ],
    icon: IconShieldCheck,
  },
  {
    id: 3,
    title: 'Community Mobilization',
    description: 'Empower communities to become agents of change.',
    longDescription:
      'Empower communities to become agents of change through grassroots organizing, coalition building, and participatory advocacy.',
    tag: 'Mobilization',
    highlights: [
      'Grassroots organizing frameworks',
      'Coalition and alliance building',
      'Community-led campaign design',
    ],
    icon: IconUsersGroup,
  },
  {
    id: 4,
    title: 'Communications Strategy',
    description: 'Craft compelling narratives that inspire action.',
    longDescription:
      'Craft compelling narratives that inspire action — from message development to media strategy and digital storytelling.',
    tag: 'Communications',
    highlights: [
      'Narrative and messaging frameworks',
      'Media relations and press strategy',
      'Crisis and reputation management',
    ],
    icon: IconSpeakerphone,
  },
]

export const expertiseStats = [
  { value: '15+', label: 'Years of experience' },
  { value: '4', label: 'Core expertise domains' },
  { value: '50+', label: 'Projects delivered' },
]

export const expertiseTeamPoints = [
  'Senior practitioners with government, NGO, and private sector backgrounds',
  'Multilingual teams operating across Africa, Europe, and the Americas',
  'Embedded support from discovery through implementation and evaluation',
]

export const storyStats = [
  { value: '15+', label: 'Years of advocacy' },
  { value: '50+', label: 'Organizations supported' },
  { value: '10+', label: 'Countries active' },
]

export const storyMilestones: {
  year: string
  title: string
  text: string
  icon: Icon
}[] = [
  {
    year: '2010',
    title: 'A mission is born',
    text: 'GAA was founded to transform how organizations approach advocacy — bridging the gap between ambition and measurable achievement.',
    icon: IconSparkles,
  },
  {
    year: '2018',
    title: 'Growing global reach',
    text: 'Our work expanded across Africa, Europe, and the Americas, building networks of advocates, policymakers, and communities.',
    icon: IconWorld,
  },
  {
    year: '2024',
    title: 'Launching GAA',
    text: 'We launched our 2030 vision — democratizing advocacy tools, connecting global networks, and measuring real impact at scale.',
    icon: IconRocket,
  },
]

export const vision2030Stats = [
  { value: '2030', label: 'Target horizon' },
  { value: '3', label: 'Core pillars' },
  { value: '10+', label: 'Countries active' },
]

export const vision2030Pillars: {
  title: string
  summary: string
  text: string
  icon: Icon
}[] = [
  {
    title: 'Democratizing Advocacy',
    summary: 'Tools and strategies accessible to every organization.',
    text: 'Making advanced advocacy tools and strategies accessible to organizations everywhere, regardless of size or budget.',
    icon: IconBuildingCommunity,
  },
  {
    title: 'Building Global Networks',
    summary: 'Bridges between advocates, policymakers, and communities.',
    text: 'Creating bridges between advocates, policymakers, and communities across borders to amplify impact.',
    icon: IconWorld,
  },
  {
    title: 'Measuring Real Impact',
    summary: 'Rigorous methodologies to track genuine outcomes.',
    text: 'Developing rigorous methodologies to track and amplify the genuine impact of advocacy efforts.',
    icon: IconChartBar,
  },
]

export const vision2030Commitments = [
  'Open access to advocacy frameworks and learning resources',
  'Cross-border coalition and knowledge-sharing platforms',
  'Transparent impact measurement for every partner engagement',
]

export const storyValues: {
  title: string
  text: string
  icon: Icon
}[] = [
  {
    title: 'Impact-driven',
    text: 'Every engagement is designed to create lasting, measurable change — not just activity.',
    icon: IconTarget,
  },
  {
    title: 'Evidence-led',
    text: 'Strategies grounded in research, data, and rigorous analysis of the advocacy landscape.',
    icon: IconChartBar,
  },
  {
    title: 'Collaborative',
    text: 'We work alongside our partners as embedded allies, not distant consultants.',
    icon: IconHeartHandshake,
  },
  {
    title: 'Principled',
    text: 'Advocacy that serves all stakeholders with integrity, transparency, and accountability.',
    icon: IconShieldCheck,
  },
]
