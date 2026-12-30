export type ScriptGenre =
  | "Comedy"
  | "Drama"
  | "Animation"
  | "Educational"
  | "Marketing"
  | "Other";

export interface Script {
  id: string;
  title: string;
  projectId: string;
  genre: ScriptGenre;
  episode: number;
  scene: number;
  description: string;
  content: string;
  createdAt: string;
}