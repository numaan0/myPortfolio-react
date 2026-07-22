import Home from "./components/Home";
import NavBar from "./components/NavBar";
import SocialLinks from "./components/SocialLinks";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import SpiderVerseBackdrop from "./components/SpiderVerseBackdrop";


function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-spiderDark">
      <SpiderVerseBackdrop />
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
