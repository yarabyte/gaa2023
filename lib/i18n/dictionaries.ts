export type Language = 'en' | 'fr'

export const dictionaries = {
  en: {
    nav: [
      'Home',
      'Our Story',
      'GAA 2030',
      'TransformAction™',
      'Solutions',
      'Academy',
      'Expertise',
      'Impact',
      'Insights',
      'Media',
      'Press',
      'Contact',
    ],
    header: {
      menu: 'Menu',
      language: 'Language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      slides: [
        {
          eyebrow: 'Leadership · Strategy · Impact',
          title: "Building Tomorrow's Advocacy Landscape",
          subtitle:
            'Empowering organizations to create meaningful, measurable change through strategic advocacy and principled leadership.',
        },
        {
          eyebrow: 'Community · Voice · Change',
          title: 'Advocacy That Moves Communities',
          subtitle:
            'We help mission-driven organizations turn conviction into coalitions and coalitions into lasting transformation.',
        },
        {
          eyebrow: 'Evidence · Insight · Results',
          title: 'Strategy Grounded in Evidence',
          subtitle:
            'Data-led planning and disciplined execution that make your impact visible, repeatable, and undeniable.',
        },
      ],
    },
    solutions: {
      eyebrow: 'What we do',
      title: 'Solutions engineered for lasting change',
      subtitle:
        'Comprehensive, evidence-led approaches that turn ambition into advocacy and advocacy into impact.',
      items: [
        {
          title: 'Strategic Advocacy Planning',
          description: "Comprehensive strategies tailored to your organization's goals.",
        },
        {
          title: 'Impact Measurement',
          description: 'Track and measure the real-world impact of your advocacy efforts.',
        },
        {
          title: 'Digital Transformation',
          description: 'Leverage cutting-edge technology for modern advocacy.',
        },
        {
          title: 'Community Engagement',
          description: 'Build strong connections with your stakeholders and communities.',
        },
      ],
    },
    quote: {
      lead: 'Advocacy is not about being heard. It is about creating the conditions in which ',
      highlight: 'change becomes inevitable.',
      attribution: 'Our Conviction',
    },
    impact: {
      eyebrow: 'By the numbers',
      titleLine1: 'Impact you can',
      titleLine2: 'measure',
      subtitle:
        'Real outcomes from organizations turning principled advocacy into measurable progress, across teams, clients and the continent.',
      byTheNumbers: 'By the Numbers',
      realStories: 'Real Stories, Real Results',
      caseStudy: 'Case Study',
      caseStudyText:
        'How our approach helped an organization achieve breakthrough results in policy advocacy and community engagement.',
      readFullCaseStudy: 'Read Full Case Study',
      heroTitle: 'Our Impact',
      heroSubtitle: 'Measurable change created by organizations we support',
    },
    metrics: ['Organizations Reached', 'Countries Active', 'Lives Impacted'],
    cta: {
      eyebrow: 'Get started',
      titleLine1: 'Ready to transform',
      titleLine2Prefix: 'your',
      highlight: 'advocacy?',
      subtitle: 'Join hundreds of organizations making a real difference with',
      startJourney: 'Start Your Journey',
      exploreSolutions: 'Explore Solutions',
    },
    footer: {
      description: "Global Advocacy Alliance - Building tomorrow's advocacy landscape",
      navigation: 'Navigation',
      explore: 'Explore',
      stayInformed: 'Stay informed',
      emailPlaceholder: 'Email address',
      subscribe: 'Subscribe',
      rights: 'All rights reserved.',
      privacy: 'Privacy',
      terms: 'Terms',
    },
    pageHeroEyebrow: 'Global Advocacy Alliance',
    notreHistoire: {
      heroTitle: 'Our Story',
      heroSubtitle: 'Understanding our journey and mission',
      eyebrow: 'About us',
      title: 'Our Journey',
      paragraphs: [
        'GAA was founded with a simple yet powerful mission: to transform how organizations approach advocacy in the modern world. With decades of combined experience in advocacy, policy change, and social impact, our team created a platform designed to bridge the gap between ambition and achievement.',
        "We believe that advocacy is not just about speaking up—it's about creating lasting, measurable impact. Our approach combines strategic thinking, innovative tools, and deep expertise to help organizations navigate complex challenges and drive real change.",
        'Today, GAA works with leading organizations across the globe, empowering them to advocate more effectively and achieve their most ambitious goals.',
      ],
    },
    gaa2030: {
      heroTitle: 'GAA',
      heroSubtitle: 'Our vision for the future of advocacy',
      eyebrow: 'Vision 2030',
      title: 'A Global Movement',
      intro1:
        'GAA represents our collective commitment to reimagining advocacy on a global scale. By 2030, we envision a world where organizations of all sizes have the tools, knowledge, and support they need to drive meaningful change.',
      intro2: 'Our 2030 initiative focuses on three core pillars:',
      pillars: [
        {
          title: 'Democratizing Advocacy',
          text: 'Making advanced advocacy tools and strategies accessible to organizations everywhere, regardless of size or budget.',
        },
        {
          title: 'Building Global Networks',
          text: 'Creating bridges between advocates, policymakers, and communities across borders to amplify impact.',
        },
        {
          title: 'Measuring Real Impact',
          text: 'Developing rigorous methodologies to track and amplify the genuine impact of advocacy efforts.',
        },
      ],
    },
    transformaction: {
      heroTitle: 'TransformAction™',
      heroSubtitle: 'Our proprietary methodology for lasting change',
      eyebrow: 'Methodology',
      title: 'A Revolutionary Approach',
      intro:
        'TransformAction™ is our proprietary framework that combines research, strategy, implementation, and measurement into a cohesive advocacy approach. Unlike traditional methods, TransformAction™ focuses on creating systems-level change that benefits all stakeholders.',
      phasesTitle: 'The 4 Phases of TransformAction™',
      phaseLabel: 'Phase',
      phases: [
        {
          title: 'Discovery & Analysis',
          text: "Deep research into your organization's goals, stakeholders, and the landscape where change needs to happen.",
        },
        {
          title: 'Strategic Planning',
          text: 'Developing comprehensive strategies tailored to your specific context and objectives.',
        },
        {
          title: 'Implementation & Engagement',
          text: 'Executing campaigns with precision while maintaining flexibility to adapt to changing circumstances.',
        },
        {
          title: 'Measurement & Impact',
          text: 'Rigorous tracking of outcomes and continuous optimization for maximum real-world impact.',
        },
      ],
      closing:
        'TransformAction™ has helped hundreds of organizations achieve breakthrough results in policy change, corporate accountability, and community mobilization.',
    },
    solutionsPage: {
      heroTitle: 'Our Solutions',
      heroSubtitle: 'Comprehensive tools and services for every advocacy challenge',
      support:
        'Our experienced team provides comprehensive support and strategic guidance to ensure your success.',
    },
    academy: {
      heroTitle: 'Academy',
      heroSubtitle: 'Learn the skills you need to advocate effectively',
      curriculum: 'Curriculum',
      featuredCourses: 'Featured Courses',
      enrollNow: 'Enroll Now',
      courses: [
        { title: 'Foundations of Effective Advocacy', duration: '6 weeks', level: 'Beginner' },
        { title: 'Advanced Advocacy Strategies', duration: '8 weeks', level: 'Advanced' },
        { title: 'Digital Advocacy Toolkit', duration: '4 weeks', level: 'Intermediate' },
      ],
      whyTitle: 'Why Choose GAA Academy?',
      whyItems: [
        'Expert-led curriculum developed by advocacy leaders',
        'Flexible, self-paced learning designed for professionals',
        'Practical tools and templates you can use immediately',
        'Lifetime access to course materials and updates',
      ],
    },
    expertises: {
      heroTitle: 'Expertise',
      heroSubtitle: 'Deep expertise across the advocacy spectrum',
      items: [
        {
          title: 'Policy Advocacy',
          description: 'Navigate complex policy landscapes and drive legislative change.',
        },
        {
          title: 'Corporate Accountability',
          description: 'Hold organizations responsible for social and environmental impact.',
        },
        {
          title: 'Community Mobilization',
          description: 'Empower communities to become agents of change.',
        },
        {
          title: 'Communications Strategy',
          description: 'Craft compelling narratives that inspire action.',
        },
      ],
      ourPeople: 'Our people',
      teamTitle: 'Our Expert Team',
      teamDesc:
        'With over 15 years of combined expertise in advocacy, policy, and social impact, our team brings unparalleled knowledge to every project.',
      meetTeam: 'Meet Our Team',
    },
    insights: {
      heroTitle: 'Insights',
      heroSubtitle: 'Stay informed with our latest thoughts on advocacy and impact',
      notFoundTitle: 'Article Not Found',
      notFoundSubtitle: "Sorry, we couldn't find that article",
      notFoundText: "The article you're looking for doesn't exist.",
      backToInsights: 'Back to Insights',
      articles: [
        {
          title: 'Advocacy Trends Shaping 2030',
          excerpt: 'Explore the major advocacy trends that will define the next decade.',
          content: 'Full article content about advocacy trends and their implications...',
          category: 'Trends',
        },
        {
          title: 'The Digital Advocacy Revolution',
          excerpt: 'How technology is transforming advocacy strategies worldwide.',
          content: 'Full article content about digital transformation in advocacy...',
          category: 'Technology',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heroTitle: 'Get In Touch',
      heroSubtitle: "Let's discuss how we can help transform your advocacy",
      reachUs: 'Reach us',
      startConversation: 'Start the conversation',
      intro:
        "Whether you're ready to launch a campaign or just exploring ideas, our team is here to help you make measurable impact.",
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      officeLabel: 'Office',
      officeValue: 'Global · Remote-first',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      organization: 'Organization',
      message: 'Message',
      organizationPlaceholder: 'Your Organization',
      messagePlaceholder: 'Tell us about your advocacy goals...',
      sendMessage: 'Send Message',
    },
  },
  fr: {
    nav: [
      'Accueil',
      'Notre Histoire',
      'GAA 2030',
      'TransformAction™',
      'Solutions',
      'Academy',
      'Expertises',
      'Impact',
      'Perspectives',
      'Médias',
      'Presse',
      'Contact',
    ],
    header: {
      menu: 'Menu',
      language: 'Langue',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      getStarted: 'Commencer',
      learnMore: 'En savoir plus',
      slides: [
        {
          eyebrow: 'Leadership · Stratégie · Impact',
          title: "Construire le paysage du plaidoyer de demain",
          subtitle:
            'Donner aux organisations les moyens de créer un changement significatif et mesurable grâce à un plaidoyer stratégique et un leadership fondé sur des principes.',
        },
        {
          eyebrow: 'Communauté · Voix · Changement',
          title: 'Un plaidoyer qui fait bouger les communautés',
          subtitle:
            'Nous aidons les organisations à mission à transformer la conviction en coalitions et les coalitions en transformations durables.',
        },
        {
          eyebrow: 'Preuves · Analyse · Résultats',
          title: 'Une stratégie fondée sur les preuves',
          subtitle:
            'Une planification guidée par les données et une exécution rigoureuse qui rendent votre impact visible, reproductible et indéniable.',
        },
      ],
    },
    solutions: {
      eyebrow: 'Ce que nous faisons',
      title: 'Des solutions conçues pour un changement durable',
      subtitle:
        "Des approches complètes et fondées sur des preuves qui transforment l'ambition en plaidoyer et le plaidoyer en impact.",
      items: [
        {
          title: 'Planification stratégique du plaidoyer',
          description: 'Des stratégies complètes adaptées aux objectifs de votre organisation.',
        },
        {
          title: "Mesure de l'impact",
          description: 'Suivez et mesurez l\'impact réel de vos actions de plaidoyer.',
        },
        {
          title: 'Transformation numérique',
          description: 'Tirez parti des technologies de pointe pour un plaidoyer moderne.',
        },
        {
          title: 'Engagement communautaire',
          description: 'Bâtissez des liens solides avec vos parties prenantes et vos communautés.',
        },
      ],
    },
    quote: {
      lead: "Le plaidoyer ne consiste pas à être entendu. Il s'agit de créer les conditions dans lesquelles ",
      highlight: 'le changement devient inévitable.',
      attribution: 'Notre Conviction',
    },
    impact: {
      eyebrow: 'En chiffres',
      titleLine1: 'Un impact que vous pouvez',
      titleLine2: 'mesurer',
      subtitle:
        'Des résultats concrets d\'organisations qui transforment un plaidoyer fondé sur des principes en progrès mesurables, auprès des équipes, des clients et du continent.',
      byTheNumbers: 'En chiffres',
      realStories: 'Histoires vraies, résultats réels',
      caseStudy: 'Étude de cas',
      caseStudyText:
        "Comment notre approche a aidé une organisation à obtenir des résultats décisifs en matière de plaidoyer politique et d'engagement communautaire.",
      readFullCaseStudy: "Lire l'étude de cas",
      heroTitle: 'Notre Impact',
      heroSubtitle: 'Un changement mesurable créé par les organisations que nous accompagnons',
    },
    metrics: ['Organisations touchées', 'Pays actifs', 'Vies impactées'],
    cta: {
      eyebrow: 'Commencer',
      titleLine1: 'Prêt à transformer',
      titleLine2Prefix: 'votre',
      highlight: 'plaidoyer ?',
      subtitle: 'Rejoignez des centaines d\'organisations qui font une vraie différence avec',
      startJourney: 'Commencer votre parcours',
      exploreSolutions: 'Explorer les solutions',
    },
    footer: {
      description: "Global Advocacy Alliance - Construire le paysage du plaidoyer de demain",
      navigation: 'Navigation',
      explore: 'Explorer',
      stayInformed: 'Restez informé',
      emailPlaceholder: 'Adresse e-mail',
      subscribe: "S'abonner",
      rights: 'Tous droits réservés.',
      privacy: 'Confidentialité',
      terms: 'Conditions',
    },
    pageHeroEyebrow: 'Global Advocacy Alliance',
    notreHistoire: {
      heroTitle: 'Notre Histoire',
      heroSubtitle: 'Comprendre notre parcours et notre mission',
      eyebrow: 'À propos',
      title: 'Notre Parcours',
      paragraphs: [
        "GAA a été fondée avec une mission simple mais puissante : transformer la façon dont les organisations abordent le plaidoyer dans le monde moderne. Forte de décennies d'expérience combinée en plaidoyer, en changement des politiques et en impact social, notre équipe a créé une plateforme conçue pour combler l'écart entre l'ambition et la réalisation.",
        "Nous croyons que le plaidoyer ne se limite pas à prendre la parole — il s'agit de créer un impact durable et mesurable. Notre approche combine réflexion stratégique, outils innovants et expertise approfondie pour aider les organisations à relever des défis complexes et à provoquer un véritable changement.",
        "Aujourd'hui, GAA travaille avec des organisations de premier plan à travers le monde, leur donnant les moyens de plaider plus efficacement et d'atteindre leurs objectifs les plus ambitieux.",
      ],
    },
    gaa2030: {
      heroTitle: 'GAA',
      heroSubtitle: 'Notre vision pour l\'avenir du plaidoyer',
      eyebrow: 'Vision 2030',
      title: 'Un mouvement mondial',
      intro1:
        "GAA représente notre engagement collectif à réinventer le plaidoyer à l'échelle mondiale. D'ici 2030, nous envisageons un monde où les organisations de toutes tailles disposent des outils, des connaissances et du soutien nécessaires pour provoquer un changement significatif.",
      intro2: 'Notre initiative 2030 repose sur trois piliers fondamentaux :',
      pillars: [
        {
          title: 'Démocratiser le plaidoyer',
          text: 'Rendre les outils et stratégies de plaidoyer avancés accessibles à toutes les organisations, quelle que soit leur taille ou leur budget.',
        },
        {
          title: 'Bâtir des réseaux mondiaux',
          text: "Créer des ponts entre les défenseurs, les décideurs et les communautés au-delà des frontières pour amplifier l'impact.",
        },
        {
          title: "Mesurer l'impact réel",
          text: "Développer des méthodologies rigoureuses pour suivre et amplifier l'impact réel des actions de plaidoyer.",
        },
      ],
    },
    transformaction: {
      heroTitle: 'TransformAction™',
      heroSubtitle: 'Notre méthodologie propriétaire pour un changement durable',
      eyebrow: 'Méthodologie',
      title: 'Une approche révolutionnaire',
      intro:
        "TransformAction™ est notre cadre propriétaire qui combine recherche, stratégie, mise en œuvre et mesure en une approche de plaidoyer cohérente. Contrairement aux méthodes traditionnelles, TransformAction™ se concentre sur un changement systémique qui profite à toutes les parties prenantes.",
      phasesTitle: 'Les 4 phases de TransformAction™',
      phaseLabel: 'Phase',
      phases: [
        {
          title: 'Découverte et analyse',
          text: "Recherche approfondie sur les objectifs de votre organisation, ses parties prenantes et le contexte où le changement doit se produire.",
        },
        {
          title: 'Planification stratégique',
          text: 'Élaboration de stratégies complètes adaptées à votre contexte et à vos objectifs spécifiques.',
        },
        {
          title: 'Mise en œuvre et engagement',
          text: "Exécution des campagnes avec précision tout en conservant la flexibilité nécessaire pour s'adapter aux circonstances changeantes.",
        },
        {
          title: "Mesure et impact",
          text: "Suivi rigoureux des résultats et optimisation continue pour un impact maximal sur le terrain.",
        },
      ],
      closing:
        "TransformAction™ a aidé des centaines d'organisations à obtenir des résultats décisifs en matière de changement des politiques, de responsabilité des entreprises et de mobilisation communautaire.",
    },
    solutionsPage: {
      heroTitle: 'Nos Solutions',
      heroSubtitle: 'Des outils et services complets pour chaque défi de plaidoyer',
      support:
        'Notre équipe expérimentée fournit un accompagnement complet et des conseils stratégiques pour assurer votre réussite.',
    },
    academy: {
      heroTitle: 'Academy',
      heroSubtitle: 'Acquérez les compétences nécessaires pour plaider efficacement',
      curriculum: 'Programme',
      featuredCourses: 'Cours à la une',
      enrollNow: "S'inscrire",
      courses: [
        { title: 'Fondamentaux d\'un plaidoyer efficace', duration: '6 semaines', level: 'Débutant' },
        { title: 'Stratégies de plaidoyer avancées', duration: '8 semaines', level: 'Avancé' },
        { title: 'Boîte à outils du plaidoyer numérique', duration: '4 semaines', level: 'Intermédiaire' },
      ],
      whyTitle: 'Pourquoi choisir GAA Academy ?',
      whyItems: [
        'Un programme dirigé par des experts et conçu par des leaders du plaidoyer',
        'Un apprentissage flexible et autonome conçu pour les professionnels',
        'Des outils et modèles pratiques utilisables immédiatement',
        'Un accès à vie aux supports de cours et aux mises à jour',
      ],
    },
    expertises: {
      heroTitle: 'Expertises',
      heroSubtitle: "Une expertise approfondie sur tout le spectre du plaidoyer",
      items: [
        {
          title: 'Plaidoyer politique',
          description: 'Naviguer dans des paysages politiques complexes et impulser le changement législatif.',
        },
        {
          title: 'Responsabilité des entreprises',
          description: 'Tenir les organisations responsables de leur impact social et environnemental.',
        },
        {
          title: 'Mobilisation communautaire',
          description: 'Donner aux communautés les moyens de devenir actrices du changement.',
        },
        {
          title: 'Stratégie de communication',
          description: "Concevoir des récits convaincants qui inspirent l'action.",
        },
      ],
      ourPeople: 'Nos équipes',
      teamTitle: 'Notre équipe d\'experts',
      teamDesc:
        "Avec plus de 15 ans d'expertise combinée en plaidoyer, en politique et en impact social, notre équipe apporte des connaissances inégalées à chaque projet.",
      meetTeam: 'Rencontrer notre équipe',
    },
    insights: {
      heroTitle: 'Perspectives',
      heroSubtitle: 'Restez informé grâce à nos dernières réflexions sur le plaidoyer et l\'impact',
      notFoundTitle: 'Article introuvable',
      notFoundSubtitle: "Désolé, nous n'avons pas trouvé cet article",
      notFoundText: "L'article que vous cherchez n'existe pas.",
      backToInsights: 'Retour aux perspectives',
      articles: [
        {
          title: 'Les tendances du plaidoyer qui façonnent 2030',
          excerpt: 'Découvrez les grandes tendances du plaidoyer qui définiront la prochaine décennie.',
          content: 'Contenu complet de l\'article sur les tendances du plaidoyer et leurs implications...',
          category: 'Tendances',
        },
        {
          title: 'La révolution du plaidoyer numérique',
          excerpt: 'Comment la technologie transforme les stratégies de plaidoyer dans le monde.',
          content: 'Contenu complet de l\'article sur la transformation numérique du plaidoyer...',
          category: 'Technologie',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heroTitle: 'Contactez-nous',
      heroSubtitle: 'Discutons de la façon dont nous pouvons transformer votre plaidoyer',
      reachUs: 'Nous joindre',
      startConversation: 'Démarrer la conversation',
      intro:
        "Que vous soyez prêt à lancer une campagne ou que vous exploriez simplement des idées, notre équipe est là pour vous aider à créer un impact mesurable.",
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      officeLabel: 'Bureau',
      officeValue: 'Mondial · Priorité au distanciel',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'E-mail',
      organization: 'Organisation',
      message: 'Message',
      organizationPlaceholder: 'Votre organisation',
      messagePlaceholder: 'Parlez-nous de vos objectifs de plaidoyer...',
      sendMessage: 'Envoyer le message',
    },
  },
} satisfies Record<Language, unknown>

export type Dictionary = (typeof dictionaries)['en']
