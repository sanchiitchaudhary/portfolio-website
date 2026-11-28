import React from 'react';
import { FiArrowUp } from 'react-icons/fi';

export default function Footer({ motionEnabled, onToggleMotion }) {
  return (
    <footer className="w-full bg-[#080c09] border-t border-[#1f2e24] py-8 px-4 sm:px-6 lg:px-8 font-mono-tech text-xs text-gray-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Brand Details */}
        <div className="flex items-center gap-4">
          <span className="font-bold text-emerald-100">Sanchit Chaudhary</span>
          <span className="text-gray-600">|</span>
          <span className="text-gray-400">Software & AI Engineer</span>
        </div>

        {/* Center Ambient Motion Toggle */}
        <button
          type="button"
          onClick={onToggleMotion}
          className={`px-3 py-1.5 rounded-full border text-xs transition-all ${
            motionEnabled
              ? 'bg-[#121c15] text-[#34d399] border-[#10b981]'
              : 'bg-[#0d130f] text-gray-500 border-[#1f2e24] hover:text-gray-300'
          }`}
        >
          <span>○</span> Background motion: {motionEnabled ? 'ON' : 'OFF'}
        </button>

        {/* Right Back to top link */}
        <a
          href="#home"
          className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Back to top <FiArrowUp className="text-xs" />
        </a>
      </div>
    </footer>
  );
}
