import { useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import SocialLinks from "./components/SocialLinks";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import SpiderVerseBackdrop from "./components/SpiderVerseBackdrop";
import ScrollProgress from "./components/ScrollProgress";
import CinematicIntro from "./components/CinematicIntro";
import SpiderCursor from "./components/SpiderCursor";
import WebClickBurst from "./components/WebClickBurst";

const INTRO_SESSION_KEY = "numan-portfolio-intro-seen";

function App() {
  const shouldReduceMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.sessionStorage.getItem(INTRO_SESSION_KEY)) return false;
    return true;
  });

  useEffect(() => {
    if (!showIntro) return undefined;

    if (shouldReduceMotion) {
      setShowIntro(false);
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      return undefined;
    }

    const fallback = setTimeout(() => {
      setShowIntro(false);
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    }, 2400);

    return () => clearTimeout(fallback);
  }, [showIntro, shouldReduceMotion]);

  const finishIntro = () => {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    setTimeout(() => setShowIntro(false), 350);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-spiderDark">
      <AnimatePresence>
        {showIntro && (
          <CinematicIntro key="intro" onFinish={finishIntro} />
        )}
      </AnimatePresence>
      <ScrollProgress />
      <SpiderVerseBackdrop />
      <SpiderCursor />
      <WebClickBurst />
      <NavBar />
      <main className="relative z-10">
        <Home />
        <About />
        <Portfolio />
        <Skills />
        <Contact />
      </main>
      <div className="relative z-20">
        <SocialLinks />
      </div>
    </div>
  );
}

export default App;
