import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

export default function Experience() {
  const experiences = [
    {
      index: '01',
      type: 'WORK EXPERIENCE',
      role: 'AI/ML Intern',
      company: 'EY (Ernst & Young)',
      duration: 'May 2026 — Jul 2026',
      badge: 'Machine Learning & Platforms',
      description: 'Built full-stack ML platforms for internal tooling and enterprise workflows. Led development of the EY ML Playground full-pipeline machine learning suite.',
      points: [
        'Architected EY ML Playground: full-pipeline no-code ML platform for automated data audit, feature engineering, and model tuning.',
        'Engineered multi-scenario predictions hub, automated model leaderboards, and hyperparameter optimization via scikit-optimize.'
      ],
      techUsed: ['React', 'FastAPI', 'PostgreSQL', 'Python', 'statsmodels', 'pmdarima', 'scikit-optimize', 'Recharts']
    },
    {
      index: '02',
      type: 'WORK EXPERIENCE',
      role: 'SAP ABAP Intern',
      company: 'EY (Ernst & Young)',
      duration: 'Jun 2025 — Jul 2025',
      badge: 'Enterprise ERP Engineering',
      description: 'Developed custom SAP ABAP solutions, enhanced enterprise data processing workflows, and implemented customized business logic for client ERP transformation projects.',
      points: [
        'Engineered custom ABAP Reports (ALV Grid & Interactive Reports) using Open SQL to optimize enterprise data extraction.',
        'Designed and customized SAP Smart Forms and SAPscript layouts for automated enterprise documentation.',
        'Implemented User Exits, BAdIs, and Enhancement Spots to extend standard SAP ERP module functionalities.',
        'Utilized BAPIs and RFCs for secure data exchange between SAP ERP backend and external systems.'
      ],
      techUsed: ['SAP ABAP', 'SAP S/4HANA', 'Open SQL', 'ALV Reports', 'BAPIs / BAdIs', 'Smart Forms', 'SAP ERP']
    },
    {
      index: '03',
      type: 'EDUCATION',
      role: 'B.Tech — Information Technology',
      company: 'Information Technology',
      duration: 'Graduation Year 2027',
      badge: 'Academic Foundations',
      description: 'Focused on algorithms, data structures, software engineering, machine learning, information systems, and database management systems.',
      points: [
        'Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, Machine Learning, Database Management Systems, Information Systems.',
        'Hands-on research and engineering in AI agents, full-stack systems, and predictive ML models.'
      ],
      techUsed: ['Information Technology', 'Algorithms', 'Machine Learning', 'Software Architecture', 'System Design']
    }
  ];

  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#1f2e24] pb-6 gap-4">
        <div>
          <p className="text-xs font-mono-tech text-emerald-500 uppercase tracking-widest">
            FOUNDATIONS / EXPERIENCE & EDUCATION
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-mono-tech text-emerald-50 tracking-tight mt-2">
            Building at scale<span className="text-[#10b981]">.</span>
          </h2>
        </div>
        <p className="text-sm font-mono-tech text-gray-400">
          Professional engagements & academic foundations.
        </p>
      </div>

      {/* Experience Timeline Entries */}
      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <article
            key={idx}
            className="p-6 sm:p-8 rounded-2xl bg-[#0d130f] border border-[#1f2e24] hover:border-[#2d4535] transition-all space-y-6 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1f2e24] pb-4 gap-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-tech font-bold text-emerald-500">{exp.index}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#121c15] border border-[#1f2e24] text-[11px] font-mono-tech text-emerald-400">
                  {exp.type}
                </span>
              </div>
              <span className="text-xs font-mono-tech text-gray-400">{exp.duration}</span>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-2xl font-bold font-mono-tech text-emerald-50">
                  {exp.role} <span className="text-emerald-400 font-normal">@ {exp.company}</span>
                </h3>
                <span className="px-3 py-1 rounded-lg bg-[#080c09] border border-[#1f2e24] text-xs font-mono-tech text-emerald-300">
                  {exp.badge}
                </span>
              </div>
              <p className="text-sm text-gray-300 mt-2 font-sans">{exp.description}</p>
            </div>

            {/* Bullet Points */}
            <div className="space-y-2">
              {exp.points.map((pt, pIdx) => (
                <div key={pIdx} className="flex items-start gap-3 text-xs font-mono-tech text-gray-300">
                  <FiCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{pt}</span>
                </div>
              ))}
            </div>

            {/* Tech Used Pills */}
            <div className="pt-3 border-t border-[#1f2e24]/60 flex flex-wrap gap-2 font-mono-tech text-xs">
              {exp.techUsed.map((t, tIdx) => (
                <span key={tIdx} className="px-2.5 py-1 rounded bg-[#080c09] text-gray-300 border border-[#1f2e24]">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
