import { Link } from "react-router-dom";
import {
  FolderOpen,
  Users,
  FileText,
  Video,
  Image,
  Plus,
  Clapperboard,
  ArrowRight,
} from "lucide-react";

const stats = [
  { id: 1, title: "Projects", total: 1, icon: FolderOpen },
  { id: 2, title: "Characters", total: 3, icon: Users },
  { id: 3, title: "Scripts", total: 2, icon: FileText },
  { id: 4, title: "Videos", total: 2, icon: Video },
];

const actions = [
  {
    id: 1,
    title: "New project",
    icon: FolderOpen,
    path: "/studio/projects",
  },
  {
    id: 2,
    title: "New character",
    icon: Users,
    path: "/ai-studio/characters",
  },
  {
    id: 3,
    title: "Write script",
    icon: FileText,
    path: "/ai-studio/scripts",
  },
  {
    id: 4,
    title: "Add media",
    icon: Image,
    path: "/ai-studio/images",
  },
];

const Overview = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">

      {/* Welcome section */}

      <div>
        <h1 className="text-2xl font-bold">
          Studio Overview
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          Welcome to your creative workspace.
        </p>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2
        lg:grid-cols-4 gap-4">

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
                  size={20}
                  className="text-focus-cyan"
                />

              </div>

              <h2 className="text-3xl font-bold mt-3">
                {stat.total}
              </h2>

            </article>
          );
        })}

      </div>

      {/* Quick actions */}

      <section>

        <h2 className="text-lg font-semibold mb-4">
          Quick actions
        </h2>

        <div className="grid grid-cols-2
          lg:grid-cols-4 gap-4">

          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.id}
                to={action.path}
                className="flex items-center gap-3
                  bg-focus-card border border-focus-border
                  rounded-xl p-4 hover:border-focus-blue
                  transition-colors"
              >

                <Icon
                  size={18}
                  className="text-focus-cyan"
                />

                <span className="text-sm">
                  {action.title}
                </span>

                <Plus
                  size={14}
                  className="ml-auto text-slate-400"
                />

              </Link>
            );
          })}

        </div>

      </section>

      {/* Recent projects */}

      <section>

        <div className="flex items-center
          justify-between mb-4">

          <h2 className="text-lg font-semibold">
            Recent projects
          </h2>

          <Link
            to="/ai-studio/projects"
            className="text-sm text-focus-cyan"
          >
            View all
          </Link>

        </div>

        <Link
          to="/ai-studio/projects"
          className="flex items-center gap-4
            bg-focus-card border border-focus-border
            rounded-xl p-4 hover:border-focus-blue"
        >

          <div className="w-12 h-12 rounded-lg
            bg-focus-blue/10 flex items-center
            justify-center">

            <Clapperboard
              size={24}
              className="text-focus-cyan"
            />

          </div>

          <div className="flex-1">

            <h3 className="font-semibold text-sm">
              The Williams Family
            </h3>

            <p className="text-slate-400 text-xs mt-1">
              Comedy · Episode 01
            </p>

          </div>

          <ArrowRight
            size={18}
            className="text-slate-400"
          />

        </Link>

      </section>

    </div>
  );
};

export default Overview;