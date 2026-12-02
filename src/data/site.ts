export const site = {
  name: "Mauricio Gallardo",
  shortName: "Mau Gallardo",
  handle: "maugallato",
  role: "UX/UI Designer & Product Manager",
  location: "Mexico",
  url: "https://maugallato.com",
  description:
    "Portfolio of Mauricio Gallardo (maugallato), UX/UI Designer and Product Manager specialized in website builder platforms, design systems and e-commerce experiences.",
  email: "maugallatocontacto@gmail.com",
  phone: { label: "+52 222 766 1140", href: "tel:+522227661140" },
  links: {
    linkedin: "https://www.linkedin.com/in/mauricio-gallardo-torres-83355b131/",
    behance: "https://www.behance.net/mauricigallard11",
    instagram: "https://www.instagram.com/maugallato/",
  },
} as const;

/** Fields every page repeats in openGraph (child metadata replaces the parent object). */
export const baseOpenGraph = {
  type: "website",
  locale: "en_US",
  siteName: site.name,
} as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  href?: string;
};

export const experience: Experience[] = [
  {
    role: "Product Manager, Site Builder Platform",
    company: "T1",
    period: "Apr 2025 — Dec 2025",
    summary:
      "Owned the product vision of the T1 Pages site builder: editing model, template architecture, AI-powered onboarding and cross-team delivery.",
    href: "/t1",
  },
  {
    role: "Product Designer / UX/UI Designer",
    company: "T1",
    period: "Sep 2022 — Apr 2025",
    summary:
      "Designed conversion-focused websites for brands like Pirma, Cruz Azul and Second Story, and refined early versions of the builder.",
    href: "/t1",
  },
  {
    role: "UX/UI Designer & Front-End Collaborator",
    company: "Monadic",
    period: "Aug 2020 — Sep 2022",
    summary:
      "Designed client websites and improved the usability of Monadic’s proprietary site builder, supporting front-end implementation.",
    href: "/monadic",
  },
  {
    role: "UX/UI & Web Designer",
    company: "We Home You / Estudio Yellow",
    period: "2019 — Aug 2020",
    summary:
      "Designed and built the studio’s furniture-catalog website and WordPress blog, and produced its photography.",
    href: "/estudio-yellow",
  },
];

export const education = [
  {
    title: "B.A. Industrial Design",
    place: "Tecnológico de Monterrey — Campus Puebla, Mexico",
    period: "2014 — 2019",
  },
  {
    title: "Exchange Program",
    place: "Universidad Politécnica de Madrid, Spain",
    period: "2018",
  },
  {
    title: "Human–Computer Interaction · Designing for Augmented Reality",
    place: "Interaction Design Foundation",
    period: "2019",
  },
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "Professional — TOEFL 570" },
];

export const skills = [
  {
    group: "Product management",
    items: [
      "Roadmapping",
      "PRDs & requirements",
      "Stakeholder alignment",
      "Feature prioritization",
      "Cross-functional leadership",
      "Product strategy",
    ],
  },
  {
    group: "UX/UI design",
    items: [
      "User flows",
      "Wireframing",
      "Prototyping",
      "Interaction design",
      "Design systems",
      "Template architecture",
      "Information architecture",
      "Responsive design",
    ],
  },
  {
    group: "Front-end collaboration",
    items: ["HTML", "CSS", "Tailwind", "Bootstrap", "Design-to-dev handoff", "React / Next.js workflows"],
  },
  {
    group: "Tools & AI",
    items: ["Figma", "Adobe XD", "WordPress", "Notion", "Jira", "ChatGPT", "Claude", "AWS AI", "Midjourney", "LottieFiles"],
  },
  {
    group: "Creative",
    items: ["Photography", "Video editing", "Motion graphics", "Visual storytelling"],
  },
];
