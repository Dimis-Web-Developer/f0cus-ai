import { CheckCircle2 } from "lucide-react";

const values = [
  "Creativity without unnecessary complexity",
  "Consistent characters and storytelling",
  "Organised digital production",
  "Accessible creative technology",
];

const About = () => {
  return (
    <section id="about" className="px-6 py-24">

      <div className="max-w-7xl mx-auto grid
        grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div>

          <p className="text-focus-cyan uppercase
            tracking-widest text-sm">
            About Focus AI Studio
          </p>

          <h2 className="text-4xl md:text-5xl
            font-bold leading-tight mt-5">

            Technology meets imagination.

          </h2>

          <p className="text-slate-400 leading-relaxed
            text-lg mt-6">

            Focus AI Studio is a creative technology
            platform designed to help storytellers,
            content creators and digital artists organise
            and develop their creative ideas.

          </p>

          <p className="text-slate-400 leading-relaxed mt-4">

            Our vision is to bring storytelling, character
            development and artificial intelligence
            together in one accessible workspace.

          </p>

          <div className="space-y-4 mt-8">

            {values.map((value) => (
              <div key={value} className="flex items-center gap-3">

                <CheckCircle2
                  size={20}
                  className="text-focus-cyan shrink-0"
                />

                <span>{value}</span>

              </div>
            ))}

          </div>

        </div>

        <div className="bg-focus-card border
          border-focus-border rounded-3xl p-12
          flex items-center justify-center min-h-96">

          <img
            src="/logo.png"
            alt="Focus AI Studio logo"
            className="w-full max-w-xs object-contain"
          />

        </div>

      </div>

    </section>
  );
};

export default About;