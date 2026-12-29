import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Certificates } from './components/Certificates';
import { CodingProfiles } from './components/CodingProfiles';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Exploring } from './components/Exploring';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#060918] text-slate-100">
        <ScrollProgress />

        {/* Subtle Global Holographic Micro-Dot Grid */}
        <div
          aria-hidden="true"
          className="bg-holo-grid pointer-events-none fixed inset-0 z-0 opacity-75"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Achievements />
          <Certificates />
          <CodingProfiles />
          <Exploring />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
