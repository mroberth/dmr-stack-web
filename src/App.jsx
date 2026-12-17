import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/sections/Navbar";
import { Hero } from "./components/sections/Hero";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { EngineeringSection } from "./components/sections/EngineeringSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { TeamSection } from "./components/sections/TeamSection";
import { ContactSection } from "./components/sections/ContactSection";
import { Footer } from "./components/sections/Footer";
import { ProjectModal } from "./components/ui/ProjectModal";
import { Toast } from "./components/ui/Toast";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("dmr-stack-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Si localStorage no está disponible, se mantiene claro por defecto
  }
  return "light";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("dmr-stack-theme", theme);
    } catch {
      // Sin persistencia en modo privado estricto
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleCloseToast = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <>
      <a href="#contenido-principal" className="skip-link">
        Saltar al contenido principal
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="contenido-principal">
        <Hero theme={theme} onToggleTheme={handleToggleTheme} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EngineeringSection theme={theme} onToggleTheme={handleToggleTheme} />
        <ServicesSection />
        <TeamSection />
        <ContactSection onNotify={setToast} />
      </main>

      <Footer theme={theme} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast toast={toast} onClose={handleCloseToast} />
    </>
  );
}
