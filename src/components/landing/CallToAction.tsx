import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="px-6 py-12">

      <div className="max-w-5xl mx-auto">

        <div className="rounded-2xl border
          border-focus-border bg-linear-to-br
          from-focus-card to-focus-navy
          px-6 py-10 text-center">

          <Sparkles
            size={28}
            className="mx-auto text-focus-cyan mb-4"
          />

          <h2 className="text-2xl md:text-3xl font-bold">

            Your next story starts here.

          </h2>

          <p className="text-slate-400 text-sm
            max-w-md mx-auto mt-3">

            Turn your imagination into extraordinary
            digital experiences with Focus AI Studio.

          </p>

          <Link
            to="/ai-studio"
            className="inline-flex items-center gap-2
              bg-focus-blue hover:bg-blue-600
              px-5 py-2.5 rounded-lg text-sm
              font-medium mt-6"
          >

            Launch Focus AI Studio
            <ArrowRight size={16} />

          </Link>

        </div>

      </div>

    </section>
  );
};

export default CallToAction;