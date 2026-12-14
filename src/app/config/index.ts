import { PortfolioConfig } from '@/app/types/config';
import { socials } from '@/app/config/socials';
import { skills } from '@/app/config/skills';
import { projects } from '@/app/config/projects';

/**
 * Default portfolio configuration
 * Edit this file to customize your portfolio
 */
export const portfolioConfig: PortfolioConfig = {
  siteMetadata: {
    title: 'Ditamed',
    description: 'Portfolio of Nguyễn Duy Tâm, Full-stack Developer',
    author: 'Ditamed',
  },

  navigation: {
    logo: {
      text: 'NDT',
    },
    links: [
      { href: 'home', label: 'Home' },
      { href: 'about', label: 'About' },
      { href: 'projects', label: 'Projects' },
      { href: 'skills', label: 'Skills' },
      { href: 'connect', label: 'Connect' },
    ],
  },

  sections: {
    home: {
      greeting: "Hi, I'm",
      name: 'Nguyễn Duy Tâm',
      typingTexts: ['Full-stack Development', 'Web & Mobile Applications'],
      description:
        'Full-stack Developer building responsive web and mobile applications, with experience across frontend development, REST API integration, databases, and backend services.',
      scrollIndicatorText: 'Scroll to explore',
    },

    about: {
      title: 'About',
      subtitle: 'Me',

      bio: [
        "Hi, I'm Nguyễn Duy Tâm, a Full-stack Developer in Ho Chi Minh City. I build responsive applications and connect user-facing experiences with APIs, data, and backend services.",

        'I have worked with ReactJS, Next.js, TypeScript, JavaScript, HTML, and CSS, and integrated REST APIs and backend services. My experience includes healthcare storefronts, customer booking flows, client projects, and learning platforms.',

        'Recent work includes reducing clinic storefront page load time by 90%, cutting revision rounds by 70%, and contributing to an LMS with a RAG-based AI Tutor.',
      ],

      details: [
        { label: 'Location', value: 'Ho Chi Minh City' },
        { label: 'Focus', value: 'Full-stack Development' },
      ],

      qualities: [
        {
          icon: 'Rocket',
          title: 'Healthcare Digital Solutions',
          description:
            'Researched and proposed healthcare digital transformation solutions, with five proposals adopted.',
          gradient: 'from-emerald-500 to-blue-500',
        },
        {
          icon: 'Code',
          title: 'Responsive Interfaces',
          description:
            'Builds responsive web experiences with ReactJS, Next.js, TypeScript, JavaScript, HTML, and CSS.',
          gradient: 'from-blue-500 to-violet-500',
        },
        {
          icon: 'Lightbulb',
          title: 'Backend & API Integration',
          description:
            'Connects frontend workflows with REST APIs, backend services, and Zalo Mini Apps using the ZMP SDK.',
          gradient: 'from-purple-500 to-indigo-500',
        },
        {
          icon: 'BarChart3',
          title: 'Full-stack Projects',
          description:
            'Contributes to end-to-end projects with Next.js, NestJS, Prisma, Supabase, and RAG-based AI features.',
          gradient: 'from-indigo-500 to-cyan-500',
        },
      ],
    },

    projects: {
      title: 'My',
      subtitle: 'Projects',
      description:
        'Selected web and mobile projects spanning learning platforms, company websites, and location-based travel experiences.',
      projects: projects,
      viewMoreButton: {
        label: 'View More Projects',
        url: 'https://github.com/DiTamed',
      },
    },

    skills: {
      title: 'Technical',
      subtitle: 'Skills',
      description:
        "I've gained proficiency in various technologies throughout my career. Here are the key tools and frameworks I use to build exceptional products.",
      categories: skills,
    },

    connect: {
      title: 'Connect',
      subtitle: 'With Me',
      description:
        'Feel free to connect with me on these platforms to discuss tech, share ideas, or just say hello!',
      socials: socials,
    },
  },

  footer: {
    copyright: `© ${new Date().getFullYear()}. All rights reserved.`,
    tagline: 'Designed and built with ❤️',
  },
};

export default portfolioConfig;
