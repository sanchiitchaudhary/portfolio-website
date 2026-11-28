import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import Projects from '@/sections/Projects';
import Skills from '@/sections/Skills';
import About from '@/sections/About';
import Experience from '@/sections/Experience';
import PracticeSection from '@/components/PracticeSection';
import RecruiterSection from '@/components/RecruiterSection';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import RecruiterModal from '@/components/RecruiterModal';

export default function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [recruiterModalOpen, setRecruiterModalOpen] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-[#080c09] text-emerald-50 relative selection:bg-[#10b981] selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Ambient background grid mesh */}
      {motionEnabled && (
        <div className="fixed inset-0 pointer-events-none ambient-grid opacity-40 z-0"></div>
      )}

      {/* Top Navbar Header */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenRecruiterModal={() => setRecruiterModalOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="relative z-10 space-y-12">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Experience />
        <PracticeSection />
        <RecruiterSection onOpenRecruiterModal={() => setRecruiterModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer
        motionEnabled={motionEnabled}
        onToggleMotion={() => setMotionEnabled(!motionEnabled)}
      />

      {/* Command Palette Modal (Ctrl + K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={setCommandPaletteOpen}
        onOpenRecruiterModal={() => setRecruiterModalOpen(true)}
      />

      {/* Recruiter Mode Modal */}
      <RecruiterModal
        isOpen={recruiterModalOpen}
        onClose={() => setRecruiterModalOpen(false)}
      />
    </div>
  );
}
