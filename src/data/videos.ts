import type { VideoAsset } from "../types/video";

import introduction from "../assets/videos/introduction.mp4";
import secretInvestor from "../assets/videos/secret-investor.mp4";
import unknownCaller from "../assets/videos/unknown-caller.mp4";

export const initialVideos: VideoAsset[] = [
  {
    id: "1",
    title: "The Williams Family — Introduction",
    projectId: "1",
    category: "Scenes",
    description: "James introduces himself and his parents.",
    episode: 1,
    scene: 1,
    duration: 8,
    video: introduction,
    createdAt: "2026-12-29",
  },
  {
    id: "2",
    title: "The Secret Investor",
    projectId: "1",
    category: "Scenes",
    description: "James approaches his mother for funding.",
    episode: 1,
    scene: 2,
    duration: 8,
    video: secretInvestor,
    createdAt: "2026-12-29",
  },
  {
    id: "3",
    title: "Unknown Caller",
    projectId: "2",
    category: "Scenes",
    description: "James receives a mysterious phone call.",
    episode: 1,
    scene: 1,
    duration: 8,
    video: unknownCaller,
    createdAt: "2026-12-30",
  },
];