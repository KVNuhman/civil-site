import { careers as seedCareers, projects as seedProjects } from "@/lib/data";
import type { Career, Project, ProjectStatus } from "@/lib/projects";

const PROJECTS_KEY = "growmore_demo_projects";
const CAREERS_KEY = "growmore_demo_careers";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  const raw = localStorage.getItem(key);

  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function now() {
  return new Date().toISOString();
}

export function listProjects(): Project[] {
  return readJson(PROJECTS_KEY, seedProjects).sort(
    (a, b) =>
      new Date(b.created).getTime() - new Date(a.created).getTime()
  );
}

export function getProject(id: string) {
  return listProjects().find((project) => project.id === id) ?? null;
}

export async function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function createProject(input: {
  title: string;
  slug: string;
  category: string;
  location: string;
  client: string;
  status: ProjectStatus;
  year: string;
  description: string;
  featured: boolean;
  cover?: File | null;
  gallery?: File[];
}) {
  const projects = listProjects();
  const cover = input.cover ? await fileToDataUrl(input.cover) : "";
  const gallery = input.gallery?.length
    ? await Promise.all(input.gallery.map(fileToDataUrl))
    : [];

  const project: Project = {
    id: crypto.randomUUID(),
    title: input.title,
    slug: input.slug,
    category: input.category,
    location: input.location,
    client: input.client,
    status: input.status,
    year: input.year,
    description: input.description,
    cover,
    gallery,
    featured: input.featured,
    created: now(),
    updated: now(),
  };

  writeJson(PROJECTS_KEY, [project, ...projects]);
  return project;
}

export async function updateProject(
  id: string,
  input: {
    title: string;
    slug: string;
    category: string;
    location: string;
    client: string;
    status: ProjectStatus;
    year: string;
    description: string;
    featured: boolean;
    cover?: File | null;
    gallery?: File[];
  }
) {
  const projects = listProjects();
  const current = projects.find((project) => project.id === id);

  if (!current) {
    throw new Error("Project not found.");
  }

  const cover = input.cover
    ? await fileToDataUrl(input.cover)
    : current.cover;
  const gallery = input.gallery?.length
    ? await Promise.all(input.gallery.map(fileToDataUrl))
    : current.gallery;

  const updated: Project = {
    ...current,
    title: input.title,
    slug: input.slug,
    category: input.category,
    location: input.location,
    client: input.client,
    status: input.status,
    year: input.year,
    description: input.description,
    featured: input.featured,
    cover,
    gallery,
    updated: now(),
  };

  writeJson(
    PROJECTS_KEY,
    projects.map((project) => (project.id === id ? updated : project))
  );

  return updated;
}

export function deleteProject(id: string) {
  writeJson(
    PROJECTS_KEY,
    listProjects().filter((project) => project.id !== id)
  );
}

export function listCareers(): Career[] {
  return readJson(CAREERS_KEY, seedCareers).sort(
    (a, b) =>
      new Date(b.created).getTime() - new Date(a.created).getTime()
  );
}

export function getCareer(id: string) {
  return listCareers().find((career) => career.id === id) ?? null;
}

export function createCareer(input: Omit<Career, "id" | "created" | "updated">) {
  const career: Career = {
    ...input,
    id: crypto.randomUUID(),
    created: now(),
    updated: now(),
  };

  writeJson(CAREERS_KEY, [career, ...listCareers()]);
  return career;
}

export function updateCareer(id: string, input: Partial<Career>) {
  const careers = listCareers();
  const current = careers.find((career) => career.id === id);

  if (!current) {
    throw new Error("Position not found.");
  }

  const updated: Career = {
    ...current,
    ...input,
    id,
    updated: now(),
  };

  writeJson(
    CAREERS_KEY,
    careers.map((career) => (career.id === id ? updated : career))
  );

  return updated;
}

export function deleteCareer(id: string) {
  writeJson(
    CAREERS_KEY,
    listCareers().filter((career) => career.id !== id)
  );
}
