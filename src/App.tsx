import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import StudioLayout from "./layouts/StudioLayout";
import Home from "./pages/Home";
import About from "./components/landing/About";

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

          <Route index element={<h1>Overview</h1>} />

          <Route path="projects" element={<h1>Projects</h1>} />

          <Route path="characters" element={<h1>Characters</h1>} />

          <Route path="scripts" element={<h1>Scripts</h1>} />

          <Route path="images" element={<h1>Images</h1>} />

          <Route path="videos" element={<h1>Videos</h1>} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;