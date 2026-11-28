import React from 'react';
import { FiX, FiCheckCircle, FiDownload, FiMail, FiLinkedin, FiExternalLink } from 'react-icons/fi';

export default function RecruiterModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-3xl bg-[#0d130f] border border-[#1f2e24] rounded-2xl shadow-2xl overflow-hidden text-emerald-50 max-h-[90vh] flex flex-col font-mono-tech"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1f2e24] bg-[#090d0a]">
          <div>
            <span className="text-[10px] text-emerald-500 uppercase tracking-widest block">RECRUITER MODE</span>
            <h3 className="text-lg font-bold text-emerald-100">Sanchit Chaudhary — Executive Profile</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#1f2e24] transition-colors"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 font-sans text-xs sm:text-sm">
          {/* Target Roles & Location */}
          <div className="p-4 rounded-xl bg-[#080c09] border border-[#1f2e24] grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-tech text-xs">
            <div>
              <span className="text-[10px] text-gray-500 uppercase block">TARGET ROLES</span>
              <strong className="text-emerald-300">Software & AI/ML Engineer</strong>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 uppercase block">AVAILABILITY</span>
              <strong className="text-emerald-400">Immediate / 2026</strong>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 uppercase block">EXPERIENCE</span>
              <strong className="text-emerald-300">EY AI/ML & SAP ABAP Intern</strong>
            </div>
          </div>

          {/* Key Competencies Matrix */}
          <div className="space-y-3">
            <h4 className="font-mono-tech text-xs font-bold text-emerald-400 uppercase tracking-wider">
              CORE TECHNICAL COMPETENCIES
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-tech text-xs">
              <div className="p-3 rounded-lg bg-[#080c09] border border-[#1f2e24] space-y-1">
                <span className="text-emerald-400 font-bold block">Machine Learning & AI</span>
                <p className="text-gray-400 text-[11px]">Python, FastAPI, Sentence Transformers, pgvector, statsmodels, pmdarima, scikit-optimize, LightGBM, Prophet, Optuna.</p>
              </div>
              <div className="p-3 rounded-lg bg-[#080c09] border border-[#1f2e24] space-y-1">
                <span className="text-emerald-400 font-bold block">Full Stack & Web</span>
                <p className="text-gray-400 text-[11px]">React, Next.js, Node.js, Express, Tailwind CSS, Recharts, REST APIs.</p>
              </div>
              <div className="p-3 rounded-lg bg-[#080c09] border border-[#1f2e24] space-y-1">
                <span className="text-emerald-400 font-bold block">Data & Cloud</span>
                <p className="text-gray-400 text-[11px]">PostgreSQL, pgvector, Open SQL, Scikit-learn, Pandas, Git, Docker, Linux.</p>
              </div>
              <div className="p-3 rounded-lg bg-[#080c09] border border-[#1f2e24] space-y-1">
                <span className="text-emerald-400 font-bold block">Enterprise ERP</span>
                <p className="text-gray-400 text-[11px]">SAP ABAP, SAP S/4HANA, BAPIs, BAdIs, ALV Reports, Smart Forms.</p>
              </div>
            </div>
          </div>

          {/* Proof Points */}
          <div className="space-y-3">
            <h4 className="font-mono-tech text-xs font-bold text-emerald-400 uppercase tracking-wider">
              VERIFIED PROJECT PROOF POINTS
            </h4>
            <ul className="space-y-2 font-mono-tech text-xs text-gray-300">
              <li className="flex items-start gap-2.5 p-3 rounded-lg bg-[#080c09] border border-[#1f2e24]">
                <FiCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>AI JobMatch Platform:</strong> Built 384-dim Sentence Transformers vector matching with PostgreSQL pgvector, 5-factor hybrid scoring, and LLM match justifications.</span>
              </li>
              <li className="flex items-start gap-2.5 p-3 rounded-lg bg-[#080c09] border border-[#1f2e24]">
                <FiCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>EY ML Playground:</strong> Architected full-pipeline no-code ML platform for automated data audits, feature selection, and forecast visualization.</span>
              </li>
              <li className="flex items-start gap-2.5 p-3 rounded-lg bg-[#080c09] border border-[#1f2e24]">
                <FiCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>OpEx Studio (Takeda × EY):</strong> Implemented Dynamic Time Warping (DTW) model routing across time-series forecasting models (ARIMA, Prophet, LightGBM).</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#090d0a] border-t border-[#1f2e24] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <a
              href="mailto:sanchiitchaudhary@gmail.com"
              className="px-4 py-2 rounded-lg bg-[#121c15] text-emerald-300 border border-[#1f2e24] hover:border-[#10b981] flex items-center gap-1.5"
            >
              <FiMail /> Contact Email
            </a>
            <a
              href="https://linkedin.com/in/sanchitchaudhary"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-[#121c15] text-emerald-300 border border-[#1f2e24] hover:border-[#10b981] flex items-center gap-1.5"
            >
              <FiLinkedin /> LinkedIn <FiExternalLink className="text-[10px]" />
            </a>
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-lg bg-[#10b981] text-black font-bold hover:bg-[#34d399] flex items-center gap-2 glow-emerald"
          >
            <FiDownload /> Download Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}
