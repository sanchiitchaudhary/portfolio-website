import React, { useState } from 'react';
import { FiCommand, FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import AudioDock from './AudioDock';

export default function Navbar({ onOpenCommandPalette, onOpenRecruiterModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Work', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Recruiter mode', href: '#recruiter', isModal: true },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080c09]/90 backdrop-blur-md border-b border-[#1f2e24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="px-2 py-0.5 rounded bg-[#121a15] border border-[#1f2e24] text-xs font-mono-tech text-emerald-400 group-hover:border-[#10b981] transition-colors">
            s/c
          </span>
          <span className="font-mono-tech font-bold text-sm tracking-widest text-emerald-50">
            SANCHIT<span className="text-[#10b981]">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono-tech">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              onClick={(e) => {
                if (link.isModal) {
                  e.preventDefault();
                  onOpenRecruiterModal();
                }
              }}
              className="text-gray-300 hover:text-[#10b981] transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#10b981] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* Contact link */}
          <a
            href="mailto:sanchiitchaudhary@gmail.com"
            className="px-3 py-1.5 rounded-lg bg-[#121c15] text-[#34d399] border border-[#1f2e24] hover:border-[#10b981] hover:glow-emerald transition-all flex items-center gap-1"
          >
            Contact <FiArrowUpRight className="text-xs" />
          </a>

          {/* Command Launcher Button */}
          <button
            type="button"
            onClick={() => onOpenCommandPalette(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0d130f] border border-[#1f2e24] text-gray-400 hover:text-emerald-300 hover:border-[#2d4535] transition-all text-xs"
          >
            <FiCommand className="text-emerald-400" />
            <span>Navigate</span>
            <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-[#121a15] border border-[#1f2e24] text-gray-400">
              Ctrl K
            </kbd>
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenCommandPalette(true)}
            className="p-2 rounded-lg bg-[#0d130f] border border-[#1f2e24] text-emerald-400"
            aria-label="Open command palette"
          >
            <FiCommand />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-[#0d130f] border border-[#1f2e24] text-gray-300 hover:text-emerald-400"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Audio dock widget */}
      <AudioDock />

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-[#080c09] border-b border-[#1f2e24] p-6 shadow-2xl z-50">
          <p className="text-[10px] font-mono-tech text-emerald-500 uppercase tracking-widest mb-4">
            EXPLORE PORTFOLIO
          </p>
          <div className="flex flex-col gap-4 font-mono-tech">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (link.isModal) {
                    e.preventDefault();
                    onOpenRecruiterModal();
                  }
                }}
                className="flex items-center justify-between text-base text-gray-200 hover:text-[#10b981] py-2 border-b border-[#1f2e24]/50"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs text-emerald-500">0{idx + 1}</span>
                  <span>{link.label}</span>
                </div>
                <FiArrowUpRight className="text-emerald-400" />
              </a>
            ))}
            <a
              href="mailto:sanchiitchaudhary@gmail.com"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between text-base text-emerald-400 py-2"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs text-emerald-500">06</span>
                <span>Contact</span>
              </div>
              <FiArrowUpRight className="text-emerald-400" />
            </a>
          </div>

          <div className="mt-8 pt-4 border-t border-[#1f2e24] text-[11px] font-mono-tech text-gray-500 flex justify-between">
            <span>INDIA / SOFTWARE & AI</span>
            <span>SANCHIT CHAUDHARY</span>
          </div>
        </div>
      )}
    </header>
  );
}
