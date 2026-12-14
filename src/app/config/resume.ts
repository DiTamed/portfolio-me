import type { ResumeContent } from '@/app/types/resume';

export const resumeContent: ResumeContent = {
  header: {
    firstName: 'NGUYỄN DUY',
    lastName: 'TÂM',
    title: 'Full-stack Developer',
    tagline: '// Web & Mobile Applications',
    contacts: [
      { kind: 'plain', text: 'Ho Chi Minh City, Vietnam' },
      { kind: 'plain', text: '0369231746' },
      {
        kind: 'link',
        text: 'ndtam04@gmail.com',
        href: 'mailto:ndtam04@gmail.com',
      },
      {
        kind: 'link',
        text: 'github.com/DiTamed',
        href: 'https://github.com/DiTamed',
      },
    ],
  },

  sectionTitles: {
    careerPath: 'Profile',
    experience: 'Work Experience',
    projects: 'Projects',
    education: 'Education',
    skills: 'Technical Skills',
    languages: 'Languages',
    awards: 'Awards',
  },

  careerPath: {
    lines: [
      [
        {
          kind: 'text',
          text: 'Full-stack Developer with a strong frontend foundation, experienced in building ',
        },
        { kind: 'strong', text: 'responsive web applications and Zalo Mini Apps' },
        { kind: 'text', text: ' for healthcare, education, and client projects.' },
      ],
      [
        { kind: 'text', text: 'Skilled in ' },
        {
          kind: 'strong',
          text: 'ReactJS, Next.js, TypeScript, JavaScript, HTML, and CSS',
        },
        { kind: 'text', text: ', with experience integrating REST APIs and backend services.' },
      ],
      [
        { kind: 'text', text: 'Delivered measurable improvements, including a ' },
        { kind: 'strong', text: '90% reduction in page load time' },
        { kind: 'text', text: ' and 70% fewer revision rounds.' },
      ],
    ],
  },

  experience: [
    {
      company: 'Van Thanh Medical Investment Joint Stock Company',
      dateRange: 'Dec 2025 — May 2026 · Ho Chi Minh City',
      role: 'Front-end Developer',
      summary:
        'Sole developer of a Zalo Mini App integrated with the website appointment booking system, alongside clinic storefront development.',
      bullets: [
        [
          { kind: 'text', text: 'Designed and developed a ' },
          { kind: 'strong', text: 'Zalo Mini App as the sole developer' },
          {
            kind: 'text',
            text: ', integrating it with the website appointment booking system to streamline booking and registration.',
          },
        ],
        [
          { kind: 'text', text: 'Customized and maintained ' },
          { kind: 'strong', text: '5 clinic storefronts on Haravan' },
          {
            kind: 'text',
            text: ' using Liquid, HTML, CSS, and JavaScript, reducing page load time by ',
          },
          { kind: 'strong', text: '90%' },
          { kind: 'text', text: '.' },
        ],
        [
          {
            kind: 'text',
            text: 'Researched and proposed digital transformation solutions for healthcare; ',
          },
          { kind: 'strong', text: '5 proposals were adopted' },
          { kind: 'text', text: '.' },
        ],
      ],
      tags: ['Zalo Mini App', 'Haravan', 'Liquid', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      company: 'Theta Business Solution Co., Ltd.',
      dateRange: 'Jun 2025 — Nov 2025 · Ho Chi Minh City',
      role: 'Front-end Developer',
      summary:
        'Delivered three client projects across two industries using ReactJS and custom Zalo Mini Apps.',
      bullets: [
        [
          {
            kind: 'text',
            text: 'Built responsive interfaces in ReactJS, JavaScript, HTML5, and CSS3 from business requirements, reducing revision rounds by ',
          },
          { kind: 'strong', text: '70%' },
          { kind: 'text', text: '.' },
        ],
        [
          { kind: 'text', text: 'Integrated REST APIs and met sprint deadlines across ' },
          { kind: 'strong', text: '3 client projects in 2 industries' },
          { kind: 'text', text: ', including custom Zalo Mini Apps built with the ZMP SDK.' },
        ],
        [
          {
            kind: 'text',
            text: 'Aligned UX flows with functional specifications and earned client sign-off on first review in ',
          },
          { kind: 'strong', text: 'all 3 projects' },
          { kind: 'text', text: '.' },
        ],
      ],
      tags: ['ReactJS', 'JavaScript', 'HTML5', 'CSS3', 'ZMP SDK', 'Zalo Mini Apps', 'REST API'],
    },
  ],

  projects: [
    {
      title: 'LMS with RAG-based AI Tutor',
      subtitle: [
        {
          kind: 'text',
          text: 'Full-stack Developer (frontend lead) · Team of 2 · Jun 2026 — Present',
        },
      ],
      linkLabel: 'uit-lms.vercel.app',
      linkHref: 'https://uit-lms.vercel.app',
      bullets: [
        [
          { kind: 'text', text: 'Building responsive, role-based dashboards for ' },
          { kind: 'strong', text: 'admin, teacher, and student' },
          {
            kind: 'text',
            text: ' roles, including course player, progress tracking, quizzes, and assignments.',
          },
        ],
        [
          { kind: 'text', text: 'Integrated ' },
          { kind: 'strong', text: '10 REST API endpoints' },
          {
            kind: 'text',
            text: ', Vietnamese/English i18n, multi-tenant request headers, and timezone handling.',
          },
        ],
        [
          {
            kind: 'text',
            text: 'Contributing to the NestJS RAG AI Tutor and designing an evaluation of ',
          },
          { kind: 'strong', text: '4 retrieval setups' },
          { kind: 'text', text: '.' },
        ],
      ],
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Query', 'NestJS', 'REST API', 'RAG'],
    },
    {
      title: 'Duong Nguyen Huynh — Company Website',
      subtitle: [{ kind: 'em', text: 'Freelance Full-stack Developer' }],
      linkLabel: 'duongnguyenhuynh.com',
      linkHref: 'https://duongnguyenhuynh.com/',
      bullets: [
        [
          {
            kind: 'text',
            text: 'Built and deployed an end-to-end company website to present the business, products, and services, and support customer inquiries.',
          },
        ],
        [
          { kind: 'text', text: 'Developed the frontend with ' },
          { kind: 'strong', text: 'Next.js and TypeScript' },
          {
            kind: 'text',
            text: ', using Prisma and Supabase for data; configured SEO and site structure to improve search visibility.',
          },
        ],
      ],
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'SEO'],
    },
    {
      title: 'Viet Adventures Travel App',
      subtitle: [{ kind: 'text', text: 'Front-end Developer · Sep 2024 — Dec 2024' }],
      linkLabel: 'HIST 2024 award feature',
      linkHref:
        'https://caodang.fpt.edu.vn/tin-tuc-poly/sinh-vien-fpt-polytechnic-toa-sang-tai-cuoc-thi-khoi-nghiep-doi-moi-sang-tao-du-lich.html',
      bullets: [
        [
          { kind: 'text', text: 'Built a quest-based travel app that won ' },
          { kind: 'strong', text: '1st Prize at HIST 2024' },
          { kind: 'text', text: '.' },
        ],
        [
          { kind: 'text', text: 'Integrated three payment gateways: ' },
          { kind: 'strong', text: 'PayOS, MoMo, and ZaloPay' },
          { kind: 'text', text: '.' },
        ],
        [
          {
            kind: 'text',
            text: 'Implemented GPS tracking, arrival detection, interactive maps, and Text-to-Speech audio guides.',
          },
        ],
      ],
      tags: ['React Native', 'PayOS', 'MoMo', 'ZaloPay', 'GPS Maps', 'Text-to-Speech'],
    },
  ],

  education: [
    {
      degree: 'B.Sc. Information Technology',
      school: 'University of Information Technology (UIT) — VNU-HCM',
      date: '2025 — 2027',
      specialization: 'Information Technology',
      thesisTitle: 'LMS with RAG-based AI Tutor',
    },
    {
      degree: 'Applied B.Sc. Software Engineering',
      school: 'FPT Polytechnic College',
      date: '2022 — 2024',
      specialization: 'Mobile Application Development',
      thesisTitle: 'Viet Adventures — Self-Guided Travel Mobile Application',
    },
  ],

  skillGroups: [
    {
      label: 'Frontend & Mobile',
      highlight: true,
      items: [
        'ReactJS',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'React Native',
      ],
    },
    {
      label: 'APIs & AI',
      highlight: false,
      items: ['REST APIs', 'NestJS', 'RAG', 'React Query'],
    },
    {
      label: 'Platforms & Integrations',
      highlight: false,
      items: ['Haravan', 'Liquid', 'ZMP SDK', 'Prisma', 'Supabase', 'PayOS', 'MoMo', 'ZaloPay'],
    },
    {
      label: 'Tools & Workflow',
      highlight: false,
      items: ['Git', 'GitHub', 'Vercel', 'GPS Maps', 'Text-to-Speech'],
    },
  ],

  languages: [
    { name: 'Vietnamese', level: 'Native', pct: 100 },
    { name: 'English', level: 'Technical Reading & Comprehension', pct: 50 },
  ],

  awards: ['1st Prize — HIST 2024 (Viet Adventures Travel App)'],

  footer: {
    fullName: 'NGUYỄN DUY TÂM',
    roleLabel: 'Full-stack Developer',
    locationDate: 'HO CHI MINH CITY · 2026',
  },
};
