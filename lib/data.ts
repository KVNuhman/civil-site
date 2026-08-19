import type { Career, Project } from "@/lib/projects";

export const projects: Project[] = [
  {
    id: "proj-orion-towers",
    title: "Orion Towers",
    slug: "orion-towers",
    category: "Commercial",
    location: "Hyderabad, India",
    client: "Orion Realty",
    status: "Completed",
    year: "2024",
    description:
      "A 28-storey mixed-use tower combining Grade A office floors with a public podium, built for long-term occupancy and efficient operations.",
    cover:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    created: "2024-11-12T00:00:00.000Z",
    updated: "2024-11-12T00:00:00.000Z",
  },
  {
    id: "proj-narmada-bridge",
    title: "Narmada River Crossing",
    slug: "narmada-river-crossing",
    category: "Infrastructure",
    location: "Madhya Pradesh, India",
    client: "State Highways Authority",
    status: "Ongoing",
    year: "2026",
    description:
      "A four-lane river crossing with approach roads and flood-resilient foundations, designed to improve regional connectivity.",
    cover:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    created: "2025-03-04T00:00:00.000Z",
    updated: "2025-03-04T00:00:00.000Z",
  },
  {
    id: "proj-lakeview-residences",
    title: "Lakeview Residences",
    slug: "lakeview-residences",
    category: "Residential",
    location: "Bengaluru, India",
    client: "Lakeview Homes",
    status: "Completed",
    year: "2025",
    description:
      "A low-rise residential community organised around courtyards, pedestrian streets and shared landscape, with 180 apartments across eight buildings.",
    cover:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    created: "2025-06-18T00:00:00.000Z",
    updated: "2025-06-18T00:00:00.000Z",
  },
  {
    id: "proj-coastal-logistics",
    title: "Coastal Logistics Park",
    slug: "coastal-logistics-park",
    category: "Industrial",
    location: "Visakhapatnam, India",
    client: "Bayfront Logistics",
    status: "Upcoming",
    year: "2027",
    description:
      "A 42-acre warehousing and last-mile distribution campus with high-bay sheds, truck courts and on-site utilities.",
    cover:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: false,
    created: "2026-01-09T00:00:00.000Z",
    updated: "2026-01-09T00:00:00.000Z",
  },
];

export const careers: Career[] = [
  {
    id: "career-civil-engineer",
    title: "Senior Civil Engineer",
    department: "Engineering",
    location: "Hyderabad, India",
    type: "Full-time",
    description:
      "<p>Lead structural and site engineering across commercial and infrastructure projects, from concept through handover.</p>",
    responsibilities:
      "<ul><li>Own design coordination with consultants and contractors</li><li>Review drawings, quantities and method statements</li><li>Visit sites to resolve technical issues</li><li>Mentor junior engineers</li></ul>",
    requirements:
      "<ul><li>B.Tech / M.Tech in Civil Engineering</li><li>7+ years on large building or infrastructure works</li><li>Strong knowledge of IS codes and site practice</li></ul>",
    application_email: "careers@growmore.com",
    active: true,
    created: "2026-02-01T00:00:00.000Z",
    updated: "2026-02-01T00:00:00.000Z",
  },
  {
    id: "career-project-manager",
    title: "Project Manager",
    department: "Delivery",
    location: "Bengaluru, India",
    type: "Full-time",
    description:
      "<p>Run live construction programmes, keeping cost, quality and programme aligned with the client’s brief.</p>",
    responsibilities:
      "<ul><li>Plan and track project milestones</li><li>Coordinate consultants, vendors and site teams</li><li>Report progress to leadership and clients</li><li>Manage commercial and contractual risk</li></ul>",
    requirements:
      "<ul><li>Degree in engineering, architecture or construction management</li><li>6+ years managing mid to large projects</li><li>Comfortable with MS Project or equivalent</li></ul>",
    application_email: "careers@growmore.com",
    active: true,
    created: "2026-03-14T00:00:00.000Z",
    updated: "2026-03-14T00:00:00.000Z",
  },
  {
    id: "career-site-intern",
    title: "Site Engineer Intern",
    department: "Operations",
    location: "Hyderabad, India",
    type: "Internship",
    description:
      "<p>A six-month placement supporting day-to-day site execution on an active commercial project.</p>",
    responsibilities:
      "<ul><li>Assist with setting-out and quality checks</li><li>Maintain daily site records</li><li>Support safety walks and snag lists</li></ul>",
    requirements:
      "<ul><li>Final-year civil engineering student or recent graduate</li><li>Willingness to work on site</li><li>Clear written and verbal communication</li></ul>",
    application_email: "careers@growmore.com",
    active: true,
    created: "2026-04-20T00:00:00.000Z",
    updated: "2026-04-20T00:00:00.000Z",
  },
];

export function getAllProjects() {
  return [...projects].sort(
    (a, b) =>
      new Date(b.created).getTime() - new Date(a.created).getTime()
  );
}

export function getFeaturedProjects() {
  return getAllProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id) ?? null;
}

export function getActiveCareers() {
  return [...careers]
    .filter((career) => career.active)
    .sort(
      (a, b) =>
        new Date(b.created).getTime() - new Date(a.created).getTime()
    );
}

export function getAllCareers() {
  return [...careers].sort(
    (a, b) =>
      new Date(b.created).getTime() - new Date(a.created).getTime()
  );
}

export function getCareerById(id: string) {
  return careers.find((career) => career.id === id) ?? null;
}
