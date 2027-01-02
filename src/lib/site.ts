interface SiteConfig {
  url: string;
  title: string;
  description: string;
  author: string;
  repo: string;
  social: Record<"github" | "x" | "email", string>;
  projects: {
    title: string;
    description: string;
  };
  blog: {
    title: string;
    description: string;
  };
  notes: {
    title: string;
    description: string;
  };
}

export const site = {
  url: "https://t128n.dev",
  title: "t128n.dev",
  description:
    "Technical Product Owner and Software Engineer in the automotive industry. Building and managing data and software systems, defining technical standards, studying Business Informatics at BHT Berlin.",
  author: "Torben Haack",
  repo: "t128n/t128n",
  social: {
    github: "https://github.com/t128n",
    x: "https://x.com/_t128n",
    email: "mailto:t128n@ipv4.8shield.net",
  },
  projects: {
    title: "Projects",
    description: "Apps, tools, and templates I build in the open.",
  },
  blog: {
    title: "Writing",
    description: "Occasional notes on software, data, and the systems around them.",
  },
  notes: {
    title: "Notes",
    description: "Short updates on what I'm building.",
  },
} as const satisfies SiteConfig;
