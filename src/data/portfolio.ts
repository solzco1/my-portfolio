export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
  imageGradient: "violet" | "blue" | "cyan";
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
}

export const personalInfo = {
  name: "Solange Coker",
  title: "Marketing Professional",
  subtitle: "Learning to build with AI and Next.js",
  tagline: "Driving growth. Building an impact that matters.",
  email: "solangecoker@hotmail.com",
  location: "Trinidad and Tobago",
  github: "https://github.com/solzco1",
  linkedin: "https://www.linkedin.com/in/solange-coker-858563a7/",
  twitter: "https://twitter.com",
};

export const aboutText = {
  intro:
    "I'm a marketing professional with a love for helping companies achieve their goals.",
  highlights: [
    "6+ years Marketing and Sales experience",
    "Focused on performance & growth",
    "Experience with SMEs",
  ],
};

export const skills: Skill[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "GraphQL", category: "backend" },
  { name: "Docker", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "Figma", category: "tools" },
];

export const projects: Project[] = [
  {
    title: "Brand Development and Brand Strategy",
    description:
      "Developing strategic, memorable brands that align with your business goals, connect with your audience, and drive sustainable growth.",
    tags: ["Brand Strategy", "Market Research", "Visual Identity"],
    url: "#",
    imageGradient: "violet",
  },
  {
    title: "Digital Marketing",
    description:
      "Driving business growth through digital marketing, social media, search, and email strategies that increase visibility, generate leads, and nurture customer relationships.",
    tags: ["SEO", "Social Media", "Email Marketing"],
    url: "#",
    imageGradient: "blue",
  },
  {
    title: "Customer Relationship Management",
    description:
      "Helping businesses transform their sales and customer management processes through CRM solutions that improve retention and streamline workflows.",
    tags: ["HubSpot", "Salesforce", "Automation"],
    url: "#",
    imageGradient: "cyan",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
