import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Leadership from './components/Leadership';
import Skills from './components/Skills';
import Workflow from './components/Workflow';
import Projects from './components/Projects';
import TeamLeadership from './components/TeamLeadership';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] relative selection:bg-[#FF1744] selection:text-white">
      {/* Global Ambient Glow Overlays */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#25070F]/30 rounded-full blur-[160px]"></div>
        <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] bg-[#FF1744]/08 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-[#D500F9]/08 rounded-full blur-[180px]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Leadership />
          <Skills />
          <Workflow />
          <Projects />
          <TeamLeadership />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </div>
  );
}
