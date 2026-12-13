export interface WorkItem {
  id: string;
  title: string;
  url: string;
  shortDescription: string;
  badge: string;
  keywords: string;
  command?: string;
  external?: boolean;
}

export const projects = {
  openmrs: {
    id: "openmrs3",
    title: "OpenMRS 3",
    url: "https://openmrs.org/o3/",
    shortDescription: "Frontend platform for open-source EMR",
    badge: "Platform",
    keywords: "openmrs o3 react typescript module federation emr health",
    external: true,
  },
  formBuilder: {
    id: "form-builder",
    title: "O3 Form Builder",
    url: "https://github.com/openmrs/openmrs-esm-form-builder",
    shortDescription: "Building, testing, and publishing clinical forms",
    badge: "Forms",
    keywords: "forms openmrs ux clinical workflows",
    external: true,
  },
  docs: {
    id: "o3-docs",
    title: "O3 Docs",
    url: "https://o3-docs.openmrs.org/",
    shortDescription: "Implementer and contributor documentation",
    badge: "Docs",
    keywords: "docs mdx dx onboarding openmrs documentation",
    external: true,
  },
  cli: {
    id: "create-o3-app",
    title: "create-o3-app",
    url: "https://github.com/openmrs/create-o3-app",
    shortDescription: "CLI for scaffolding OpenMRS 3 frontend modules",
    badge: "CLI",
    keywords: "cli node typescript scaffolding openmrs",
    command: "npm create @openmrs/o3-app@latest",
    external: true,
  },
  ampath: {
    id: "ampath",
    title: "AMPATH Point of Care",
    url: "https://github.com/AMPATH/ng2-amrs",
    shortDescription: "Medical records for clinics in western Kenya",
    badge: "EMR",
    keywords: "ampath kenya point of care forms api",
    external: true,
  },
} satisfies Record<string, WorkItem>;

export const workItems: WorkItem[] = Object.values(projects);
