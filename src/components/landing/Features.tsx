import {
  Users,
  FileText,
  Image,
  Video,
  Sparkles,
  FolderOpen,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Users,
    title: "Character Studio",
    description:
      "Build and manage consistent digital characters for your stories.",
  },
  {
    id: 2,
    icon: FileText,
    title: "Script Studio",
    description:
      "Develop engaging scripts, dialogue and creative storylines.",
  },
  {
    id: 3,
    icon: Image,
    title: "Image Studio",
    description:
      "Organise your AI-generated images and visual assets.",
  },
  {
    id: 4,
    icon: Video,
    title: "Video Studio",
    description:
      "Manage cinematic scenes, episodes and video productions.",
  },
  {
    id: 5,
    icon: Sparkles,
    title: "Prompt Builder",
    description:
      "Structure detailed prompts for consistent creative results.",
  },
  {
    id: 6,
    icon: FolderOpen,
    title: "Project Manager",
    description:
      "Keep your characters, scripts and media in one workspace.",
  },
];

const Features = () => {
  return (
    <section id="features" className="px-6 py-12">

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-8">

          <p className="text-focus-cyan uppercase
            tracking-widest text-xs">
            Powerful creative tools
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-3">
            Everything you need to create.
          </h2>

          <p className="text-slate-400 text-sm mt-3">
            One workspace for your entire creative journey.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 gap-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className="bg-focus-card border
                  border-focus-border rounded-xl p-5
                  hover:border-focus-blue transition-colors"
              >

                <div className="w-9 h-9 rounded-lg
                  bg-focus-blue/10 flex items-center
                  justify-center mb-3">

                  <Icon
                    size={18}
                    className="text-focus-cyan"
                  />

                </div>

                <h3 className="text-base font-semibold mb-2">
                  {feature.title}
                </h3>

                <p className="text-slate-400 text-sm
                  leading-relaxed">
                  {feature.description}
                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default Features;