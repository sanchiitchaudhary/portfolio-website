import React from 'react';
import { FiFileText, FiArrowUpRight } from 'react-icons/fi';

export default function RecruiterSection({ onOpenRecruiterModal }) {
  return (
    <section id="recruiter" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#1c291e] via-[#0d1410] to-[#080c09] border border-[#2d4535] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono-tech text-emerald-400 uppercase tracking-widest">
            HIRING FOR YOUR TEAM?
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold font-mono-tech text-emerald-50 tracking-tight">
            Connect your requirements to my work<span className="text-[#10b981]">.</span>
          </h2>
          <p className="text-sm text-gray-300 font-sans leading-relaxed">
            Targeting Software Engineer, AI/ML Engineer, and Full-Stack Developer roles. View a concise candidate summary and project proof points.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenRecruiterModal}
            className="px-6 py-3.5 rounded-xl bg-[#10b981] text-black font-mono-tech font-bold text-xs hover:bg-[#34d399] transition-all flex items-center gap-2 glow-emerald shadow-lg"
          >
            <FiFileText className="text-sm" /> Open Recruiter Mode <FiArrowUpRight />
          </button>
        </div>
      </div>
    </section>
  );
}
