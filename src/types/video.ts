export type VideoCategory =
  | "Scenes"
  | "Episodes"
  | "Trailers"
  | "Short films";

export interface VideoAsset {
  id: string;
  title: string;
  projectId: string;
  category: VideoCategory;
  description: string;
  episode: number;
  scene: number;
  duration: number;
  video: string;
  createdAt: string;
}