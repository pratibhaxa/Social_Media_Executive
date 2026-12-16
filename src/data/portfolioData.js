/**
 * Centralized Portfolio Content & Media Configuration
 * ---------------------------------------------------
 * Edit this file to update text, swap project images or videos,
 * replace placeholder URLs with live social links, or add new projects.
 *
 * Asset folders:
 * - Images: /public/assets/projects/ and /public/assets/hero/
 * - Videos: /public/assets/videos/ (set `videoSrc` on any project card)
 */

export const personalInfo = {
  name: 'Pratibha Pradhan',
  initials: 'PP',
  professionalTitle: 'Social Media Marketing | AI Content Creator | Digital Marketing',
  location: 'India',
  email: 'pratibha.webdev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pradhanpratibha/',
  github: 'https://github.com/pratibhaxa',
  instagram: 'https://www.instagram.com/monali_tales',
  photo: {
    src: '/assets/profile.png',
    alt: 'Pratibha Pradhan — Social Media Marketing & AI Content Creator',
  },
};

export const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  eyebrow: "HELLO, I'M PRATIBHA",
  headingStart: 'Creating Digital',
  headingAccent: 'Stories',
  headingEnd: 'That Capture Attention.',
  supportingText:
    'I explore the intersection of social media, AI-powered creativity and digital storytelling to create engaging content and memorable online experiences.',
  specialisations: [
    'Social Media Content',
    'AI Video Creation',
    'Digital Marketing',
  ],
  primaryCta: {
    label: 'Explore My Work',
    href: '#work',
  },
  secondaryCta: {
    label: "Let's Connect",
    href: '#contact',
  },
  /**
   * Hero right-side editorial collage tiles.
   * Replace `image` paths or swap `aspect` / `caption` as needed.
   */
  collageTiles: [
    {
      id: 'tile-ai-character',
      tag: 'AI Characters',
      title: 'Character-Driven Reels',
      subtitle: 'Visual consistency & dialogue',
      image: '/assets/hero/tile-ai-character.jpg',
      alt: 'Stylized AI-generated creative character in cinematic warm studio lighting',
      accent: 'lavender',
    },
    {
      id: 'tile-short-video',
      tag: 'Short-Form Video',
      title: 'AI Video Production',
      subtitle: 'Concept to final cut',
      image: '/assets/hero/tile-video-production.jpg',
      alt: 'Creative studio composition evoking short-form video production and light',
      accent: 'lime',
    },
    {
      id: 'tile-hook-pacing',
      tag: 'Hook & Pacing',
      title: 'Short-Form Editing',
      subtitle: 'Retention-focused CapCut edits',
      image: '/assets/hero/tile-editing-timeline.jpg',
      alt: 'Short-form visual pacing and retention-focused editing aesthetic',
      accent: 'offwhite',
    },
    {
      id: 'tile-brand-presence',
      tag: 'Brand Presence',
      title: '3RootRealty',
      subtitle: 'Digital brand & web architecture',
      image: '/assets/hero/tile-brand-web.jpg',
      alt: 'Modern architectural visual presentation for the 3RootRealty digital brand',
      accent: 'dark',
    },
  ],
};

export const aboutData = {
  eyebrow: '01 / PROFILE',
  heading: 'A Little About Me.',
  paragraphs: [
    "I'm a digital-focused professional with 3.8+ years of overall professional experience across digital products, online platforms and independent creative projects.",
    'My interests have evolved towards social media, AI-powered content creation and digital marketing.',
    'I enjoy developing content ideas, experimenting with AI image and video generation, writing engaging scripts and exploring ways to turn creative concepts into compelling digital experiences.',
    'My combination of technical understanding and creative thinking allows me to approach digital content from both a production and user-experience perspective.',
  ],
  highlights: [
    {
      title: 'Digital experience',
      detail: 'Grounded in 3.8+ years of building and shaping user-facing online products.',
    },
    {
      title: 'AI-powered creativity',
      detail: 'Blending generative image & video workflows with cohesive visual direction.',
    },
    {
      title: 'Visual storytelling',
      detail: 'Crafting dialogue-driven narratives built for short-form social retention.',
    },
    {
      title: 'Content development',
      detail: 'From initial hook and scriptwriting to pacing, framing, and delivery.',
    },
  ],
};

/**
 * FEATURED WORK PROJECTS
 * ----------------------
 * To update any project:
 * - Replace `image` with your image file in /public/assets/projects/
 * - Optionally add `videoSrc: '/assets/videos/my-reel.mp4'` for inline/modal video playback
 * - Replace `liveUrl` with your actual Instagram / Website URL
 */
export const featuredProjects = [
  {
    id: 'project-01',
    number: '01',
    category: 'AI-POWERED SOCIAL MEDIA CONTENT',
    title: 'AI Character Storytelling & Reels',
    platform: 'Instagram',
    format: 'Short-Form Reels • Character Series',
    description:
      'Conceptualized and produced AI-generated short-form storytelling reels, trend-aligned video ideas, and dialogue-driven scripts tailored for audience retention.',
    showcase: [
      'AI-generated characters',
      'Multi-frame visual continuity',
      'Dialogue-driven storytelling',
      'Hook & retention strategy',
      'Prompt direction',
      'AI video workflow',
    ],
    image: '/assets/projects/project-ai-reels.jpg',
    imageAlt: 'AI-generated character portrait designed for Instagram short-form storytelling',
    videoSrc: '',
    liveUrl: 'https://www.instagram.com/monali_tales',
    urlPlaceholderLabel: 'View on Instagram (@monali_tales)',
    accentColor: 'lavender',
    featured: true,
  },
  {
    id: 'project-02',
    number: '02',
    category: 'SHORT-FORM PRODUCTION & GRAPHICS',
    title: 'Hook Scripting, Pacing & Cover Design',
    platform: 'Instagram Reels',
    format: 'Reels Editing • Visual Packaging',
    description:
      'End-to-end short-form creative execution covering hook scripting, fast-paced rhythm edits in CapCut, custom cover graphics in Canva, and A/B hook and thumbnail testing.',
    showcase: [
      'Hook & retention scripting',
      'CapCut pacing & cuts',
      'Canva cover graphics',
      'A/B hook & thumbnail testing',
      'Content calendars',
      'Caption & hashtag strategy',
    ],
    image: '/assets/projects/project-hooks-canva.jpg',
    imageAlt: 'Creative studio composition representing short-form Reels editing and visual packaging',
    videoSrc: '',
    liveUrl: 'https://www.instagram.com/monali_tales',
    urlPlaceholderLabel: 'View on Instagram (@monali_tales)',
    accentColor: 'lime',
    featured: true,
  },
  {
    id: 'project-03',
    number: '03',
    category: 'DIGITAL BRAND & WEB PRESENCE',
    title: '3RootRealty',
    platform: 'Web Project',
    format: 'Digital Brand & Website Presentation',
    description:
      'Structured core brand messaging, service positioning, and responsive visual layout for a real estate company’s online presence to support customer engagement and lead generation.',
    showcase: [
      'Brand messaging & positioning',
      'Responsive visual presentation',
      'Search-friendly structure & metadata',
      'Lead-generation UX',
    ],
    image: '/assets/projects/3root-realty.jpg',
    imageAlt: 'Modern architectural visual presentation for the 3RootRealty digital website project',
    videoSrc: '',
    liveUrl: 'https://3rootrealty.in',
    urlPlaceholderLabel: 'Visit 3RootRealty',
    accentColor: 'lavender',
    featured: false,
  },
];

/**
 * CREATIVE TOOLKIT
 * Presented as tools and creative workflows (no proficiency percentages).
 */
export const toolkitData = {
  eyebrow: '03 / STUDIO STACK',
  heading: 'Creative Toolkit',
  subheading:
    'The generative platforms and creative workflows I use to ideate, script, produce, and refine visual content.',
  tools: [
    {
      name: 'ChatGPT',
      category: 'Ideation & Scripting',
      workflow: 'Concept brainstorming, hook variations, dialogue scripting, and content calendars.',
      badge: 'Workflow Core',
    },
    {
      name: 'Google Flow',
      category: 'AI Filmmaking',
      workflow: 'Scene sequencing, visual continuity, and narrative pacing for AI-assisted video.',
      badge: 'Video Workflow',
    },
    {
      name: 'Veo 3.1',
      category: 'AI Video Synthesis',
      workflow: 'Cinematic shot generation, camera motion direction, and expressive visual scenes.',
      badge: 'Generative Video',
    },
    {
      name: 'Cantina',
      category: 'AI Character & Social',
      workflow: 'Interactive character exploration, personality-driven formats, and creative testing.',
      badge: 'Character Lab',
    },
    {
      name: 'CapCut',
      category: 'Video Editing & Pacing',
      workflow: 'Short-form rhythm cuts, retention pacing, captions, transitions, and audio sync for Reels.',
      badge: 'Post-Production',
    },
    {
      name: 'Canva',
      category: 'Cover Graphics & Brand Design',
      workflow: 'Scroll-stopping reel covers, thumbnails, social layouts, and cohesive visual templates.',
      badge: 'Visual Design',
    },
  ],
};

export const capabilitiesData = {
  eyebrow: '04 / WHAT I CAN DO',
  heading: 'Creative Capabilities.',
  subheading:
    'Combining creative storytelling with practical digital production to help brands and channels stand out.',
  pillars: [
    {
      number: '01',
      title: 'SOCIAL MEDIA CONTENT',
      accent: 'lime',
      items: [
        'Content ideation',
        'Short-form video concepts',
        'Instagram Reels & short-form video',
        'Storytelling and scripts',
        'Content calendars & caption copywriting',
      ],
    },
    {
      number: '02',
      title: 'AI CONTENT CREATION',
      accent: 'lavender',
      items: [
        'AI-generated images',
        'AI video generation',
        'Character-based storytelling',
        'Creative visual development',
      ],
    },
    {
      number: '03',
      title: 'DIGITAL PRESENCE',
      accent: 'offwhite',
      items: [
        'Website content presentation',
        'Digital platform experience',
        'Visual communication',
        'Online brand presentation',
      ],
    },
    {
      number: '04',
      title: 'ANALYTICS & GROWTH',
      accent: 'lime',
      items: [
        'Instagram Insights',
        'Engagement rate optimization',
        'A/B hook & thumbnail testing',
        'Organic reach strategy',
      ],
    },
  ],
};

export const experienceData = {
  eyebrow: '05 / BACKGROUND',
  heading: 'Professional Experience',
  note: '3.8+ years of professional experience across digital platforms, user-facing products, and collaborative delivery—providing a strong foundation for digital marketing and content production.',
  timeline: [
    {
      period: '2025 – Present',
      title: 'Freelance AI Content Creator & Digital Brand Consultant',
      focus: 'Independent Projects & Client Work',
      summary:
        'Developing short-form social media video concepts, dialogue-driven scripts, AI visual workflows, and client web presences focused on audience engagement and brand clarity.',
      tags: ['AI Content Creation', 'Short-Form Video', 'Digital Brand Presence'],
    },
    {
      period: 'Jan 2024 – Jul 2025',
      title: 'Senior UI Engineer — Cogniquest.ai',
      focus: 'Product UX & Team Leadership',
      summary:
        'Led user-facing digital product experiences, visual consistency, and a team of 3 frontend developers across interactive dashboards and engagement flows.',
      tags: ['Product UX', 'Team Leadership', 'Visual Consistency'],
    },
    {
      period: 'Feb 2023 – Jul 2023',
      title: 'Frontend Developer (Contractor) — HyperAffix',
      focus: 'Hospitality & Web Experience',
      summary:
        'Built responsive user-facing layouts and cohesive brand presentation for a homestay platform while mentoring junior developers.',
      tags: ['Responsive UX', 'Brand Presentation', 'Mentoring'],
    },
    {
      period: 'May 2021 – Jan 2023',
      title: 'Associate Software Engineer — Accenture',
      focus: 'Enterprise Digital Delivery',
      summary:
        'Supported structured enterprise digital workflows, stakeholder requirements, and cross-functional quality delivery.',
      tags: ['Digital Workflows', 'Stakeholder Alignment', 'Cross-Functional Delivery'],
    },
  ],
};

export const contactData = {
  eyebrow: '06 / CONTACT',
  heading: 'Have a Project or Opportunity in Mind?',
  supportingText:
    "I'm open to opportunities in social media marketing, AI content creation, digital marketing and creative projects.",
  languages: 'English • Hindi • Odia',
  ctaLabel: 'Send an Email',
};
