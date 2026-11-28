import React from 'react';
import { FiLinkedin, FiArrowUpRight } from 'react-icons/fi';

export default function About() {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Section Header */}
      <div className="border-b border-[#1f2e24] pb-6">
        <p className="text-xs font-mono-tech text-emerald-500 uppercase tracking-widest">
          02 / THE ENGINEER
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold font-mono-tech text-emerald-50 tracking-tight mt-2">
          Curiosity.<br />
          Built into code<span className="text-[#10b981]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Styled Portrait Frame */}
        <div className="lg:col-span-5">
          <figure className="relative rounded-2xl bg-[#0d130f] border border-[#1f2e24] p-4 shadow-2xl overflow-hidden group hover:border-[#2d4535] transition-all">
            <div className="relative h-80 sm:h-96 w-full rounded-xl bg-[#080c09] border border-[#1f2e24] flex flex-col items-center justify-center p-6 overflow-hidden">
              <div className="absolute inset-0 ambient-grid opacity-30"></div>
              
              <div className="w-24 h-24 rounded-full bg-[#121c15] border-2 border-[#10b981] flex items-center justify-center text-[#10b981] text-3xl font-mono-tech font-bold glow-emerald z-10 mb-4">
                SC
              </div>

              <h3 className="text-xl font-bold font-mono-tech text-emerald-100 z-10">Sanchit Chaudhary</h3>
              <p className="text-xs font-mono-tech text-emerald-400 z-10 mt-1">Software & AI Engineer</p>

              <div className="mt-6 flex items-center gap-2 z-10">
                <span className="px-3 py-1 rounded-full bg-[#121c15] border border-[#1f2e24] text-[11px] font-mono-tech text-gray-300">
                  INDIA
                </span>
                <span className="px-3 py-1 rounded-full bg-[#121c15] border border-[#1f2e24] text-[11px] font-mono-tech text-emerald-400">
                  EY INTERN ALUMNI
                </span>
              </div>
            </div>

            <figcaption className="mt-3 flex items-center justify-between text-xs font-mono-tech text-gray-400 px-2">
              <span>Sanchit Chaudhary</span>
              <span className="text-emerald-500">IND / FULL-STACK & AI</span>
            </figcaption>
          </figure>
        </div>

        {/* Right Content Bio */}
        <div className="lg:col-span-7 space-y-6 text-gray-300 font-sans leading-relaxed">
          <p className="text-base sm:text-lg">
            Software Engineer specializing in full-stack development, machine learning platforms, time-series forecasting, and cloud architecture.
          </p>

          <p className="text-sm text-gray-400">
            During my AI/ML Internship at <strong className="text-emerald-300">EY (Ernst & Young)</strong>, I architected the <strong className="text-emerald-300">EY ML Playground</strong> — a full-pipeline no-code ML platform that automates data audits, target selections, hyperparameter tuning, and forecast visualisations. I also engineered <strong className="text-emerald-300">OpEx Studio</strong> for a Takeda × EY consulting engagement, integrating Dynamic Time Warping (DTW) to route time-series spend curves across ARIMA, Prophet, and LightGBM models.
          </p>

          <p className="text-sm text-gray-400">
            My engineering philosophy centers on clean code architecture, mathematically grounded algorithms, performant APIs, and building tools that make complex AI systems accessible and intuitive.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4 font-mono-tech text-xs">
            <a
              href="https://linkedin.com/in/sanchitchaudhary"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-[#10b981] text-black font-semibold hover:bg-[#34d399] transition-all flex items-center gap-2 glow-emerald"
            >
              <FiLinkedin /> Connect on LinkedIn <FiArrowUpRight />
            </a>

            <a
              href="mailto:sanchiitchaudhary@gmail.com"
              className="px-5 py-3 rounded-xl bg-[#121a15] text-emerald-300 border border-[#1f2e24] hover:border-[#10b981] transition-all flex items-center gap-2"
            >
              Send an email <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
