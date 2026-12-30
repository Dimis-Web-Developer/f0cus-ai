import { useState } from "react";

import {
  Search,
  Play,
  Trash2,
  X,
  Video as VideoIcon,
  Clock,
  FolderOpen,
} from "lucide-react";

import type {
  VideoAsset,
  VideoCategory,
} from "../../types/video";

import { initialVideos } from "../../data/videos";
import { initialProjects } from "../../data/projects";

type CategoryFilter = "All videos" | VideoCategory;

const categories: CategoryFilter[] = [
  "All videos",
  "Scenes",
  "Episodes",
  "Trailers",
  "Short films",
];

const Video = () => {

  const [videos, setVideos] =
    useState<VideoAsset[]>(initialVideos);

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<CategoryFilter>("All videos");

  const [selectedVideo, setSelectedVideo] =
    useState<VideoAsset | null>(null);

  // Format video duration

  const formatDuration = (seconds: number) => {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Calculate total video duration

  const totalDuration = videos.reduce(
    (total, video) => total + video.duration,
    0
  );

  // Count unique projects

  const totalProjects = new Set(
    videos.map((video) => video.projectId)
  ).size;

  // Statistics

  const stats = [
    {
      id: 1,
      title: "Total videos",
      value: videos.length,
      icon: VideoIcon,
    },
    {
      id: 2,
      title: "Total duration",
      value: formatDuration(totalDuration),
      icon: Clock,
    },
    {
      id: 3,
      title: "Projects",
      value: totalProjects,
      icon: FolderOpen,
    },
  ];

  // Find project name

  const getProjectName = (id: string) => {

    return initialProjects.find(
      (project) => project.id === id
    )?.title || "Unassigned project";
  };

  // Search and filter videos

  const filteredVideos = videos.filter((video) => {

    const matchesSearch = video.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All videos" ||
      video.category === category;

    return matchesSearch && matchesCategory;
  });

  // Delete video

  const deleteVideo = (id: string) => {

    setVideos((previous) =>
      previous.filter((video) => video.id !== id)
    );

    setSelectedVideo((previous) =>
      previous?.id === id ? null : previous
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Header */}

      <div>

        <h1 className="text-2xl font-bold">
          Video Studio
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Manage your cinematic scenes and creative productions.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1
        sm:grid-cols-3 gap-4">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (
            <article
              key={stat.id}
              className="bg-focus-card border
                border-focus-border rounded-xl p-4"
            >

              <div className="flex items-center
                justify-between">

                <p className="text-sm text-slate-400">
                  {stat.title}
                </p>

                <Icon
                  size={18}
                  className="text-focus-cyan"
                />

              </div>

              <h2 className="text-2xl font-bold mt-3">
                {stat.value}
              </h2>

            </article>
          );
        })}

      </div>

      {/* Search */}

      <div className="flex items-center gap-3
        bg-focus-card border border-focus-border
        rounded-lg px-4 py-3">

        <Search size={18} className="text-slate-400" />

        <input
          type="search"
          aria-label="Search videos"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent
            outline-none text-sm"
        />

      </div>

      {/* Category filters */}

      <div className="flex flex-wrap gap-2">

        {categories.map((item) => (

          <button
            key={item}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`px-4 py-2 rounded-lg
              text-sm cursor-pointer transition-colors
              ${
                category === item
                  ? "bg-focus-blue text-white"
                  : "bg-focus-card text-slate-400 hover:text-white"
              }`}
          >

            {item}

          </button>

        ))}

      </div>

      {/* Video counter */}

      <p className="text-slate-400 text-sm">
        {filteredVideos.length} videos
      </p>

      {/* Video library */}

      <div className="grid grid-cols-1
        sm:grid-cols-2 xl:grid-cols-3 gap-4">

        {filteredVideos.map((video) => (

          <article
            key={video.id}
            className="bg-focus-card border
              border-focus-border rounded-xl
              overflow-hidden hover:border-focus-blue
              transition-colors"
          >

            {/* Video thumbnail */}

            <button
              onClick={() => setSelectedVideo(video)}
              aria-label={`Play ${video.title}`}
              className="relative block w-full
                aspect-video bg-focus-navy
                overflow-hidden cursor-pointer group"
            >

              <video
                src={video.video}
                preload="metadata"
                muted
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Play button overlay */}

              <div className="absolute inset-0
                bg-black/30 flex items-center
                justify-center">

                <div className="w-12 h-12 rounded-full
                  bg-black/60 flex items-center
                  justify-center group-hover:bg-focus-blue
                  transition-colors">

                  <Play
                    size={22}
                    className="text-white fill-white"
                  />

                </div>

              </div>

              {/* Duration */}

              <span className="absolute bottom-2 right-2
                bg-black/80 text-white text-xs
                px-2 py-1 rounded">

                {formatDuration(video.duration)}

              </span>

            </button>

            {/* Video information */}

            <div className="p-4 space-y-3">

              <h3 className="text-sm font-semibold">
                {video.title}
              </h3>

              <p className="text-xs text-slate-400">
                {getProjectName(video.projectId)}
              </p>

              <p className="text-xs text-focus-cyan">
                Episode {video.episode} · Scene {video.scene}
              </p>

              <p className="text-sm text-slate-400">
                {video.description}
              </p>

              <div className="flex items-center
                justify-between border-t
                border-focus-border pt-3">

                <span className="text-xs text-slate-400">
                  {video.category}
                </span>

                <button
                  aria-label={`Delete ${video.title}`}
                  onClick={() => deleteVideo(video.id)}
                  className="text-slate-400
                    hover:text-red-500 cursor-pointer"
                >

                  <Trash2 size={16} />

                </button>

              </div>

            </div>

          </article>

        ))}

      </div>

      {/* Empty state */}

      {filteredVideos.length === 0 && (

        <div className="text-center py-12">

          <VideoIcon
            size={40}
            className="mx-auto text-slate-500 mb-3"
          />

          <p className="text-slate-400 text-sm">
            No videos found.
          </p>

        </div>

      )}

      {/* Video player modal */}

      {selectedVideo && (

        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 bg-black/80
            flex items-center justify-center p-4"
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh]
              overflow-y-auto bg-focus-card border
              border-focus-border rounded-xl p-5"
          >

            <div className="flex items-center
              justify-between gap-4 mb-4">

              <h2 className="font-semibold">
                {selectedVideo.title}
              </h2>

              <button
                aria-label="Close video"
                onClick={() => setSelectedVideo(null)}
                className="text-slate-400 cursor-pointer"
              >

                <X size={20} />

              </button>

            </div>

            {/* Native HTML video player */}

            <video
              src={selectedVideo.video}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[60vh]
                rounded-lg bg-black"
            />

            <p className="text-focus-cyan text-xs mt-4">
              {getProjectName(selectedVideo.projectId)}
            </p>

            <p className="text-slate-400 text-sm mt-2">
              {selectedVideo.description}
            </p>

            <p className="text-xs text-slate-400 mt-3">
              Duration: {formatDuration(selectedVideo.duration)}
            </p>

          </div>

        </div>

      )}

    </div>
  );
};

export default Video;