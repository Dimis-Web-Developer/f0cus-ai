import {
  Lightbulb,
  Users,
  FilePenLine,
  Clapperboard,
} from "lucide-react";

const steps = [
  {
    id: 1,
    icon: Lightbulb,
    title: "Imagine",
    description: "Start with an idea and define your creative vision.",
  },
  {
    id: 2,
    icon: Users,
    title: "Create",
    description: "Develop characters, personalities and environments.",
  },
  {
    id: 3,
    icon: FilePenLine,
    title: "Develop",
    description: "Write scripts, structure scenes and prepare prompts.",
  },
  {
    id: 4,
    icon: Clapperboard,
    title: "Produce",
    description: "Bring your story to life through images and videos.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="px-6 py-12 bg-focus-card/40"
    >

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-8">

          <p className="text-focus-cyan uppercase
            tracking-widest text-xs">
            How it works
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-3">
            From idea to production.
          </h2>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-5">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.id} className="text-center">

                <div className="w-12 h-12 mx-auto
                  rounded-xl bg-focus-card
                  border border-focus-border
                  flex items-center justify-center">

                  <Icon
                    size={22}
                    className="text-focus-cyan"
                  />

                </div>

                <p className="text-focus-cyan text-xs mt-3">
                  STEP 0{step.id}
                </p>

                <h3 className="text-base font-semibold mt-2">
                  {step.title}
                </h3>

                <p className="text-slate-400 text-sm mt-2
                  leading-relaxed">

                  {step.description}

                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;