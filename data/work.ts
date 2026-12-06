export interface WorkItem {
  id: string;
  title: string;
  url: string;
  meta: string;
  description: string;
  shortDescription: string;
  badge: string;
  tags: string[];
  keywords: string;
  command?: string;
  external?: boolean;
}

export const workItems: WorkItem[] = [
  {
    id: "openmrs3",
    title: "OpenMRS 3",
    url: "https://openmrs.org/o3/",
    meta: "OpenMRS / Platform",
    description:
      "Frontend platform work for OpenMRS, a widely used open-source EMR, with module federation, extensions, and ways for implementers to ship without forking core.",
    shortDescription: "Frontend platform for open-source EMR",
    badge: "Platform",
    tags: ["React", "TypeScript", "Platform"],
    keywords: "openmrs o3 react typescript module federation emr health",
    external: true,
  },
  {
    id: "o3-docs",
    title: "O3 Docs",
    url: "https://o3-docs.vercel.app",
    meta: "Documentation / Contributor onboarding",
    description:
      "Documentation shaped around the path a new implementer or contributor walks, from first install to production-ready frontend modules.",
    shortDescription: "Implementer and contributor documentation",
    badge: "Docs",
    tags: ["Docs", "MDX", "DX"],
    keywords: "docs mdx dx onboarding openmrs documentation",
    external: true,
  },
  {
    id: "create-o3-app",
    title: "create-o3-app",
    url: "https://github.com/openmrs/create-o3-app",
    meta: "Tooling / Scaffolding",
    description:
      "A CLI for scaffolding OpenMRS 3 frontend modules with the boring-but-important setup handled.",
    shortDescription: "CLI for scaffolding OpenMRS 3 frontend modules",
    badge: "CLI",
    tags: ["Node", "TypeScript", "CLI"],
    keywords: "cli node typescript scaffolding openmrs",
    command: "npm create @openmrs/o3-app@latest",
    external: true,
  },
  {
    id: "form-builder",
    title: "O3 Form Builder",
    url: "https://github.com/openmrs/openmrs-esm-form-builder",
    meta: "Clinical workflows / Forms",
    description:
      "A calmer path for building, testing, and publishing OpenMRS forms used in real clinical workflows.",
    shortDescription: "Building, testing, and publishing clinical forms",
    badge: "Forms",
    tags: ["Forms", "OpenMRS", "UX"],
    keywords: "forms openmrs ux clinical workflows",
    external: true,
  },
];
