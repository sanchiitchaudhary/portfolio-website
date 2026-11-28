import React, { useState } from 'react';
import { FiExternalLink, FiCheckCircle } from 'react-icons/fi';

export default function ProjectCard({ project }) {
  const [activeStage, setActiveStage] = useState(0);

  const currentStage = project.architectureStages
    ? project.architectureStages[activeStage]
    : null;

  return (
    <article 
      id={`project-${project.id}`} 
      className="glass-panel rounded-2xl border border-[#1f2e24] p-6 lg:p-8 space-y-6 hover:border-[#2d4535] transition-all duration-300"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Visual Preview Box */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-xl bg-[#080c09] border border-[#1f2e24] overflow-hidden group">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d130f] border-b border-[#1f2e24] text-[11px] font-mono-tech text-gray-400">
              <span className="text-emerald-400 font-semibold">{project.title}</span>
              <span className="text-gray-500 group-hover:text-emerald-400 transition-colors flex items-center gap-1">
                VIEW DEMO <FiExternalLink className="text-[10px]" />
              </span>
            </div>

            {/* Image / Graphic Display */}
            <div className="relative h-56 sm:h-64 w-full bg-[#0d1611] flex items-center justify-center p-6 overflow-hidden">
              {/* Geometric Cyber Background Graphic */}
              <div className="absolute inset-0 opacity-20 ambient-grid pointer-events-none"></div>
              
              <div className="relative z-10 text-center space-y-3 max-w-sm">
                <div className="w-12 h-12 rounded-xl bg-[#121c15] border border-[#10b981]/40 flex items-center justify-center mx-auto text-emerald-400 font-mono-tech text-lg font-bold glow-emerald">
                  {project.number}
                </div>
                <h4 className="text-emerald-100 font-mono-tech font-semibold text-base">{project.title}</h4>
                <p className="text-xs font-mono-tech text-gray-400 line-clamp-2">{project.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono-tech">
            <span className="text-emerald-500">/ {project.number}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#121c15] border border-[#1f2e24] text-emerald-400">
              {project.category}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-mono-tech text-emerald-50 tracking-tight">
            {project.title}
          </h3>

          <p className="text-sm text-gray-400 leading-relaxed font-sans">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-1 font-mono-tech text-xs">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-[#080c09] text-emerald-300 border border-[#1f2e24]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-4 pt-3 font-mono-tech text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-[#121a15] text-emerald-300 border border-[#1f2e24] hover:border-[#10b981] transition-all flex items-center gap-2"
              >
                <span>&lt;/&gt;</span> View source on GitHub <FiExternalLink />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-[#10b981] text-black font-semibold hover:bg-[#34d399] transition-all flex items-center gap-2 glow-emerald"
              >
                Live Demo <FiExternalLink />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Accordion Case Study: Explore the Engineering */}
      <details className="group mt-6 border-t border-[#1f2e24] pt-4">
        <summary className="flex items-center justify-between cursor-pointer py-2 text-xs font-mono-tech text-emerald-400 hover:text-emerald-300 transition-colors select-none">
          <span className="font-semibold text-sm tracking-wide">Explore the engineering</span>
          <span className="text-gray-500 text-[11px] hidden sm:inline">Problem / Solution / System Walkthrough</span>
          <span className="p-1 rounded bg-[#121a15] border border-[#1f2e24] group-open:rotate-45 transition-transform text-emerald-400">
            +
          </span>
        </summary>

        <div className="mt-6 space-y-6 pt-4 border-t border-[#1f2e24]/60">
          {/* Problem vs Approach Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-[#080c09] border border-[#1f2e24] space-y-2">
              <p className="text-[10px] font-mono-tech text-emerald-500 uppercase tracking-widest">THE PROBLEM</p>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">{project.problem}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#080c09] border border-[#1f2e24] space-y-2">
              <p className="text-[10px] font-mono-tech text-emerald-500 uppercase tracking-widest">THE APPROACH</p>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">{project.approach}</p>
            </div>
          </div>

          {/* Interactive Architecture Walkthrough Stage Selector */}
          {project.architectureStages && (
            <div className="space-y-4 p-5 rounded-xl bg-[#080c09] border border-[#1f2e24]">
              <div className="flex items-center justify-between text-xs font-mono-tech pb-3 border-b border-[#1f2e24]">
                <div>
                  <p className="text-[10px] text-emerald-500 uppercase tracking-widest">SYSTEM WALKTHROUGH</p>
                  <h4 className="text-emerald-100 font-semibold text-sm">Inside the architecture</h4>
                </div>
                <span className="text-gray-500 text-[10px]">SELECT A STAGE</span>
              </div>

              {/* Stage Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono-tech text-xs">
                {project.architectureStages.map((stg, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`p-2.5 rounded-lg border text-left transition-all duration-200 ${
                      activeStage === idx
                        ? 'bg-[#121c15] text-[#34d399] border-[#10b981] glow-emerald'
                        : 'bg-[#0d130f] text-gray-400 border-[#1f2e24] hover:border-[#2d4535] hover:text-emerald-200'
                    }`}
                  >
                    <span className="block text-[10px] text-emerald-500 font-mono-tech">{stg.stage}</span>
                    <strong className="block text-xs font-medium truncate">{stg.title}</strong>
                  </button>
                ))}
              </div>

              {/* Active Stage Description Box */}
              {currentStage && (
                <div className="p-4 rounded-lg bg-[#0d130f] border border-[#10b981]/30 flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#10b981] mt-1.5 shrink-0 glow-emerald"></span>
                  <div>
                    <h5 className="text-xs font-mono-tech font-bold text-emerald-300">
                      {currentStage.stage} — {currentStage.title}
                    </h5>
                    <p className="text-xs text-gray-300 mt-1 font-sans leading-relaxed">
                      {currentStage.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Key Feature Checkmarks */}
          <div className="space-y-3">
            <p className="text-[10px] font-mono-tech text-emerald-500 uppercase tracking-widest">KEY SYSTEM FEATURES</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono-tech text-gray-300">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-[#080c09] border border-[#1f2e24]">
                  <FiCheckCircle className="text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </article>
  );
}
