import { useState } from "react";
import type { FormEvent } from "react";
import { Plus, Search, Trash2, UserRound, X } from "lucide-react";

import type { Character as CharacterType } from "../../types/character";
import { initialCharacters } from "../../data/characters";

const Character = () => {

  const [characters, setCharacters] =
    useState<CharacterType[]>(initialCharacters);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [role, setRole] = useState("");
  const [personality, setPersonality] = useState("");
  const [appearance, setAppearance] = useState("");

  // Search characters

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  // Create character

  const addCharacter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || Number(age) < 1) return;

    const newCharacter: CharacterType = {
      id: crypto.randomUUID(),
      name: name.trim(),
      age: Number(age),
      role,
      personality,
      appearance,
      image: "",
    };

    setCharacters((previous) => [
      ...previous,
      newCharacter,
    ]);

    setName("");
    setAge("");
    setRole("");
    setPersonality("");
    setAppearance("");
    setShowForm(false);
  };

  // Delete character

  const deleteCharacter = (id: string) => {
    setCharacters((previous) =>
      previous.filter((character) => character.id !== id)
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Header */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold">
            Character Studio
          </h1>

          <p className="text-slate-400 text-sm mt-1">
            Create and manage your digital characters.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2
            bg-focus-blue hover:bg-blue-600
            px-4 py-2 rounded-lg text-sm cursor-pointer"
        >
          <Plus size={16} />
          New character
        </button>

      </div>

      {/* Search */}

      <div className="flex items-center gap-3
        bg-focus-card border border-focus-border
        rounded-lg px-4 py-3">

        <Search size={18} className="text-slate-400" />

        <input
          type="search"
          placeholder="Search characters..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full bg-transparent outline-none text-sm"
        />

      </div>

      {/* Character form */}

      {showForm && (

        <form
          onSubmit={addCharacter}
          className="bg-focus-card border border-focus-border
            rounded-xl p-5 space-y-4"
        >

          <div className="flex justify-between items-center">

            <h2 className="font-semibold">
              Create character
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <input
              required
              placeholder="Character name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-focus-navy border border-focus-border
                rounded-lg p-3 text-sm"
            />

            <input
              required
              type="number"
              min="1"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="bg-focus-navy border border-focus-border
                rounded-lg p-3 text-sm"
            />

          </div>

          <input
            required
            placeholder="Character role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-focus-navy border
              border-focus-border rounded-lg p-3 text-sm"
          />

          <textarea
            placeholder="Personality"
            value={personality}
            onChange={(e) => setPersonality(e.target.value)}
            className="w-full bg-focus-navy border
              border-focus-border rounded-lg p-3 text-sm"
          />

          <textarea
            placeholder="Physical appearance"
            value={appearance}
            onChange={(e) => setAppearance(e.target.value)}
            className="w-full bg-focus-navy border
              border-focus-border rounded-lg p-3 text-sm"
          />

          <button
            type="submit"
            className="bg-focus-blue px-5 py-2
              rounded-lg text-sm cursor-pointer"
          >
            Save character
          </button>

        </form>

      )}

      {/* Character count */}

      <p className="text-sm text-slate-400">
        {filteredCharacters.length} characters
      </p>

      {/* Character library */}

      <div className="grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-3 xl:grid-cols-4 gap-4">

        {filteredCharacters.map((character) => (

          <article
            key={character.id}
            className="bg-focus-card border border-focus-border
              rounded-xl overflow-hidden"
          >

            <div className="h-48 bg-focus-navy
              flex items-center justify-center p-3">

              {character.image ? (

                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-full object-contain"
                />

              ) : (

                <UserRound
                  size={48}
                  className="text-slate-500"
                />

              )}

            </div>

            <div className="p-4 space-y-2">

              <div className="flex justify-between items-center">

                <h3 className="font-semibold">
                  {character.name}
                </h3>

                <button
                  aria-label={`Delete ${character.name}`}
                  onClick={() => deleteCharacter(character.id)}
                  className="text-slate-400 hover:text-red-500
                    cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>

              </div>

              <p className="text-focus-cyan text-xs">
                {character.role}
              </p>

              <p className="text-slate-400 text-xs">
                Age: {character.age}
              </p>

              <p className="text-slate-400 text-sm">
                {character.personality}
              </p>

            </div>

          </article>

        ))}

      </div>

      {filteredCharacters.length === 0 && (
        <p className="text-center text-slate-400 py-8">
          No characters found.
        </p>
      )}

    </div>
  );
};

export default Character;