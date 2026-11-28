import React, { useState } from 'react';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    {
      index: '01',
      title: 'AI & Machine Learning',
      subtitle: 'Models, Agents & Forecasting',
      focus: 'FOCUS / Model Architecture & Automated ML',
      description: 'Building full-pipeline machine learning platforms, time-series forecasting algorithms, hyperparameter optimization, and ReAct agent workflows.',
      technologies: ['Python', 'FastAPI', 'Sentence Transformers', 'PyTorch', 'statsmodels', 'pmdarima', 'scikit-optimize', 'LightGBM', 'Optuna', 'Prophet', 'DTW Clustering'],
      appliedProjects: [
        { name: 'AI JobMatch Recommendation', href: '#project-ai-job-recommendation' },
        { name: 'EY ML Playground', href: '#project-ey-ml-playground' },
        { name: 'OpEx Studio (Takeda)', href: '#project-opex-studio' },
        { name: 'ATS Resume Scanner', href: '#project-ats-resume-scanner' }
      ]
    },
    {
      index: '02',
      title: 'Full Stack Development',
      subtitle: 'Interactive UI & REST APIs',
      focus: 'FOCUS / Modern Web & React Applications',
      description: 'Designing performant React web interfaces, state management, Recharts data visualization dashboards, and resilient RESTful API services.',
      technologies: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'FastAPI', 'Node.js', 'Express.js', 'Recharts'],
      appliedProjects: [
        { name: 'EY ML Playground', href: '#project-ey-ml-playground' },
        { name: 'Hospital X-Ray Locator App', href: '#project-hospital-locator' }
      ]
    },
    {
      index: '03',
      title: 'Data & ML Infrastructure',
      subtitle: 'Databases & Pipeline Audit',
      focus: 'FOCUS / Data Storage & Ingestion Engines',
      description: 'Architecting robust data ingestion pipelines, CP×CC segmentation frameworks, relational PostgreSQL databases, and automated audit metrics.',
      technologies: ['PostgreSQL', 'pgvector', 'Open SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'TF-IDF', 'SQLAlchemy'],
      appliedProjects: [
        { name: 'AI JobMatch Recommendation', href: '#project-ai-job-recommendation' },
        { name: 'EY ML Playground', href: '#project-ey-ml-playground' },
        { name: 'Hospital X-Ray Locator App', href: '#project-hospital-locator' }
      ]
    },
    {
      index: '04',
      title: 'Cloud, SAP & Enterprise Tools',
      subtitle: 'Enterprise Systems & SAP ABAP',
      focus: 'FOCUS / Enterprise Systems & ERP Optimization',
      description: 'Developing custom SAP ABAP solutions, ALV reports, BAPIs, BAdIs, User Exits, Smart Forms, Docker containerization, and Git DevOps workflows.',
      technologies: ['SAP ABAP', 'SAP S/4HANA', 'BAPIs / BAdIs', 'ALV Reports', 'Open SQL', 'Git', 'Docker', 'Linux', 'Vite'],
      appliedProjects: [
        { name: 'SAP ABAP ERP Transformation (EY)', href: '#experience' }
      ]
    }
  ];

  const activeData = categories[activeCategory];

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#1f2e24] pb-6 gap-4">
        <div>
          <p className="text-xs font-mono-tech text-emerald-500 uppercase tracking-widest">
            CAPABILITIES / CONNECTED TO REAL WORK
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-mono-tech text-emerald-50 tracking-tight mt-2">
            The engineering toolkit<span className="text-[#10b981]">.</span>
          </h2>
        </div>
        <p className="text-sm font-mono-tech text-gray-400">
          Select a discipline to explore details.
        </p>
      </div>

      {/* Interactive Split Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Discipline Category Tabs */}
        <div className="lg:col-span-5 space-y-3">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveCategory(idx)}
              className={`w-full p-4 rounded-xl border text-left transition-all duration-300 flex items-center justify-between font-mono-tech group ${
                activeCategory === idx
                  ? 'bg-[#121c15] text-[#34d399] border-[#10b981] glow-emerald shadow-lg'
                  : 'bg-[#0d130f] text-gray-300 border-[#1f2e24] hover:border-[#2d4535] hover:text-emerald-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-xs text-emerald-500 font-bold">{cat.index}</span>
                <div>
                  <h3 className="font-semibold text-sm">{cat.title}</h3>
                  <small className="text-xs text-gray-400 block font-sans mt-0.5">{cat.subtitle}</small>
                </div>
              </div>
              <FiArrowUpRight className={`text-sm transition-transform ${activeCategory === idx ? 'text-emerald-400 translate-x-0.5 -translate-y-0.5' : 'text-gray-500 group-hover:text-emerald-400'}`} />
            </button>
          ))}
        </div>

        {/* Right Active Detail Panel */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0d130f] border border-[#1f2e24] space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#1f2e24] pb-4">
            <span className="text-xs font-mono-tech text-emerald-500 uppercase tracking-widest">
              {activeData.focus}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#121c15] border border-[#1f2e24] text-[11px] font-mono-tech text-emerald-400">
              DISCIPLINE {activeData.index}
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold font-mono-tech text-emerald-50">
              {activeData.title}
            </h3>
            <p className="text-sm text-gray-300 mt-2 leading-relaxed font-sans">
              {activeData.description}
            </p>
          </div>

          {/* Technology Badges */}
          <div className="space-y-3">
            <p className="text-[11px] font-mono-tech text-gray-400 uppercase tracking-wider">
              TECHNOLOGIES & METHODS
            </p>
            <div className="flex flex-wrap gap-2 font-mono-tech text-xs">
              {activeData.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-[#080c09] text-emerald-300 border border-[#1f2e24] flex items-center gap-1.5"
                >
                  <FiCheck className="text-emerald-400 text-xs" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Applied In Projects */}
          <div className="pt-4 border-t border-[#1f2e24] space-y-3">
            <p className="text-[11px] font-mono-tech text-emerald-500 uppercase tracking-wider">
              APPLIED IN REAL WORK
            </p>
            <div className="flex flex-wrap gap-3 font-mono-tech text-xs">
              {activeData.appliedProjects.map((proj, idx) => (
                <a
                  key={idx}
                  href={proj.href}
                  className="px-3 py-1.5 rounded-lg bg-[#121a15] text-emerald-300 border border-[#1f2e24] hover:border-[#10b981] transition-all flex items-center gap-1"
                >
                  <span className="text-emerald-500">↳</span> {proj.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
