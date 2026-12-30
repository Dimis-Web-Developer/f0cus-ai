import type { Script } from "../types/script";

export const initialScripts: Script[] = [
  {
    id: "1",
    title: "The Williams Family — Introduction",
    projectId: "1",
    genre: "Comedy",
    episode: 1,
    scene: 1,
    description:
      "James introduces himself and his parents.",
    content: `LOCATION: Family living room

James: Welcome to the Williams Family.

James: My name is James. I'm an entrepreneur.

Paul: Entrepreneur? Where is your business?

James: Dad, it's still in development.

Marina: Everything about you is still in development.

James looks directly at the camera in disbelief.`,
    createdAt: "2026-12-29",
  },
  {
    id: "2",
    title: "The Secret Investor",
    projectId: "1",
    genre: "Comedy",
    episode: 1,
    scene: 2,
    description:
      "James secretly approaches his mother for funding.",
    content: `LOCATION: Family living room

James: Mum, you know you're my favourite person?

Marina: How much?

James: Can't I express my love?

Marina: James, how much?

James: Just five hundred thousand naira.

Marina: Is it a business or a government ministry?`,
    createdAt: "2026-12-29",
  },
  {
    id: "3",
    title: "Unknown Caller",
    projectId: "2",
    genre: "Drama",
    episode: 1,
    scene: 1,
    description:
      "A mysterious phone call threatens James's ambitions.",
    content: `LOCATION: Modern apartment at night

James receives a phone call from an unknown number.

James: Hello?

Unknown Caller: Shut down the project. Now.

James remains silent as the camera slowly approaches his face.

CUT TO BLACK.`,
    createdAt: "2026-12-30",
  },
];