export type ProjectStatus =
  | "Ongoing"
  | "Completed"
  | "Upcoming";

export interface Project {
  id: string;

  title: string;
  slug: string;

  category: string;
  location: string;
  client: string;

  status: ProjectStatus;
  year: string;

  description: string;

  cover: string;
  gallery: string[];

  featured: boolean;

  created: string;
  updated: string;
}

export function getProjectImage(
  _projectId: string,
  filename: string
) {
  return filename;
}

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string;
  requirements: string;
  application_email: string;
  active: boolean;
  created: string;
  updated: string;
}
