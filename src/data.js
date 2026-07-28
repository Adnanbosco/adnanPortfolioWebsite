import { GitHub } from '@mui/icons-material';
import adnanP1Image from './images/adnan-p1.png';
import adnanP2Image from './images/adnan-p2.png';
import adnanP3Image from './images/adnan-p3.png';
import adnanP4Image from './images/adnan-p4.png';
import adnanP5Image from './images/adnan-p5.png';
import adnanP6Image from './images/adnan-p6.png';
import adnanP7Image from './images/adnan-p7.png';



export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '/projects', isRoute: true },
  // { label: 'Reviews', href: '#reviews' },
  // { label: 'Blog', href: '#blog' },
  // { label: 'Contact', href: '#contact' },
];

export const skills = [
  {
    title: 'Familiar With',
    description:
      'VSCodeEditor, PostMan, Strapi, WordPress, GitHub, MUI, D3charts, AI Prompting',
    icon: 'design',
  },
  {
    title: 'Frontend',
    description:
      'HTML5, CSS3, JavaScript, BootStrap, React.js',
    icon: 'code',
    highlight: true,
  },
  {
    title: 'Backend',
    description:
      'MongoDB, SQL, Node.js',
    icon: 'rocket',
  },
];

export const projects = [
  {
    slug: 'Furni E-commerce Website',
    title: 'Furni E-commerce Website',
    category: 'full stack',
    tags: ['Strapi', 'Node', 'JavaScrpit', 'HTML5', 'CSS3', 'JSON'],
    description:
      'A responsive furniture e-commerce frontend built with vanilla JS and a Strapi backend, featuring a configurable offline/live data-source toggle for seamless local development.',
    longDescription: ['Furnish (frontend-live-api) is a multi-page e-commerce website for a furniture brand, covering the full customer journey — home, shop, product listings, cart, checkout, and order confirmation — built with vanilla JavaScript, HTML, and CSS, and originally wired to a Strapi backend for dynamic content like products, services, testimonials, and team members.'],
    image: adnanP1Image,
    featured: true,
    netlifyLink:'https://adnan-p1.netlify.app',
    gitLink:'https://github.com/Adnanbosco/furniProjectFrontend'
  },
  {
    slug: 'D3 Charts Library',
    title: 'D3 Charts Library',
    category: 'react',
    tags: ['React.js', 'D3.js', 'JSON'],
    description:
      'An interactive D3.js data visualization project featuring custom charts, tooltips, and dynamic gradients',
    longDescription: [
      'This project highlights my ability to build interactive data visualizations using D3.js. It includes custom chart implementations such as stacked area graphs, gradient fills, and responsive tooltips that enhance user interaction. The focus was on creating clean, scalable visual logic that can adapt to different datasets while maintaining performance and clarity. By combining D3’s powerful data‑binding with modern frontend practices, the project demonstrates skills in data manipulation, SVG rendering, and UI/UX optimization for visual storytelling. It’s a strong example of how I can transform raw data into meaningful, engaging insights through code.'
    ],
    image: adnanP2Image,
    featured: false,
    netlifyLink:'https://adnan-p2.netlify.app',
    gitLink:'https://github.com/Adnanbosco/d3ReactProject'
  },
  {
    slug: 'Interactive Performance Dashboard ',
    title: 'Interactive Performance Dashboard ',
    category: 'JavaScript',
    tags: ['JavaScript', 'JSON', 'HTML5', 'CSS3'],
    description:
      'A responsive admin dashboard built with HTML, CSS, and vanilla JavaScript featuring authentication, dynamic data management, interactive UI components, and a modern user experience.',
    longDescription: [
      'JavaScript Dashboard is a fully responsive admin dashboard application developed using HTML, CSS, and pure JavaScript without relying on frontend frameworks. The project demonstrates strong proficiency in DOM manipulation, modular JavaScript, local storage management, and responsive UI development.',
      'The dashboard includes a complete authentication flow, dynamic data rendering from JSON, interactive tables, reusable UI components, and a clean, modern interface. It focuses on performance, maintainable code structure, and seamless user experience across desktop and mobile devices. The project highlights core frontend development skills by implementing real-world dashboard functionality using only native web technologies.'
    ],
    image: adnanP3Image,
    featured: false,
    netlifyLink:'https://adnan-p3.netlify.app',
    gitLink:'https://github.com/Adnanbosco/Custom-Dashboard'
  },
  {
    slug: 'Bootstrap Templates',
    title: 'Bootstrap Templates',
    category: 'Bootstrap',
    tags: ['Bootstrap'],
    description:
      'Built over 21 reusable and responsive Bootstrap components, including headers, footers, cards, forms, and pricing sections.',
    longDescription: [
      'Built a library of over 21 reusable and responsive Bootstrap components — including headers, footers, cards, forms, and pricing sections — designed to be modular, customizable, and mobile‑friendly. These components were developed to streamline UI development, ensure design consistency across pages, and accelerate future project builds by providing a ready‑to‑use toolkit of common interface elements.'
    ],
    image: adnanP4Image,
    featured: false,
    netlifyLink:'https://adnan-p4.netlify.app',
    gitLink:'https://github.com/Adnanbosco/bootstrap-project'
  },
  {
    slug: 'Active Website',
    title: 'Active Website',
    category: 'HTML5',
    tags: ['Javascript', 'HTML5', 'CSS3'],
    description:
      'Developed a one-page responsive website.',
    longDescription: [
      'Focused on creating a pixel-perfect replica while strengthening my HTML structure and CSS fundamentals.',
    ],
    image: adnanP5Image,
    featured: false,
    netlifyLink:'https://adnan-p5.netlify.app',
    gitLink:'https://github.com/Adnanbosco/Active-Website'
  },
  {
    slug: 'Impact Website',
    title: 'Impact Website',
    category: 'HTML5',
    tags: ['HTML5', 'CSS3'],
    description:
      'Developed a one-page responsive website.',
    longDescription: ['Focused on creating a pixel-perfect replica while strengthening my HTML structure and CSS fundamentals.'],
    image: adnanP6Image,
    featured: true,
    netlifyLink:'https://adnan-p6.netlify.app',
    gitLink:'https://github.com/Adnanbosco/impactProject'
  },
  {
    slug: 'Baker Website',
    title: 'Baker Website',
    category: 'HTML5',
    tags: ['HTML5', 'CSS3'],
    description:
      'Developed a one-page responsive website.',
    longDescription: [
      'Focused on creating a pixel-perfect replica while strengthening my HTML structure and CSS fundamentals.',
    ],
    image: adnanP7Image,
    featured: false,
    netlifyLink:'https://adnan-p7.netlify.app',
    gitLink:'https://github.com/Adnanbosco/bakerProject'
  },
  
];

export const languages = [
  'English', 'Hindi', 'Gujarati',
];

export const testimonials = [
  {
    quote:
      'Eliott delivered our redesign in record time and the quality blew us away. Our conversion rate jumped noticeably in the first month.',
    name: 'Sarah Müller',
    role: 'CPO, Novu',
    avatar: 'https://i.pravatar.cc/80?img=11',
    rating: 5,
  },
  {
    quote:
      'Working with Eliott is a dream. He asks the right questions early, moves fast, and the final result always exceeds what we imagined.',
    name: 'Thomas Renault',
    role: 'Founder, Finlo',
    avatar: 'https://i.pravatar.cc/80?img=52',
    rating: 5,
    highlight: true,
  },
  {
    quote:
      'We had a tight deadline and a vague brief. Eliott turned both into a polished site in under two weeks — clean code, zero hand-holding needed.',
    name: 'Camille Dufresne',
    role: 'Creative Director, Orea',
    avatar: 'https://i.pravatar.cc/80?img=47',
    rating: 5,
  },
];

export const blogPosts = [
  {
    category: 'Design',
    date: 'Mar 8, 2025',
    title: 'Why I moved from heavy CSS frameworks to a leaner setup',
    excerpt:
      'After years of fighting specificity wars, here is what finally pushed me to simplify my styling stack.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80',
  },
  {
    category: 'Dev',
    date: 'Feb 21, 2025',
    title: 'Building a design system from scratch in a weekend',
    excerpt:
      'Tokens, components and docs — the process I follow to spin up a coherent system in about 48 hours.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=700&q=80',
  },
  {
    category: 'Freelance',
    date: 'Jan 14, 2025',
    title: 'Five lessons from my first year of full-time freelancing',
    excerpt:
      'Contracts, pricing and scope creep — a few things nobody warns you about before you go solo.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80',
  },
];
