import type { ImageMetadata } from 'astro';
import hurryUpPrint from '../assets/hurryupprint.jpg';
import nnns from '../assets/nnns.jpg';
import rsmg from '../assets/rsmg.jpg';
import mjj from '../assets/mjj.jpg';

export type Project = {
  name: string;
  description: string;
  tech: string[];
  image: ImageMetadata;
  imageAlt: string;
  code?: string;
  live?: string;
  // Set when the live site no longer responds.
  offline?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Hurry Up Print',
    description: 'An e-commerce print shop with user accounts, an admin dashboard, and pricing calculators.',
    tech: ['PHP', 'HTML5', 'CSS3', 'Materialize CSS', 'MySQL', 'JavaScript'],
    image: hurryUpPrint,
    imageAlt: 'Hurry Up Print website home page',
    code: 'https://github.com/wcolts2000/hup-client',
    offline: true,
  },
  {
    name: 'Northern Nevada Network Services',
    description: 'A website for a Wi-Fi network provider.',
    tech: ['React', 'Next.js', 'SCSS'],
    image: nnns,
    imageAlt: 'Northern Nevada Network Services website',
    code: 'https://github.com/wcolts2000/nnns',
    offline: true,
  },
  {
    name: 'Reno Social Media Group',
    description: 'A landing page for a social media marketing company.',
    tech: ['HTML5', 'CSS3', 'Animate.css', 'WOW.js', 'PHP'],
    image: rsmg,
    imageAlt: 'Reno Social Media Group website',
    code: 'https://github.com/wcolts2000/rsmg',
    offline: true,
  },
  {
    name: 'Mike and Judy’s Jewels',
    description: 'An e-commerce jewelry store.',
    tech: ['PHP', 'OpenCart'],
    image: mjj,
    imageAlt: 'Mike and Judy’s Jewels website',
    offline: true,
  },
];
