import { Project } from '../types/types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'LMS with RAG-based AI Tutor',
    description:
      'A role-based learning platform for administrators, teachers, and students, with a course player, progress tracking, quizzes, assignments, and a RAG-based AI Tutor.',
    role: 'Full-stack Developer (frontend lead) · Team of 2',
    problem:
      'Build a responsive learning experience for three user roles while integrating course workflows with a multi-tenant backend and an AI tutoring service.',
    highlights: [
      'Building responsive dashboards for admin, teacher, and student roles with Next.js, TypeScript, and Tailwind CSS.',
      'Developed course player, progress tracking, quiz, and assignment experiences.',
      'Integrated 10 REST API endpoints, Vietnamese/English i18n, multi-tenant request headers, and timezone handling.',
      'Contributing to the NestJS RAG AI Tutor and designing an evaluation of four retrieval setups.',
    ],
    impact:
      'Brings course delivery, assessment, progress tracking, and AI-assisted learning together in one platform.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Query', 'NestJS', 'REST API', 'RAG'],
    liveLink: 'https://uit-lms.vercel.app',
    githubLink: '',
    type: 'Full-stack Web Development',
  },
  {
    id: 2,
    title: 'Duong Nguyen Huynh — Company Website',
    description:
      'An end-to-end company website presenting the business, its products and services, and customer inquiry options.',
    role: 'Freelance Full-stack Developer',
    problem:
      'Create a clear company presence online and make it easier for customers to discover services and get in touch.',
    highlights: [
      'Built and deployed the company website with Next.js and TypeScript.',
      'Used Prisma and Supabase for data handling.',
      'Configured SEO and site structure to improve search visibility.',
    ],
    impact:
      'Delivered a deployed website that presents the company and supports customer inquiries.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'SEO'],
    liveLink: 'https://duongnguyenhuynh.com/',
    githubLink: '',
    type: 'Full-stack Web Development',
  },
  {
    id: 3,
    title: 'Viet Adventures Travel App',
    description:
      'A quest-based travel app that combines location-aware exploration, interactive maps, payment options, and audio guides.',
    role: 'Front-end Developer · Sep 2024 – Dec 2024',
    problem:
      'Make self-guided travel more interactive through location-based quests, destination information, and convenient mobile payments.',
    highlights: [
      'Won 1st Prize at HIST 2024.',
      'Integrated PayOS, MoMo, and ZaloPay payment gateways.',
      'Implemented GPS tracking, arrival detection, and interactive maps.',
      'Added Text-to-Speech audio guides.',
    ],
    impact: 'Delivered a quest-based travel experience recognized with 1st Prize at HIST 2024.',
    tags: ['React Native', 'PayOS', 'MoMo', 'ZaloPay', 'GPS Maps', 'Text-to-Speech'],
    liveLink:
      'https://caodang.fpt.edu.vn/tin-tuc-poly/sinh-vien-fpt-polytechnic-toa-sang-tai-cuoc-thi-khoi-nghiep-doi-moi-sang-tao-du-lich.html',
    githubLink: '',
    type: 'Mobile Application',
  },
];
