import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsTicker from './components/MetricsTicker';
import VenomSymbioteWave from './components/VenomSymbioteWave';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundCanvas from './components/BackgroundCanvas';
import SpiderWebMeshCanvas from './components/SpiderWebMeshCanvas';
import SpiderArrowCursor from './components/SpiderArrowCursor';
import ScrollReveal from './components/ScrollReveal';
import PageSlideTransition from './components/PageSlideTransition';

const App: React.FC = () => {
  const [isSymbioteBreached, setIsSymbioteBreached] = useState<boolean>(false);

  useEffect(() => {
    if (isSymbioteBreached) {
      document.documentElement.classList.add('dark', 'dark-mode');
      document.body.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark', 'dark-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isSymbioteBreached]);

  return (
    <div
      className={`min-h-screen flex flex-col antialiased transition-colors duration-700 relative font-sans ${
        isSymbioteBreached
          ? 'dark-mode bg-[#060810] text-[#F8FAFC] selection:bg-[#FF1744]/30 selection:text-white'
          : 'bg-[#EBE7DF] text-[#1E293B] selection:bg-[#0C5A44]/20 selection:text-[#0C5A44]'
      }`}
    >
      {/* Background Neural Constellation Canvas */}
      <BackgroundCanvas />

      {/* Signature Scientific Spider Web Mesh Animation */}
      <SpiderWebMeshCanvas />

      {/* High-Precision Spider Logo Arrow Cursor moving smoothly across all pages */}
      <SpiderArrowCursor />

      {/* Cinematic Reading / Page-to-Page Sliding Transition Engine */}
      <PageSlideTransition isDarkMode={isSymbioteBreached} />

      {/* Glassmorphic Navigation Bar */}
      <Navbar isDarkMode={isSymbioteBreached} />

      {/* Main Content Sections */}
      <main className="flex-grow z-10">
        {/* Hero Section with Interactive Editorial Reference Stage */}
        <section id="home" className="bg-transparent">
          <Hero isDarkMode={isSymbioteBreached} />
        </section>

        {/* Executive Engineering Impact Metrics Ticker */}
        <MetricsTicker isDarkMode={isSymbioteBreached} />

        {/* Dynamic Venom Symbiote Containment Tube & Wave Divider Animation */}
        <VenomSymbioteWave
          isBreached={isSymbioteBreached}
          onToggleBreach={() => setIsSymbioteBreached((prev) => !prev)}
        />

        {/* Engineer Profile & Core Capabilities Section */}
        <section
          id="about"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#0A0E1A]/80'
              : 'border-[#0C5A44]/10 bg-[#E5E1D8]/50'
          }`}
        >
          <ScrollReveal>
            <About />
          </ScrollReveal>
        </section>

        {/* Career & Engineering Chronology Timeline Section */}
        <section
          id="experience"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#070A14]/90'
              : 'border-[#0C5A44]/10 bg-[#EBE7DF]/80'
          }`}
        >
          <ScrollReveal>
            <Experience />
          </ScrollReveal>
        </section>

        {/* Verified Technology Matrix Section */}
        <section
          id="skills"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#0A0E1A]/80'
              : 'border-[#0C5A44]/10 bg-[#E5E1D8]/50'
          }`}
        >
          <ScrollReveal>
            <Skills />
          </ScrollReveal>
        </section>

        {/* Featured Engineering Projects Section */}
        <section
          id="projects"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#070A14]/90'
              : 'border-[#0C5A44]/10 bg-[#EBE7DF]/80'
          }`}
        >
          <ScrollReveal>
            <Projects />
          </ScrollReveal>
        </section>

        {/* Specialized Technical Offerings Section */}
        <section
          id="services"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#0A0E1A]/80'
              : 'border-[#0C5A44]/10 bg-[#E5E1D8]/50'
          }`}
        >
          <ScrollReveal>
            <Services />
          </ScrollReveal>
        </section>

        {/* Verified Credentials & Academic Education Section */}
        <section
          id="certifications"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#070A14]/90'
              : 'border-[#0C5A44]/10 bg-[#EBE7DF]/80'
          }`}
        >
          <ScrollReveal>
            <Certifications />
          </ScrollReveal>
        </section>

        {/* Direct Communication Command Center Section */}
        <section
          id="contact"
          className={`py-24 border-t transition-colors duration-700 backdrop-blur-sm ${
            isSymbioteBreached
              ? 'border-white/10 bg-[#0A0E1A]/80'
              : 'border-[#0C5A44]/10 bg-[#E5E1D8]/50'
          }`}
        >
          <ScrollReveal>
            <Contact />
          </ScrollReveal>
        </section>
      </main>

      {/* Footer */}
      <Footer isDarkMode={isSymbioteBreached} />
    </div>
  );
};

export default App;
