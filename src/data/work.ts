import type { ImageName } from "@/components/img";

/** A website designed for a brand, shown as a phone screenshot card. */
export type BrandSite = {
  name: string;
  href: string;
  /** Where the link goes, shown to the visitor. */
  linkLabel: "Behance" | "Live site";
  context: string;
  screenshot: ImageName;
  logo?: ImageName;
};

const t1Sites = {
  pirma: {
    name: "Pirma",
    href: "https://www.behance.net/gallery/244649537/Pirma-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "Sportswear brand · T1",
    screenshot: "site-pirma",
    logo: "logo-pirma",
  },
  cruzAzul: {
    name: "Cruz Azul",
    href: "https://www.behance.net/gallery/244650929/Cruz-Azul-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "Football club store · T1",
    screenshot: "site-cruz-azul",
    logo: "logo-cruz-azul",
  },
  maza: {
    name: "Mazatlán FC",
    href: "https://www.behance.net/gallery/244651175/Maza-Shop-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "Maza Shop club store · T1",
    screenshot: "site-maza",
    logo: "logo-maza",
  },
  secondStory: {
    name: "Second Story",
    href: "https://www.behance.net/gallery/244650495/Second-Story-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "Fashion e-commerce · T1",
    screenshot: "site-second-story",
    logo: "logo-second-story",
  },
  cavazos: {
    name: "Llantas Cavazos",
    href: "https://www.behance.net/gallery/244649791/Llantas-Cavazos-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "Tire e-commerce · T1",
    screenshot: "site-cavazos",
    logo: "logo-cavazos",
  },
  sesen: {
    name: "Sesen",
    href: "https://www.behance.net/gallery/244650299/Sesen-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "E-commerce · T1",
    screenshot: "site-sesen",
    logo: "logo-sesen",
  },
  johanna: {
    name: "Momentos Johanna",
    href: "https://www.behance.net/gallery/244650805/Momentos-Johanna-UX-UI-Website-Design",
    linkLabel: "Behance",
    context: "Photography studio · T1",
    screenshot: "site-johanna",
    logo: "logo-johanna",
  },
} satisfies Record<string, BrandSite>;

const dicass: BrandSite = {
  name: "Dicass",
  href: "https://www.behance.net/gallery/243834893/Dicass-UX-UI-Website-Design",
  linkLabel: "Behance",
  context: "Sports e-commerce · Monadic",
  screenshot: "site-dicass",
  logo: "logo-dicass",
};

/** Brand websites featured on the home page. */
export const brandSites: BrandSite[] = [
  t1Sites.pirma,
  t1Sites.cruzAzul,
  t1Sites.maza,
  t1Sites.secondStory,
  dicass,
  t1Sites.cavazos,
  t1Sites.sesen,
  t1Sites.johanna,
];

export type CaseStudy = {
  slug: "t1" | "monadic" | "estudio-yellow";
  company: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  tags: string[];
  cover: ImageName;
  /** Background color of the cover image (shown while it loads). */
  accent: string;
  /** Darker accent, readable as text on the paper background. */
  accentInk: string;
  intro: string;
  overview: string[];
  highlights: string[];
  methodology: { title: string; body: string }[];
  tools: string[];
  works: BrandSite[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "t1",
    company: "T1",
    title: "Website Builder Platform",
    summary:
      "From designing brand websites for Pirma and Cruz Azul to leading the product vision of T1 Pages, an AI-powered website builder.",
    role: "UX/UI Designer → Product Manager",
    period: "2022 — 2025",
    tags: ["Product management", "Site builder", "AI workflows", "E-commerce"],
    cover: "cover-t1",
    accent: "#E1290B",
    accentInk: "#C2240A",
    intro:
      "T1 is a digital commerce ecosystem that includes logistics, payments, marketplaces and website creation tools. My work focused on T1 Pages, the website builder that lets businesses create and manage their online presence and e-commerce stores.",
    overview: [
      "I joined T1 as a UX/UI Designer, working directly with clients such as Pirma, Cruz Azul, Mazatlán FC and Second Story — designing responsive, brand-driven websites focused on conversion, storytelling and usability.",
      "I was later promoted to Product Manager for the Site Builder platform. I led the end-to-end UX of the product — template architecture, editing capabilities, onboarding flows and the overall experience — coordinating UX/UI, front-end, back-end and AI specialists, and translating business needs into product requirements.",
      "I also led the integration of AI-powered features (AWS, ChatGPT, Claude, Midjourney) to automate content generation, image creation and template production, significantly improving scalability and delivery speed.",
    ],
    highlights: [
      "Defined the end-to-end product vision: feature scope, editing model, template architecture and design tokens.",
      "Designed an AI-powered onboarding flow that generates a starter website from user inputs, then fully editable in the builder.",
      "Created the template ecosystem — reusable components, scalable layouts and design guidelines for new sites.",
      "Authored product requirements, interaction specs and user flows that guided engineering implementation.",
    ],
    methodology: [
      {
        title: "Product discovery",
        body: "Defined user needs, business goals and core use cases by analyzing real merchants using T1 Pages and their existing websites.",
      },
      {
        title: "Market & template strategy",
        body: "Benchmarked competitors and reviewed a large set of customer websites to find patterns, vertical needs and templates that cover the widest possible market.",
      },
      {
        title: "System & template design",
        body: "Structured modular templates, sections and components for scalability, consistency and reuse across industries and business types.",
      },
      {
        title: "UX & UI execution",
        body: "Designed user flows, editor experiences and high-fidelity interfaces focused on conversion, usability and efficiency — for templates and for the editor itself.",
      },
      {
        title: "Agile delivery",
        body: "Led product evolution with a Scrum workflow of weekly sprints: planning on Mondays, delivery on Fridays.",
      },
      {
        title: "Cross-team coordination",
        body: "Turned business requirements into product specs and aligned design, front-end, back-end and AI teams for continuous improvement of the platform.",
      },
    ],
    tools: ["Scrum", "AWS", "ChatGPT", "Claude", "Midjourney", "HTML / CSS"],
    works: [
      {
        name: "T1 Pages",
        href: "https://t1pages.com/mx",
        linkLabel: "Live site",
        context: "Website builder platform",
        screenshot: "site-t1",
      },
      t1Sites.pirma,
      t1Sites.cruzAzul,
      t1Sites.maza,
      t1Sites.secondStory,
      t1Sites.cavazos,
      t1Sites.sesen,
      t1Sites.johanna,
    ],
  },
  {
    slug: "monadic",
    company: "Monadic",
    title: "Website Builder & Client Projects",
    summary:
      "Designed client websites and improved the usability of Monadic’s proprietary website builder, bridging design and front-end.",
    role: "UX/UI Designer & Front-End Collaborator",
    period: "2020 — 2022",
    tags: ["UX/UI design", "Site builder", "Front-end"],
    cover: "cover-monadic",
    accent: "#7F62E0",
    accentInk: "#5B42C4",
    intro:
      "Monadic is a platform that enables businesses to create websites through a proprietary site builder. As a UX/UI Designer I designed websites and digital experiences for clients such as Loving It, Dicass and Cable Networks.",
    overview: [
      "In parallel, I contributed to the usability and visual design of Monadic’s internal website builder — improving editing flows, component clarity and layout consistency. My work covered user flows, wireframes and high-fidelity designs, primarily in Adobe XD.",
      "I collaborated closely with developers and supported front-end implementation with HTML, CSS and Bootstrap, which gave me a strong understanding of technical constraints and of the design-to-development handoff.",
    ],
    highlights: [
      "Designed websites for clients including Loving It, Dicass and Cable Networks.",
      "Improved editing flows, component readability and layout consistency in the internal builder.",
      "Created wireframes, prototypes and high-fidelity designs in Adobe XD.",
      "Supported front-end implementation, improving responsiveness and interaction clarity.",
    ],
    methodology: [
      {
        title: "Discovery & requirements",
        body: "Worked directly with client brands to define business objectives, content needs and core user journeys for each project.",
      },
      {
        title: "Market & template research",
        body: "Analyzed existing client websites and ran benchmarks to design templates that could serve the widest possible range of businesses.",
      },
      {
        title: "Information architecture",
        body: "Structured pages, sections and navigation for custom projects and reusable templates within the constraints of the site builder.",
      },
      {
        title: "UX & UI design",
        body: "Produced wireframes and high-fidelity designs in Adobe XD, balancing the ideal experience with platform limits and template scalability.",
      },
      {
        title: "Platform evolution",
        body: "Proposed UX improvements, new features and fixes to the builder and its template system based on real client usage.",
      },
      {
        title: "Delivery & QA",
        body: "Validated projects and templates with stakeholders and developers, ensuring design intent matched the final implementation.",
      },
    ],
    tools: ["Adobe XD", "HTML", "CSS", "Bootstrap"],
    works: [
      {
        name: "Monadic",
        href: "https://monadic.com/",
        linkLabel: "Live site",
        context: "Website builder platform",
        screenshot: "site-monadic",
      },
      dicass,
    ],
  },
  {
    slug: "estudio-yellow",
    company: "Estudio Yellow",
    title: "Furniture Catalog & We Home You Blog",
    summary:
      "Designed and built the studio’s furniture-catalog website and the We Home You blog — plus the photography behind the brand.",
    role: "UX/UI & Web Designer · Visual Content Creator",
    period: "2019 — 2020",
    tags: ["Web design", "WordPress", "Photography"],
    cover: "cover-estudio-yellow",
    accent: "#FFFFFF",
    accentInk: "#8F6B00",
    intro:
      "At Estudio Yellow and We Home You I worked as a UX/UI and Web Designer focused on both digital experience and visual storytelling. I designed and developed the studio’s full website, structured as a furniture catalog with clear navigation and visual coherence.",
    overview: [
      "I built and maintained the We Home You blog on WordPress, managing templates, layouts, basic SEO and content updates. Beyond web design, I produced the photography and visual assets used across digital channels, strengthening the brand’s identity and narrative.",
      "The role combined design, content and execution, giving me hands-on experience across the full lifecycle of small-to-medium digital products.",
    ],
    highlights: [
      "Designed and developed the full website, including the furniture-catalog structure and visual identity.",
      "Built and maintained the We Home You WordPress blog: templates, layouts, SEO basics and content.",
      "Produced photography, visual content and design assets for digital and brand use.",
    ],
    methodology: [
      {
        title: "Strategy & alignment",
        body: "Worked directly with the founder to define business goals, user needs and success criteria, and to resolve technical constraints.",
      },
      {
        title: "Research & benchmarking",
        body: "Ran visual, structural and functional benchmarks to find opportunities and references for the project.",
      },
      {
        title: "UX flows & wireframes",
        body: "Created quick UX flows and layouts in Adobe XD to validate navigation, content hierarchy and user journeys.",
      },
      {
        title: "Prototyping & validation",
        body: "Designed high-fidelity interactive prototypes to review usability, test assumptions and iterate before development.",
      },
      {
        title: "Build & maintenance",
        body: "Built and maintained the site in WordPress, updating templates, shipping improvements and fixing issues as the business evolved.",
      },
    ],
    tools: ["Adobe XD", "WordPress", "Photography"],
    works: [],
  },
];

export function getCaseStudy(slug: CaseStudy["slug"]) {
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  return { study, next, index };
}
