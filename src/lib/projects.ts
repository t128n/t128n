export interface Project {
  name: string;
  summary: string;
  /** Name of the clay images in `public/assets/`: `<icon>.webp` and `<icon>-hover.webp`. */
  icon: string;
  /** Missing while the project is not public yet. */
  href?: string;
  /** Shown on the homepage too. */
  featured?: boolean;
}

export interface ProjectGroup {
  id: string;
  title: string;
  projects: Project[];
}

export const projectGroups: ProjectGroup[] = [
  {
    id: "shipping",
    title: "Shipping software",
    projects: [
      {
        name: "packy",
        summary: "npm packages for offline machines",
        icon: "packy",
        href: "https://packy.js.org",
        featured: true,
      },
      {
        name: "rel",
        summary: "releases from the notes you write with each change",
        icon: "rel",
        href: "https://t128n.github.io/rel/",
      },
      {
        name: "dep",
        summary: "keeps apps on a Windows server at their newest release",
        icon: "dep",
        href: "https://t128n.github.io/dep/",
      },
    ],
  },
  {
    id: "agents",
    title: "Working with agents",
    projects: [
      {
        name: "opencode-shelves",
        summary: "an inbox sidebar for OpenCode",
        icon: "shelves",
        href: "https://opencode-shelves.t128n.dev/",
        featured: true,
      },
      {
        name: "opencode-concise",
        summary: "shorter OpenCode answers",
        icon: "concise",
        href: "https://opencode-concise.t128n.dev/",
        featured: true,
      },
      {
        name: "msoutlook-mcp",
        summary: "Microsoft Outlook for AI assistants and scripts",
        icon: "msoutlook",
        href: "https://github.com/t128n/msoutlook-mcp",
      },
      {
        name: "skills",
        summary: "my collection of agent skills",
        icon: "skills",
        href: "https://github.com/t128n/skills",
      },
      {
        name: "prompts",
        summary: "ambitious prompts for coding agents",
        icon: "prompts",
        href: "https://github.com/t128n/prompts",
      },
      { name: "agentic engineering", summary: "coming soon", icon: "soon", featured: true },
    ],
  },
  {
    id: "apps",
    title: "Apps",
    projects: [
      {
        name: "doomlog",
        summary: "Hacker News, releases and AI papers, one per screen",
        icon: "doomlog",
        href: "https://t128n.github.io/doomlog/",
      },
      {
        name: "tabletop",
        summary: "four games for the browser",
        icon: "tabletop",
        href: "https://t128n.github.io/tabletop/",
      },
      {
        name: "tiles",
        summary: "a start page for the links you keep close",
        icon: "tiles",
        href: "https://t128n.github.io/tiles/",
      },
      {
        name: "torbit",
        summary: "Orbit for Windows",
        icon: "torbit",
        href: "https://github.com/t128n/torbit",
        featured: true,
      },
      {
        name: "switchblade-theobromine",
        summary: "a Switchblade extension that keeps your computer awake",
        icon: "theobromine",
        href: "https://github.com/t128n/switchblade-theobromine",
      },
    ],
  },
  {
    id: "docs",
    title: "Docs and standards",
    projects: [
      {
        name: "pele-x",
        summary: "Mermaid diagrams as static SVG in Astro",
        icon: "pele",
        href: "https://t128n.github.io/pele-x/",
      },
      {
        name: "starlight-material-theme",
        summary: "Material Design 2 for Astro Starlight",
        icon: "material",
        href: "https://github.com/t128n/starlight-material-theme",
      },
      {
        name: "tech-radar-template",
        summary: "a static tech radar page to fill in",
        icon: "radar",
        href: "https://github.com/t128n/tech-radar-template",
      },
      {
        name: "conventional-workflows",
        summary: "a naming standard for GitHub Actions workflows",
        icon: "workflows",
        href: "https://github.com/t128n/conventional-workflows",
      },
      {
        name: "conventional-workspace",
        summary: "one directory layout for every machine",
        icon: "workspace",
        href: "https://github.com/t128n/conventional-workspace",
      },
    ],
  },
];

/** The projects on the homepage, with those that are not public yet at the end. */
export function featuredProjects(groups: ProjectGroup[] = projectGroups): Project[] {
  return groups
    .flatMap((group) => group.projects)
    .filter((project) => project.featured)
    .toSorted((a, b) => Number(!a.href) - Number(!b.href));
}
