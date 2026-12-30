import type { Character } from "../types/character";

import james from "../assets/navyson.png";
import marina from "../assets/navymum.png";
import paul from "../assets/navydad.png";

export const initialCharacters: Character[] = [
  {
    id: "1",
    name: "James",
    age: 23,
    role: "The ambitious son",
    personality: "Confident, ambitious and creative.",
    appearance: "Dark complexion, navy blue clothing.",
    image: james,
  },
  {
    id: "2",
    name: "Marina",
    age: 50,
    role: "The family matriarch",
    personality: "Caring, strict and sarcastic.",
    appearance: "Elegant navy blue traditional clothing.",
    image: marina,
  },
  {
    id: "3",
    name: "Paul",
    age: 55,
    role: "The traditional father",
    personality: "Disciplined, traditional and hardworking.",
    appearance: "Dark complexion, traditional navy blue attire.",
    image: paul,
  },
];