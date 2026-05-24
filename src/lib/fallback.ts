import type {
  About,
  Experience,
  GalleryItem,
  Project,
  SiteSettings,
  Social,
} from "./types";

export const fallbackSiteSettings: SiteSettings = {
  siteTitle: "AVO — Crypto Ambassador Portfolio",
  siteDescription:
    "Portfolio of a Web3 ambassador. Projects, experience, and ways to get in touch.",
  name: "Your name",
  tagline: "Web3 ambassador. Community builder. Storyteller.",
  heroIntro:
    "I help promising crypto projects grow their communities through content, events, and on-the-ground advocacy. This is my portfolio — edit it in the admin panel once Sanity is connected.",
  primaryCtaLabel: "Get in touch",
  primaryCtaHref: "#contacts",
  secondaryCtaLabel: "See my projects",
  secondaryCtaHref: "#projects",
};

export const fallbackAbout: About = {
  heading: "About me",
  bio: [
    {
      _type: "block",
      _key: "intro",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "intro-span",
          text: "Hey, I'm a crypto ambassador working with early-stage Web3 projects. I write threads, host spaces, run local meetups, and translate complex protocols into language people actually want to read.",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "intro-2",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "intro-2-span",
          text: "This is placeholder text — log into your Sanity admin panel and replace it with your real bio.",
          marks: [],
        },
      ],
    },
  ],
  highlights: [
    { label: "Based in", value: "Worldwide" },
    { label: "Languages", value: "EN / UA" },
    { label: "Active since", value: "2024" },
    { label: "Open to", value: "New collabs" },
  ],
  skills: [
    "Community management",
    "Content creation",
    "Twitter / X",
    "Spaces & AMAs",
    "Translations",
    "Event hosting",
    "On-chain analysis",
  ],
};

export const fallbackExperience: Experience[] = [
  {
    _id: "fallback-exp-1",
    role: "Ambassador",
    project: "Sample Project A",
    period: "2025 — Present",
    status: "active",
    description:
      "Leading EE community growth, organizing local meetups, producing weekly content.",
  },
  {
    _id: "fallback-exp-2",
    role: "Content lead",
    project: "Sample Project B",
    period: "2024 — 2025",
    status: "past",
    description:
      "Wrote 30+ educational threads, hosted 6 Twitter Spaces, translated documentation.",
  },
  {
    _id: "fallback-exp-3",
    role: "Community contributor",
    project: "Sample Project C",
    period: "2024",
    status: "past",
    description:
      "Moderated Discord (5k+ members), produced weekly recap newsletters.",
  },
];

export const fallbackProjects: Project[] = [
  {
    _id: "fallback-proj-1",
    name: "Sample Project A",
    tagline: "Layer-2 scaling solution",
    description:
      "Replace this card in the admin panel with one of your real projects. Add a logo, category, and link.",
    category: "L2",
    tags: ["Scaling", "ZK"],
    status: "active",
    featured: true,
  },
  {
    _id: "fallback-proj-2",
    name: "Sample Project B",
    tagline: "DeFi yield aggregator",
    description:
      "Placeholder project. Edit content in /studio once Sanity is connected.",
    category: "DeFi",
    tags: ["Yield", "DEX"],
    status: "active",
  },
  {
    _id: "fallback-proj-3",
    name: "Sample Project C",
    tagline: "NFT marketplace for creators",
    description:
      "Placeholder project. Edit content in /studio once Sanity is connected.",
    category: "NFT",
    tags: ["Art", "Creators"],
    status: "past",
  },
  {
    _id: "fallback-proj-4",
    name: "Sample Project D",
    tagline: "Decentralized social graph",
    description:
      "Placeholder project. Edit content in /studio once Sanity is connected.",
    category: "Social",
    tags: ["SocialFi"],
    status: "active",
  },
];

export const fallbackGallery: GalleryItem[] = [
  {
    _id: "fallback-gal-1",
    title: "Thread: Why I joined Project A",
    kind: "post",
    date: "2025-03-12",
    link: "https://x.com/",
  },
  {
    _id: "fallback-gal-2",
    title: "Spaces recap with the founding team",
    kind: "event",
    date: "2025-02-08",
    link: "https://x.com/",
  },
  {
    _id: "fallback-gal-3",
    title: "Deep-dive article on Layer-2 tech",
    kind: "article",
    date: "2025-01-22",
    link: "https://medium.com/",
  },
  {
    _id: "fallback-gal-4",
    title: "Explainer video — getting started",
    kind: "video",
    date: "2024-12-04",
    link: "https://youtube.com/",
  },
  {
    _id: "fallback-gal-5",
    title: "Brand assets for community events",
    kind: "design",
    date: "2024-11-15",
  },
  {
    _id: "fallback-gal-6",
    title: "Local meetup in Kyiv",
    kind: "event",
    date: "2024-10-02",
  },
];

export const fallbackSocials: Social[] = [
  { _id: "fallback-soc-1", platform: "x", label: "@yourhandle", url: "https://x.com/" },
  {
    _id: "fallback-soc-2",
    platform: "telegram",
    label: "@yourhandle",
    url: "https://t.me/",
  },
  {
    _id: "fallback-soc-3",
    platform: "discord",
    label: "yourhandle",
    url: "https://discord.com/",
  },
  {
    _id: "fallback-soc-4",
    platform: "medium",
    label: "@yourhandle",
    url: "https://medium.com/",
  },
  {
    _id: "fallback-soc-5",
    platform: "email",
    label: "hello@example.com",
    url: "mailto:hello@example.com",
  },
];
