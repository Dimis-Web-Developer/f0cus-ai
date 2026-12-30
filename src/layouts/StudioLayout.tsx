import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const StudioLayout = () => {
  return (
    <div className="flex min-h-screen bg-focus-navy text-white">

      <Sidebar />

      <main className="flex-1 min-w-0 p-8">
        <Outlet />
      </main>

    </div>
  );
};

export default StudioLayout;