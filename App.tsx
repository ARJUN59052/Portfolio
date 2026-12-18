import React from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PageTransition, Reveal, ScrollProgress } from './src/components/motion';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#020B18] text-[#F8FAFC] antialiased relative">
        {/* Full-Page 4K Ocean Waves Video Background — Isolated GPU Layer */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden transform-gpu"
          style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
        >
          <video
            src="/ocean-waves-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            preload="auto"
            className="w-full h-full object-cover"
          />
          {/* Balanced dark-ocean scrim so all white & sky-blue fonts remain crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020B18]/50 via-[#020B18]/42 to-[#020B18]/55" />
        </div>

        <div className="relative z-10 min-h-screen flex flex-col">
          <ScrollProgress />
          <Navbar />

          <AnimatePresence mode="wait">
            <PageTransition key="portfolio-view" className="flex-grow">
              <main>
                <Hero />

                <Reveal>
                  <About />
                </Reveal>

                <Experience />

                <Reveal>
                  <Projects />
                </Reveal>

                <Services />

                <Skills />

                <Reveal>
                  <Contact />
                </Reveal>
              </main>
            </PageTransition>
          </AnimatePresence>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
};

export default App;
