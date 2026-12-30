import { useState } from "react";
import type { FormEvent } from "react";

import {
  Plus,
  Search,
  FileText,
  Trash2,
  ArrowRight,
  X,
} from "lucide-react";

import type {
  Script as ScriptType,
  ScriptGenre,
} from "../../types/script";

import { initialScripts } from "../../data/scripts";
import { initialProjects } from "../../data/projects";

type GenreFilter = "All scripts" | ScriptGenre;

const genres: ScriptGenre[] = [
  "Comedy",
  "Drama",
  "Animation",
  "Educational",
  "Marketing",
  "Other",
];

const filters: GenreFilter[] = [
  "All scripts",
  ...genres,
];

const inputStyle = `w-full bg-focus-navy border
  border-focus-border rounded-lg p-3 text-sm
  outline-none focus:border-focus-blue`;

const Script = () => {

  const [scripts, setScripts] =
    useState<ScriptType[]>(initialScripts);

  const [search, setSearch] = useState("");

  const [genreFilter, setGenreFilter] =
    useState<GenreFilter>("All scripts");

  const [showForm, setShowForm] = useState(false);

  const [selectedScript, setSelectedScript] =
    useState<ScriptType | null>(null);

  // Form state

  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const [genre, setGenre] =
    useState<ScriptGenre>("Comedy");

  const [episode, setEpisode] = useState(1);
  const [scene, setScene] = useState(1);

  // Count words

  const countWords = (text: string) => {
    return text.trim()
      ? text.trim().split(/\s+/).length
      : 0;
  };

  // Find project name

  const getProjectName = (id: string) => {
    return initialProjects.find(
      (project) => project.id === id
    )?.title || "Unassigned project";
  };

  // Search and filter scripts

  const filteredScripts = scripts.filter((script) => {

    const matchesSearch = script.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      genreFilter === "All scripts" ||
      script.genre === genreFilter;

    return matchesSearch && matchesGenre;
  });

  // Create script

  const addScript = (event: FormEvent<HTMLFormElement>) => {

    event.preventDefault();

    if (!title.trim() || !content.trim() || !projectId) {
      return;
    }

    const newScript: ScriptType = {
      id: crypto.randomUUID(),
      title: title.trim(),
      projectId,
      genre,
      episode,
      scene,
      description: description.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString().split("T")[0],
    };

    setScripts((previous) => [
      newScript,
      ...previous,
    ]);

    setTitle("");
    setProjectId("");
    setDescription("");
    setContent("");
    setGenre("Comedy");
    setEpisode(1);
    setScene(1);
    setShowForm(false);
  };

  // Delete script

  const deleteScript = (id: string) => {

    setScripts((previous) =>
      previous.filter((script) => script.id !== id)
    );

    setSelectedScript((previous) =>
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
            Script Studio
          </h1>

          <p className="text-slate-400 text-sm mt-1">
            Develop stories, dialogue and creative scenes.
          </p>

        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2
            bg-focus-blue hover:bg-blue-600
            px-4 py-2 rounded-lg text-sm cursor-pointer"
        >

          <Plus size={16} />
          New script

        </button>

      </div>

      {/* Search */}

      <div className="flex items-center gap-3
        bg-focus-card border border-focus-border
        rounded-lg px-4 py-3">

        <Search size={18} className="text-slate-400" />

        <input
          type="search"
          aria-label="Search scripts"
          placeholder="Search scripts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent
            outline-none text-sm"
        />

      </div>

      {/* Genre filters */}

      <div className="flex flex-wrap gap-2">

        {filters.map((item) => (

          <button
            key={item}
            onClick={() => setGenreFilter(item)}
            aria-pressed={genreFilter === item}
            className={`px-4 py-2 rounded-lg
              text-sm cursor-pointer
              ${
                genreFilter === item
                  ? "bg-focus-blue text-white"
                  : "bg-focus-card text-slate-400"
              }`}
          >

            {item}

          </button>

        ))}

      </div>

      {/* Create script form */}

      {showForm && (

        <form
          onSubmit={addScript}
          className="bg-focus-card border
            border-focus-border rounded-xl p-5 space-y-4"
        >

          <div className="flex items-center justify-between">

            <h2 className="font-semibold">
              Create script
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
            aria-label="Script title"
            placeholder="Script title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputStyle}
          />

          <div className="grid grid-cols-1
            sm:grid-cols-2 gap-4">

            {/* Project selection */}

            <select
              required
              aria-label="Select project"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className={inputStyle}
            >

              <option value="">Select project</option>

              {initialProjects.map((project) => (

                <option
                  key={project.id}
                  value={project.id}
                >
                  {project.title}
                </option>

              ))}

            </select>

            {/* Genre selection */}

            <select
              aria-label="Genre"
              value={genre}
              onChange={(e) =>
                setGenre(e.target.value as ScriptGenre)
              }
              className={inputStyle}
            >

              {genres.map((item) => (

                <option key={item} value={item}>
                  {item}
                </option>

              ))}

            </select>

          </div>

          {/* Episode and scene */}

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label className="text-xs text-slate-400">
                Episode
                <input
                  required
                  type="number"
                  min={1}
                  value={episode}
                  onChange={(e) =>
                    setEpisode(Number(e.target.value))
                  }
                  className={`${inputStyle} mt-2`}
                />
              </label>

            </div>

            <div>

              <label className="text-xs text-slate-400">
                Scene
                <input
                  required
                  type="number"
                  min={1}
                  value={scene}
                  onChange={(e) =>
                    setScene(Number(e.target.value))
                  }
                  className={`${inputStyle} mt-2`}
                />
              </label>

            </div>

          </div>

          {/* Description */}

          <textarea
            aria-label="Script description"
            placeholder="Short description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className={inputStyle}
          />

          {/* Script editor */}

          <textarea
            required
            aria-label="Script content"
            placeholder="Write your story and dialogue..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            className={`${inputStyle} font-mono
              leading-relaxed resize-y`}
          />

          {/* Live word counter */}

          <p className="text-xs text-slate-400">
            {countWords(content)} words
          </p>

          <button
            type="submit"
            className="bg-focus-blue hover:bg-blue-600
              px-5 py-2 rounded-lg text-sm cursor-pointer"
          >
            Save script
          </button>

        </form>

      )}

      {/* Script counter */}

      <p className="text-sm text-slate-400">
        {filteredScripts.length} scripts
      </p>

      {/* Script library */}

      <div className="grid grid-cols-1
        lg:grid-cols-2 gap-4">

        {filteredScripts.map((script) => (

          <article
            key={script.id}
            className="bg-focus-card border
              border-focus-border rounded-xl p-5
              space-y-4 hover:border-focus-blue
              transition-colors"
          >

            <div className="flex items-start gap-3">

              <div className="w-10 h-10 shrink-0
                rounded-lg bg-focus-blue/10
                flex items-center justify-center">

                <FileText
                  size={20}
                  className="text-focus-cyan"
                />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-sm">
                  {script.title}
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  {getProjectName(script.projectId)}
                </p>

              </div>

              <button
                aria-label={`Delete ${script.title}`}
                onClick={() => deleteScript(script.id)}
                className="text-slate-400
                  hover:text-red-500 cursor-pointer"
              >
                <Trash2 size={16} />
              </button>

            </div>

            <p className="text-xs text-focus-cyan">
              Episode {script.episode} · Scene {script.scene}
            </p>

            <p className="text-sm text-slate-400">
              {script.description}
            </p>

            <div className="flex items-center
              justify-between text-xs">

              <span className="text-focus-cyan">
                {script.genre}
              </span>

              <span className="text-slate-400">
                {countWords(script.content)} words
              </span>

            </div>

            <div className="border-t
              border-focus-border pt-3">

              <button
                onClick={() => setSelectedScript(script)}
                className="flex items-center
                  justify-between w-full text-sm
                  hover:text-focus-cyan cursor-pointer"
              >

                Read script

                <ArrowRight size={16} />

              </button>

            </div>

          </article>

        ))}

      </div>

      {/* Empty state */}

      {filteredScripts.length === 0 && (

        <div className="text-center py-12">

          <FileText
            size={40}
            className="mx-auto text-slate-500 mb-3"
          />

          <p className="text-slate-400 text-sm">
            No scripts found.
          </p>

        </div>

      )}

      {/* Script preview */}

      {selectedScript && (

        <div
          onClick={() => setSelectedScript(null)}
          className="fixed inset-0 z-50 bg-black/80
            flex items-center justify-center p-4"
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedScript.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh]
              overflow-y-auto bg-focus-card border
              border-focus-border rounded-xl p-6"
          >

            <div className="flex items-center
              justify-between gap-4 mb-4">

              <h2 className="text-lg font-semibold">
                {selectedScript.title}
              </h2>

              <button
                aria-label="Close script"
                onClick={() => setSelectedScript(null)}
                className="cursor-pointer"
              >
                <X size={20} />
              </button>

            </div>

            <p className="text-focus-cyan text-xs mb-4">

              Episode {selectedScript.episode}
              {" · "}
              Scene {selectedScript.scene}

            </p>

            <div className="bg-focus-navy border
              border-focus-border rounded-lg p-5">

              <p className="whitespace-pre-wrap
                font-mono text-sm leading-relaxed">

                {selectedScript.content}

              </p>

            </div>

            <p className="text-slate-400 text-xs mt-4">
              {countWords(selectedScript.content)} words
            </p>

          </div>

        </div>

      )}

    </div>
  );
};

export default Script;