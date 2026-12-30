import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 shrink-0 bg-[#0D142E] p-6 
      border-r border-focus-border">

   <Link to="/" className="block text-2xl font-bold mb-10">
  Focus<span className="text-focus-blue">AI</span>
</Link>

      <nav className="flex flex-col gap-4">
        <NavLink to="/ai-studio" end>
          Overview
        </NavLink>

        <NavLink to="/ai-studio/projects">
          Projects
        </NavLink>

        <NavLink to="/ai-studio/characters">
          Characters
        </NavLink>

        <NavLink to="/ai-studio/scripts">
          Scripts
        </NavLink>

        <NavLink to="/ai-studio/images">
          Images
        </NavLink>

        <NavLink to="/ai-studio/videos">
          Videos
        </NavLink>
      </nav>

    </aside>
  );
};

export default Sidebar;