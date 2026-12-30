export type ImageCategory =
  | "Characters"
  | "Environments"
  | "Scenes"
  | "Branding";

export interface ImageAsset {
  id: string;
  title: string;
  category: ImageCategory;
  description: string;
  image: string;
}