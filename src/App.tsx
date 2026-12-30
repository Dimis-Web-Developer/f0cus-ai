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

          <Route path="projects" element={<h1>Projects</h1>} />

          <Route path="characters" element={<Character />} />

          <Route path="scripts" element={<h1>Scripts</h1>} />

          <Route path="images" element={<Image />} />

          <Route path="videos" element={<h1>Videos</h1>} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;