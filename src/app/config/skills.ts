import { Skill } from '../types/types';

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const integrationIcon = 'https://cdn-icons-png.flaticon.com/512/2165/2165004.png';

export const skills: Skill[] = [
  {
    category: 'Frontend',
    technologies: [
      { name: 'ReactJS', color: '#61DAFB', icon: devicon('react') },
      { name: 'Next.js', color: '#000000', icon: devicon('nextjs') },
      { name: 'TypeScript', color: '#3178C6', icon: devicon('typescript') },
      { name: 'JavaScript', color: '#F7DF1E', icon: devicon('javascript') },
      { name: 'HTML5', color: '#E34F26', icon: devicon('html5') },
      { name: 'CSS3', color: '#1572B6', icon: devicon('css3') },
      { name: 'Tailwind CSS', color: '#06B6D4', icon: devicon('tailwindcss') },
      { name: 'React Query', color: '#FF4154', icon: devicon('react') },
    ],
  },
  {
    category: 'Backend',
    technologies: [
      { name: 'NestJS', color: '#E0234E', icon: devicon('nestjs') },
      { name: 'REST API', color: '#0DB3B3', icon: integrationIcon },
      { name: 'RAG', color: '#8B5CF6', icon: integrationIcon },
    ],
  },
  {
    category: 'Database',
    technologies: [
      { name: 'Prisma', color: '#2D3748', icon: devicon('prisma') },
      { name: 'Supabase', color: '#3ECF8E', icon: devicon('supabase') },
    ],
  },
  {
    category: 'Mobile Development',
    technologies: [
      { name: 'React Native', color: '#61DAFB', icon: devicon('react') },
      { name: 'Zalo Mini Apps / ZMP SDK', color: '#0068FF', icon: integrationIcon },
    ],
  },
  {
    category: 'Tools & DevOps',
    technologies: [
      { name: 'Git', color: '#F05032', icon: devicon('git') },
      { name: 'GitHub', color: '#181717', icon: devicon('github') },
      { name: 'Vercel', color: '#000000', icon: devicon('vercel') },
    ],
  },
  {
    category: 'Integration & Services',
    technologies: [
      { name: 'Haravan / Liquid', color: '#4F46E5', icon: devicon('html5') },
      { name: 'PayOS · MoMo · ZaloPay', color: '#16A34A', icon: integrationIcon },
      { name: 'GPS Maps · Text-to-Speech', color: '#2563EB', icon: integrationIcon },
    ],
  },
];
