export type ProjectGenre =
  | "Comedy"
  | "Drama"
  | "Animation"
  | "Educational"
  | "Marketing"
  | "Other";

export type ProjectStatus =
  | "Planning"
  | "In progress"
  | "Completed";

export interface Project {
  id: string;
  title: string;
  description: string;
  genre: ProjectGenre;
  status: ProjectStatus;
  createdAt: string;
}