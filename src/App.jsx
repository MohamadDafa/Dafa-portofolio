
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";

const Placeholder = ({ title }) => (
  <section className="placeholder-page">
    <h1>{title}</h1>
    <p>Coming soon. This page is currently under development.</p>
  </section>
);

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* DYNAMIC PROJECT DETAIL */}
        <Route path="/projects/:slug" element={<ProjectDetail />} />

        {/* OTHER PAGES */}
        <Route path="/about" element={<Placeholder title="About Me" />} />
        <Route path="/skills" element={<Placeholder title="My Skills" />} />
        <Route path="/projects" element={<Placeholder title="My Projects" />} />
        <Route path="/experience" element={<Placeholder title="Experience" />} />
        <Route path="/contact" element={<Placeholder title="Contact Me" />} />

        {/* 404 */}
        <Route
          path="*"
          element={<Placeholder title="404 - Page Not Found" />}
        />
      </Route>
    </Routes>
  );
}

export default App;
