import { useActiveSection } from "./hooks/useActiveSection";

import Index from "./components/Index";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

function App() {
  const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "achievements",
    "contact",
  ];

  const active = useActiveSection(sections);

  const navigate = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="page">

      <Index
        active={active}
        onNavigate={navigate}
      />

      <main className="content">

        <Home onNavigate={navigate} />

        <About />

        <Skills />

        <Projects />

        <Education />

        <Achievements />

        <Contact />

      </main>

      <footer>
        <p>© 2026 Devansh</p>
        <p>Built with React</p>
      </footer>

    </div>
  );
}

export default App;