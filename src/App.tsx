import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import StudioLayout from "./layouts/StudioLayout";
import Home from "./pages/Home";
import About from "./components/landing/About";
import Overview from "./pages/studio/Overview";
import Character from "./pages/studio/Characters";
import Image from "./pages/studio/Images";
import Project from "./pages/studio/Projects";
import Script from "./pages/studio/Scripts";
import Video from "./pages/studio/Videos";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public website */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About></About>} />
        </Route>

        {/* AI Studio */}
        <Route path="ai-studio" element={<StudioLayout />}>

          <Route index element={<Overview />} />

          <Route path="projects" element={<Project />} />

          <Route path="characters" element={<Character />} />

          <Route path="scripts" element={<Script />} />

          <Route path="images" element={<Image />} />

          <Route path="videos" element={<Video />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;