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
  phone: '+91 9776313563',
  phoneHref: 'tel:+919776313563',
  linkedin: 'https://www.linkedin.com/in/pradhanpratibha/',
  github: 'https://github.com/pratibhaxa',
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
      image: '/assets/projects/ai-social-character.jpg',
      alt: 'Stylized AI-generated creative character in cinematic warm studio lighting',
      accent: 'lavender',
    },
    {
      id: 'tile-short-video',
      tag: 'Short-Form Video',
      title: 'AI Video Production',
      subtitle: 'Concept to final cut',
      image: '/assets/hero/hero-studio-prism.jpg',
      alt: 'Creative studio composition evoking short-form video production and light',
      accent: 'lime',
    },
    {
      id: 'tile-storytelling',
      tag: 'Storytelling',
      title: 'StickMan-MD',
      subtitle: 'Relatable everyday stories',
      image: '/assets/projects/stickman-md.jpg',
      alt: 'Minimalist ink stick-figure storytelling artwork on warm textured paper',
      accent: 'offwhite',
    },
    {
      id: 'tile-social-clips',
      tag: 'Creative Clips',
      title: 'Clip-Tales',
      subtitle: 'Narrative short experiments',
      image: '/assets/projects/clip-tales.jpg',
      alt: 'Atmospheric storyboard frames representing short-form narrative clips',
      accent: 'dark',
    },
  ],
};

export const aboutData = {
  eyebrow: '01 / PROFILE',
  heading: 'A Little About Me.',
  paragraphs: [
    "I'm a digital-focused professional with approximately four years of overall professional experience across digital products, online platforms and independent creative projects.",
    'My interests have evolved towards social media, AI-powered content creation and digital marketing.',
    'I enjoy developing content ideas, experimenting with AI image and video generation, writing engaging scripts and exploring ways to turn creative concepts into compelling digital experiences.',
    'My combination of technical understanding and creative thinking allows me to approach digital content from both a production and user-experience perspective.',
  ],
  highlights: [
    {
      title: 'Digital experience',
      detail: 'Grounded in ~4 years of building and shaping user-facing online products.',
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
 * - Replace `liveUrl` with your actual Instagram / YouTube / Website URL
 * - Set `isPlaceholderUrl: false` once a live URL is added
 */
export const featuredProjects = [
  {
    id: 'project-01',
    number: '01',
    category: 'AI-POWERED SOCIAL MEDIA CONTENT',
    title: 'AI Character Storytelling & Reels',
    platform: 'Instagram',
    format: 'Short-Form Reels • Visual Series',
    description:
      'Development of AI-generated short-form storytelling concepts and visual content for social media.',
    showcase: [
      'AI-generated characters',
      'Reel concepts',
      'Scriptwriting',
      'Dialogue-driven storytelling',
      'Visual consistency',
      'AI video generation workflow',
    ],
    image: '/assets/projects/ai-social-character.jpg',
    imageAlt: 'AI-generated character portrait designed for Instagram short-form storytelling',
    videoSrc: '', // Optional: e.g. '/assets/videos/instagram-reel-01.mp4'
    liveUrl: '', // Placeholder: add Instagram profile or reel URL here
    urlPlaceholderLabel: 'Instagram Link Placeholder — Add Reel / Profile URL',
    accentColor: 'lavender',
    featured: true,
  },
  {
    id: 'project-02',
    number: '02',
    category: 'YOUTUBE SHORT-FORM CONTENT',
    title: 'StickMan-MD',
    platform: 'YouTube',
    format: 'YouTube Shorts • Illustrated Narrative',
    description:
      'Short-form storytelling focused on relatable situations, life lessons and everyday social experiences.',
    showcase: [
      'Video concepts',
      'Short-form scripts',
      'Storytelling',
      'Visual content development',
    ],
    image: '/assets/projects/stickman-md.jpg',
    imageAlt: 'Minimalist stick-figure storytelling illustration for StickMan-MD YouTube project',
    videoSrc: '', // Optional: e.g. '/assets/videos/stickman-md-short.mp4'
    liveUrl: '', // Placeholder: add StickMan-MD YouTube channel URL here
    urlPlaceholderLabel: 'YouTube Channel Placeholder — Add StickMan-MD URL',
    accentColor: 'lime',
    featured: true,
  },
  {
    id: 'project-03',
    number: '03',
    category: 'YOUTUBE CONTENT PROJECT',
    title: 'Clip-Tales',
    platform: 'YouTube',
    format: 'Short-Form Experiments • Narrative Clips',
    description:
      'Creative short-form content and storytelling experiments designed for digital audiences.',
    showcase: [
      'Creative hooks & pacing',
      'Visual narrative framing',
      'Audience-first scripting',
      'Short-form experimentation',
    ],
    image: '/assets/projects/clip-tales.jpg',
    imageAlt: 'Cinematic storyboard frames representing Clip-Tales YouTube storytelling project',
    videoSrc: '', // Optional: e.g. '/assets/videos/clip-tales-preview.mp4'
    liveUrl: '', // Placeholder: add Clip-Tales YouTube channel URL here
    urlPlaceholderLabel: 'YouTube Channel Placeholder — Add Clip-Tales URL',
    accentColor: 'lavender',
    featured: false,
  },
  {
    id: 'project-04',
    number: '04',
    category: 'DIGITAL BUSINESS PRESENCE',
    title: '3RootRealty',
    platform: 'Web Project',
    format: 'Digital Brand & Website Presentation',
    description:
      'A digital website project focused on presenting business information and establishing an online presence.',
    showcase: [
      'Brand information architecture',
      'Digital presence design',
      'Visual hierarchy & clarity',
      'Responsive web presentation',
    ],
    image: '/assets/projects/3root-realty.jpg',
    imageAlt: 'Modern architectural visual presentation for the 3RootRealty digital website project',
    videoSrc: '',
    liveUrl: '', // Placeholder: add 3RootRealty website URL here
    urlPlaceholderLabel: 'Website Link Placeholder — Add 3RootRealty URL',
    accentColor: 'lime',
    featured: false,
  },
];

/**
 * CREATIVE TOOLKIT
 * Presented as tools and creative workflows (no proficiency percentages).
 * Note: Add `{ name: 'Canva', ... }` here if confirmed as used.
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
      name: 'AI Image Generation',
      category: 'Visual Direction',
      workflow: 'Consistent character styling, storyboard frames, thumbnails, and editorial aesthetics.',
      badge: 'Visual Craft',
    },
    {
      name: 'AI Video Generation',
      category: 'Short-Form Production',
      workflow: 'End-to-end prompt-to-reel assembly tailored for Instagram Reels and YouTube Shorts.',
      badge: 'Reel Production',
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
        'Instagram and YouTube content',
        'Storytelling and scripts',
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
  ],
};

export const experienceData = {
  eyebrow: '05 / BACKGROUND',
  heading: 'Professional Experience',
  note: 'Approximately four years of professional experience across digital platforms, user-facing products, and collaborative delivery—providing a strong foundation for digital marketing and content production.',
  timeline: [
    {
      period: 'May 2021 – January 2023',
      title: 'Digital Product & Platform Projects',
      focus: 'Platform Delivery & Collaboration',
      summary:
        'Contributed to digital platform initiatives and user-facing web experiences, collaborating across product teams on structured delivery, usability, and clear digital communication.',
      tags: ['Digital Platforms', 'User-Facing Delivery', 'Team Collaboration'],
    },
    {
      period: 'February 2023 – July 2023',
      title: 'Digital Product & User Experience Projects',
      focus: 'User Experience & Interface Presentation',
      summary:
        'Focused on user-facing workflows, responsive presentation, and cross-functional project coordination to make digital touchpoints intuitive, cohesive, and engaging.',
      tags: ['User Experience', 'Project Coordination', 'Visual Presentation'],
    },
    {
      period: 'January 2024 – September 2025',
      title: 'Digital Product & Content Experience Projects',
      focus: 'Digital Experience, Coordination & Mentoring',
      summary:
        'Led and supported digital product and content-oriented experiences, bridging technical execution with creative presentation while mentoring peers and coordinating project milestones.',
      tags: ['Content Experience', 'Project Coordination', 'Mentoring'],
    },
  ],
};

export const contactData = {
  eyebrow: '06 / CONTACT',
  heading: 'Have a Project or Opportunity in Mind?',
  supportingText:
    "I'm open to opportunities in social media marketing, AI content creation, digital marketing and creative projects.",
  ctaLabel: 'Send an Email',
};
