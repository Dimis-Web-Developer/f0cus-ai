import type { ImageAsset } from "../types/image";

import james from "../assets/navyson.png";
import marina from "../assets/navymum.png"
import paul from "../assets/navydad.png";
import logo from "../../public/logo.png";

export const initialImages: ImageAsset[] = [
  {
    id: "1",
    title: "James",
    category: "Characters",
    description: "The ambitious son from The Williams Family.",
    image: james,
  },
  {
    id: "2",
    title: "Marina",
    category: "Characters",
    description: "The family matriarch.",
    image: marina,
  },
  {
    id: "3",
    title: "Paul",
    category: "Characters",
    description: "The traditional father.",
    image: paul,
  },
  {
    id: "4",
    title: "Focus AI Studio",
    category: "Branding",
    description: "Official studio logo.",
    image: logo,
  },
];