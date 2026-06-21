import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import RadarNav from "./components/RadarNav.jsx";
import HeroSection from "./components/HeroSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import { useReducedMotion } from "./hooks/useReducedMotion.js";

export default function App() {
  const [booted, setBooted] = useState(false);
  const reduced = useReducedMotion();

  return (
    <>
      <LoadingScreen onDone={() => setBooted(true)} />

      {booted && (
        <>
          <Navbar />
          <RadarNav reduced={reduced} />
          <main>
            <HeroSection reduced={reduced} />
            <AboutSection />
            <ProjectsSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}