import Background from "./components/Background";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Awards from "./components/Award";
import Skills from "./components/Skills";

import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Background />
      <Header />

      <div id="hero">
        <Hero />
      </div>
      {/* <div id="about">
        <About />
      </div> */}
      <div id="experience">
        <Experience />
      </div>
      <div id="education">
        <Education />
      </div>
      {/* <div id="projects">
        <Projects />
      </div> */}
      <div id="awards">
        <Awards />
      </div>
      <div id="skills">
        <Skills />
      </div>

      <div id="contact">
        <Footer />
      </div>
    </main>
  );
}
