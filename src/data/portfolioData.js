/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO DATA — the single source of truth for the website.
 *  Edit anything here; every section reads from this file.
 *
 *  Optional fields are `null` until you supply them. The UI hides
 *  whatever is missing instead of showing placeholders:
 *    • profile.photo      → put your photo in /public (e.g. /profile.jpg)
 *    • profile.resume     → put your PDF in /public (e.g. /Harshvardhan-Sathe-Resume.pdf)
 *    • profile.email      → enables the contact form + email links
 *    • project.image      → screenshot in /public/projects/… (replaces the cover art)
 *    • project.repo       → shows a "Source" button on the project
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Harshvardhan Sathe',
  firstName: 'Harshvardhan',
  lastName: 'Sathe',
  initials: 'HS',
  role: 'Computer Engineering Student · MERN Stack Developer',
  headline: 'Building digital experiences through code, curiosity & creativity.',
  intro:
    'Computer Engineering student and developer focused on building practical web experiences, exploring modern technologies, and solving real-world problems.',
  location: 'Pune, Maharashtra, India',
  locationShort: 'Pune, India',
  photo: '/profile.jpg',
  photoWebp: '/profile.webp', // optional smaller version, used when the browser supports it
  resume: null, // e.g. '/Harshvardhan-Sathe-Resume.pdf'
  email: null, // e.g. 'you@example.com'
};

export const socials = {
  linkedin: {
    label: 'LinkedIn',
    handle: 'harshwardhan-sathe',
    url: 'https://www.linkedin.com/in/harshwardhan-sathe-085859367/',
    cta: 'View LinkedIn Profile',
    blurb:
      'Professional background, internship experience, and updates on what I am learning and building.',
  },
  github: {
    label: 'GitHub',
    handle: 'harshwardhansathe2007-cmyk',
    url: 'https://github.com/harshwardhansathe2007-cmyk',
    cta: 'Explore GitHub',
    blurb: 'Repositories, experiments and code from my coursework and personal projects.',
  },
  leetcode: {
    label: 'LeetCode',
    handle: 'Harshvardhansathe',
    url: 'https://leetcode.com/u/Harshvardhansathe/',
    cta: 'View LeetCode Profile',
    blurb: 'Where I practise data structures, algorithms and problem-solving.',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  paragraphs: [
    'I am a second-year B.Tech Computer Engineering student at Zeal College of Engineering and Research, Pune. My path into engineering started with a Diploma in Computer Technology from Government Polytechnic Nashik, which I completed with 91.11%. Those years gave me a solid base in programming and in how software systems fit together.',
    'As a MERN Stack Intern at Sumago Infotech, I worked on real website projects for actual organisations. That experience showed me how much I enjoy taking an idea from a design to something live that people can use.',
    'I like building practical applications, understanding how things work under the hood, and steadily widening what I know, from React interfaces and Node.js APIs to databases, containers and cloud basics.',
  ],
  facts: [
    { label: 'Currently', value: 'B.Tech Computer Engineering, Second Year' },
    { label: 'College', value: 'Zeal College of Engineering and Research, Narhe, Pune' },
    { label: 'Class', value: 'SYCOE, Division E' },
    { label: 'Based in', value: 'Pune, Maharashtra, India' },
  ],
};

export const education = [
  {
    title: 'B.Tech, Computer Engineering',
    institute: 'Zeal College of Engineering and Research',
    place: 'Narhe, Pune',
    detail: 'Second Year · SYCOE, Division E',
    status: 'Pursuing',
  },
  {
    title: 'Diploma, Computer Technology',
    institute: 'Government Polytechnic Nashik',
    place: 'Nashik',
    detail: '91.11%',
    status: 'Completed',
  },
];

/**
 * `icon` = a Simple Icons slug (see components/TechIcon.jsx) or a
 * lucide fallback key. Unknown keys render a clean monogram.
 */
export const skillGroups = [
  {
    id: 'languages',
    title: 'Programming Languages',
    note: 'Foundations from diploma and degree coursework.',
    items: [
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'Java', icon: 'openjdk' },
      { name: 'Advanced Java', icon: 'openjdk' },
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    note: 'Interfaces that are responsive, accessible and fast.',
    items: [
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'React Router', icon: 'reactrouter' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    note: 'Server-side logic and APIs.',
    items: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    note: 'Document and relational data stores.',
    items: [
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    note: 'Shipping, versioning and infrastructure.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Redis', icon: 'redis' },
      { name: 'JWT', icon: 'jsonwebtokens' },
      { name: 'CI/CD', icon: 'cicd' },
      { name: 'AWS Basics', icon: 'cloud' },
    ],
  },
];

export const experience = [
  {
    company: 'Sumago Infotech Pvt Ltd',
    role: 'MERN Stack Intern',
    period: null, // e.g. 'Jan 2026 – Jun 2026'
    location: null, // e.g. 'Nashik / On-site'
    summary:
      'Worked on real-world website development projects for organisations, contributing to live websites and web applications delivered by the company.',
    highlights: [
      'Contributed to production websites now live for institutes and organisations, including the projects featured below.',
      'Gained practical exposure to the MERN workflow: building React interfaces, working with APIs, and shipping to real deployments.',
      'Scored 200/200 in the internship evaluation.',
    ],
    stack: ['React.js', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
];

/**
 * Projects. `treatment` selects a different visual layout for each card.
 * `tech` lists only technologies verified for that project.
 */
export const projects = [
  {
    id: 'fdcm',
    title: 'FDCM Forest Project',
    kicker: 'Web application · Admin platform',
    url: 'https://fdcm.betaprojects.in/',
    domain: 'fdcm.betaprojects.in',
    description:
      'An admin frontend for forest-department commerce management. It brings day-to-day operations into a single React interface: inventory, depots, species, pricing, invoices, payments, logistics and reports.',
    modules: [
      'Dashboard',
      'Inventory',
      'Depots',
      'Species',
      'Pricing',
      'Invoices',
      'Payments',
      'Logistics',
      'Customers',
      'Reports',
      'Users',
      'Notifications',
    ],
    tech: ['React', 'Vite', 'Redux Toolkit', 'TanStack Query', 'React Router', 'Tailwind CSS', 'Socket.IO'],
    image: null,
    repo: null,
    treatment: 'feature',
  },
  {
    id: 'flowid',
    title: 'FlowId',
    kicker: 'Company website · Netherlands',
    url: 'https://flowid.sumagodemo.com/',
    domain: 'flowid.sumagodemo.com',
    description:
      'A website built for FlowId, a client based in the Netherlands. I worked on it during my internship at Sumago Infotech.',
    tech: [],
    image: null,
    repo: null,
    treatment: 'dark',
  },
  {
    id: 'kkw',
    title: 'K. K. Wagh Polytechnic',
    kicker: 'Institutional website · Education',
    url: 'https://kkwpoly.betaprojects.in/',
    domain: 'kkwpoly.betaprojects.in',
    description:
      'A website for K. K. Wagh Polytechnic that presents the institute to students, parents and visitors online.',
    tech: [],
    image: null,
    repo: null,
    treatment: 'split',
  },
  {
    id: 'met',
    title: 'MET College',
    kicker: 'Institutional website · Education',
    url: 'https://met.betaprojects.in/',
    domain: 'met.betaprojects.in',
    description:
      'A college website for MET that gives prospective students and the wider community a public face for the institution.',
    tech: [],
    image: null,
    repo: null,
    treatment: 'split-reverse',
  },
  {
    id: 'munde',
    title: 'Munde Institute',
    kicker: 'Institutional website · Education',
    url: 'https://mundeinstitute.betaprojects.in/',
    domain: 'mundeinstitute.betaprojects.in',
    description:
      'A website for Munde Institute that presents the institute and its offerings online.',
    tech: [],
    image: null,
    repo: null,
    treatment: 'wide',
  },
];

export const achievements = [
  {
    value: '91.11%',
    title: 'Diploma in Computer Technology',
    context: 'Government Polytechnic Nashik',
  },
  {
    value: 'First Rank',
    title: 'GPN Batch 2026',
    context: 'Government Polytechnic Nashik',
  },
  {
    value: 'Star Performance',
    title: 'Star Performance Award',
    context: 'GPN Batch 2026',
  },
  {
    value: 'Excellence',
    title: 'Excellence Project Award',
    context: 'Recognised for project work',
  },
  {
    value: '200/200',
    title: 'Internship Evaluation',
    context: 'MERN Stack Internship, Sumago Infotech',
  },
];

export const seo = {
  title: 'Harshvardhan Sathe | Computer Engineering Student & MERN Developer',
  description:
    'Portfolio of Harshvardhan Sathe, a Computer Engineering student and MERN stack developer from Pune, India. Projects, skills, experience and achievements.',
};
