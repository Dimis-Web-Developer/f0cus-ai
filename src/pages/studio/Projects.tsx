import { useState } from "react";
import type { FormEvent } from "react";

import {
  Plus,
  Search,
  Trash2,
  FolderOpen,
  Clapperboard,
  X,
  ArrowRight,
} from "lucide-react";

import type {
  Project as ProjectType,
  ProjectGenre,
  ProjectStatus,
} from "../../types/project";

import { initialProjects } from "../../data/projects";

type StatusFilter = "All projects" | ProjectStatus;

const statuses: StatusFilter[] = [
  "All projects",
  "Planning",
  "In progress",
  "Completed",
];

const genres: ProjectGenre[] = [
  "Comedy",
  "Drama",
  "Animation",
  "Educational",
  "Marketing",
  "Other",
];

const Project = () => {

  const [projects, setProjects] =
    useState<ProjectType[]>(initialProjects);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("All projects");

  const [showForm, setShowForm] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<ProjectType | null>(null);

  // Form state

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [genre, setGenre] =
    useState<ProjectGenre>("Comedy");

  // Search and filter projects

  const filteredProjects = projects.filter((project) => {

    const matchesSearch = project.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All projects" ||
      project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Create project

  const addProject = (event: FormEvent<HTMLFormElement>) => {

    event.preventDefault();

    if (!title.trim()) return;

    const newProject: ProjectType = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      genre,
      status: "Planning",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setProjects((previous) => [
      newProject,
      ...previous,
    ]);

    setTitle("");
    setDescription("");
    setGenre("Comedy");
    setShowForm(false);
  };

  // Delete project

  const deleteProject = (id: string) => {

    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
    );

    setSelectedProject((previous) =>
      previous?.id === id ? null : previous
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Header */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>

          <h1 className="text-2xl font-bold">
            Project Manager
          </h1>

          <p className="text-slate-400 text-sm mt-1">
            Create and organise your creative productions.
          </p>

        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2
            bg-focus-blue hover:bg-blue-600
            px-4 py-2 rounded-lg text-sm cursor-pointer"
        >

          <Plus size={16} />
          New project

        </button>

      </div>

      {/* Search */}

      <div className="flex items-center gap-3
        bg-focus-card border border-focus-border
        rounded-lg px-4 py-3">

        <Search size={18} className="text-slate-400" />

        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent
            outline-none text-sm"
        />

      </div>

      {/* Status filters */}

      <div className="flex flex-wrap gap-2">

        {statuses.map((status) => (

          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            aria-pressed={statusFilter === status}
            className={`px-4 py-2 rounded-lg
              text-sm cursor-pointer
              ${
                statusFilter === status
                  ? "bg-focus-blue text-white"
                  : "bg-focus-card text-slate-400 hover:text-white"
              }`}
          >

            {status}

          </button>

        ))}

      </div>

      {/* Create project form */}

      {showForm && (

        <form
          onSubmit={addProject}
          className="bg-focus-card border
            border-focus-border rounded-xl p-5 space-y-4"
        >

          <div className="flex items-center justify-between">

            <h2 className="font-semibold">
              Create project
            </h2>

            <button
              type="button"
              aria-label="Close form"
              onClick={() => setShowForm(false)}
              className="cursor-pointer"
            >
              <X size={18} />
            </button>

          </div>

          <input
            required
            aria-label="Project title"
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-focus-navy border
              border-focus-border rounded-lg p-3 text-sm"
          />

          <textarea
            required
            aria-label="Project description"
            placeholder="Describe your creative project..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-focus-navy border
              border-focus-border rounded-lg p-3 text-sm"
            rows={3}
          />

          <select
            aria-label="Project genre"
            value={genre}
            onChange={(e) =>
              setGenre(e.target.value as ProjectGenre)
            }
            className="w-full bg-focus-navy border
              border-focus-border rounded-lg p-3 text-sm"
          >

            {genres.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          <button
            type="submit"
            className="bg-focus-blue px-5 py-2
              rounded-lg text-sm cursor-pointer"
          >
            Create project
          </button>

        </form>

      )}

      {/* Project counter */}

      <p className="text-sm text-slate-400">
        {filteredProjects.length} projects
      </p>

      {/* Project cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-3 gap-4">

        {filteredProjects.map((project) => (

          <article
            key={project.id}
            className="bg-focus-card border
              border-focus-border rounded-xl p-5
              space-y-4 hover:border-focus-blue
              transition-colors"
          >

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-lg
                bg-focus-blue/10 flex items-center
                justify-center">

                <Clapperboard
                  size={22}
                  className="text-focus-cyan"
                />

              </div>

              <button
                aria-label={`Delete ${project.title}`}
                onClick={() => deleteProject(project.id)}
                className="text-slate-400
                  hover:text-red-500 cursor-pointer"
              >

                <Trash2 size={16} />

              </button>

            </div>

            <h3 className="font-semibold">
              {project.title}
            </h3>

            <p className="text-sm text-slate-400">
              {project.description}
            </p>

            <div className="flex items-center justify-between">

              <span className="text-focus-cyan text-xs">
                {project.genre}
              </span>

              <span className="text-xs text-slate-400">
                {project.status}
              </span>

            </div>

            <div className="border-t
              border-focus-border pt-3">

              <button
                onClick={() => setSelectedProject(project)}
                className="w-full flex items-center
                  justify-between text-sm cursor-pointer
                  hover:text-focus-cyan"
              >

                View project

                <ArrowRight size={16} />

              </button>

            </div>

          </article>

        ))}

      </div>

      {/* Empty state */}

      {filteredProjects.length === 0 && (

        <div className="text-center py-12">

          <FolderOpen
            size={40}
            className="mx-auto text-slate-500 mb-3"
          />

          <p className="text-slate-400 text-sm">
            No projects found.
          </p>

        </div>

      )}

      {/* Project preview */}

      {selectedProject && (

        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/80
            flex items-center justify-center p-4"
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-focus-card
              border border-focus-border rounded-xl
              p-6 space-y-4"
          >

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-semibold">
                {selectedProject.title}
              </h2>

              <button
                aria-label="Close project"
                onClick={() => setSelectedProject(null)}
                className="cursor-pointer"
              >
                <X size={20} />
              </button>

            </div>

            <p className="text-slate-400 text-sm">
              {selectedProject.description}
            </p>

            <p className="text-sm">
              Genre: {selectedProject.genre}
            </p>

            <p className="text-sm">
              Status: {selectedProject.status}
            </p>

            <p className="text-sm text-slate-400">
              Created: {selectedProject.createdAt}
            </p>

          </div>

        </div>

      )}

    </div>
  );
};

export default Project;