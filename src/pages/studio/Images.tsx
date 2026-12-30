import { useState } from "react";
import {
  Search,
  Eye,
  Trash2,
  X,
  ImageIcon,
} from "lucide-react";

import type {
  ImageAsset,
  ImageCategory,
} from "../../types/image";

import { initialImages } from "../../data/images";

type CategoryFilter = "All images" | ImageCategory;

const categories: CategoryFilter[] = [
  "All images",
  "Characters",
  "Environments",
  "Scenes",
  "Branding",
];

const Image = () => {

  const [images, setImages] =
    useState<ImageAsset[]>(initialImages);

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<CategoryFilter>("All images");

  const [selectedImage, setSelectedImage] =
    useState<ImageAsset | null>(null);

  // Search and filter images

  const filteredImages = images.filter((image) => {

    const matchesSearch = image.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All images" ||
      image.category === category;

    return matchesSearch && matchesCategory;
  });

  // Delete image

  const deleteImage = (id: string) => {

    setImages((previous) =>
      previous.filter((image) => image.id !== id)
    );

    setSelectedImage((previous) =>
      previous?.id === id ? null : previous
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Header */}

      <div>

        <h1 className="text-2xl font-bold">
          Image Studio
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Organise and manage your creative visual assets.
        </p>

      </div>

      {/* Search */}

      <div className="flex items-center gap-3
        bg-focus-card border border-focus-border
        rounded-lg px-4 py-3">

        <Search size={18} className="text-slate-400" />

        <input
          type="search"
          aria-label="Search images"
          placeholder="Search images..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent
            outline-none text-sm"
        />

      </div>

      {/* Categories */}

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

      {/* Image counter */}

      <p className="text-slate-400 text-sm">
        {filteredImages.length} images
      </p>

      {/* Image gallery */}

      <div className="grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-3 xl:grid-cols-4 gap-4">

        {filteredImages.map((image) => (

          <article
            key={image.id}
            className="bg-focus-card border
              border-focus-border rounded-xl
              overflow-hidden"
          >

            <button
              onClick={() => setSelectedImage(image)}
              aria-label={`Preview ${image.title}`}
              className="w-full h-48 bg-focus-navy
                flex items-center justify-center
                p-3 cursor-pointer"
            >

              <img
                src={image.image}
                alt={image.title}
                loading="lazy"
                className="w-full h-full object-contain"
              />

            </button>

            <div className="p-4">

              <h3 className="text-sm font-semibold">
                {image.title}
              </h3>

              <div className="flex items-center
                justify-between mt-3">

                <span className="text-focus-cyan text-xs">
                  {image.category}
                </span>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() => setSelectedImage(image)}
                    aria-label={`Preview ${image.title}`}
                    className="text-slate-400
                      hover:text-focus-cyan cursor-pointer"
                  >
                    <Eye size={16} />
                  </button>

                  <button
                    onClick={() => deleteImage(image.id)}
                    aria-label={`Delete ${image.title}`}
                    className="text-slate-400
                      hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </div>

            </div>

          </article>

        ))}

      </div>

      {/* Empty state */}

      {filteredImages.length === 0 && (

        <div className="text-center py-12">

          <ImageIcon
            size={40}
            className="mx-auto text-slate-500 mb-3"
          />

          <p className="text-slate-400 text-sm">
            No images found.
          </p>

        </div>

      )}

      {/* Image preview */}

      {selectedImage && (

        <div
          className="fixed inset-0 z-50 bg-black/80
            flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-focus-card
              border border-focus-border rounded-xl p-5"
          >

            <div className="flex items-center
              justify-between mb-4">

              <h2 className="font-semibold">
                {selectedImage.title}
              </h2>

              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close preview"
                className="cursor-pointer text-slate-400"
              >
                <X size={20} />
              </button>

            </div>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[60vh]
                object-contain"
            />

            <p className="text-focus-cyan text-xs mt-4">
              {selectedImage.category}
            </p>

            <p className="text-slate-400 text-sm mt-2">
              {selectedImage.description}
            </p>

          </div>

        </div>

      )}

    </div>
  );
};

export default Image;