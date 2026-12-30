import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="flex items-center justify-center
      px-6 py-14 md:py-20">

      <div className="max-w-3xl mx-auto text-center">

        <div className="inline-flex items-center gap-2
          rounded-full border border-focus-border
          px-3 py-1.5 text-xs text-focus-cyan mb-5">

          <Sparkles size={14} />
          Your AI creative workspace

        </div>

        <h1 className="text-3xl md:text-5xl font-bold
          tracking-tight leading-tight">

          Imagine it. Create it.

          <span className="block bg-linear-to-r
            from-focus-blue via-focus-cyan
            to-focus-purple bg-clip-text text-transparent">

            Bring it to life.

          </span>

        </h1>

        <p className="max-w-xl mx-auto mt-4
          text-slate-400 text-sm md:text-base leading-relaxed">

          Create characters, develop stories and organise
          your AI-powered creative projects in one workspace.

        </p>

        <div className="flex flex-col sm:flex-row
          justify-center gap-3 mt-6">

          <Link
            to="/ai-studio"
            className="flex items-center justify-center
              gap-2 bg-focus-blue hover:bg-blue-600
              px-5 py-2.5 rounded-lg text-sm font-medium"
          >
            Start Creating
            <ArrowRight size={16} />
          </Link>

          <a
            href="#features"
            className="border border-focus-border
              hover:bg-focus-card px-5 py-2.5
              rounded-lg text-sm"
          >
            Explore Features
          </a>

        </div>

      </div>

    </section>
  );
};

export default Hero;