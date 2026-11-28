import React from 'react';
import { FiGithub, FiCode, FiArrowUpRight, FiTerminal } from 'react-icons/fi';

export default function PracticeSection() {
  const profiles = [
    {
      title: 'GitHub',
      handle: '@sanchitchaudhary',
      mark: '</>',
      description: 'Explore open source codebases, ML repositories, and backend services.',
      href: 'https://github.com/sanchitchaudhary',
      icon: <FiGithub className="text-emerald-400 text-xl" />
    },
    {
      title: 'LeetCode',
      handle: '@sanchitchaudhary',
      mark: '{ }',
      description: 'Algorithm practice, data structure optimization, and competitive coding.',
      href: 'https://leetcode.com',
      icon: <FiCode className="text-emerald-400 text-xl" />
    },
    {
      title: 'GeeksforGeeks',
      handle: '@sanchitchaudhary',
      mark: 'λ',
      description: 'Problem-solving activity, system design reading, and technical articles.',
      href: 'https://geeksforgeeks.org',
      icon: <FiTerminal className="text-emerald-400 text-xl" />
    }
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-[#1f2e24] pb-4">
        <p className="text-[11px] font-mono-tech text-emerald-500 uppercase tracking-widest">
          CONTINUOUS PRACTICE
        </p>
        <h3 className="text-2xl font-bold font-mono-tech text-emerald-50 mt-1">
          Behind the projects, the practice<span className="text-[#10b981]">.</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono-tech">
        {profiles.map((prof, idx) => (
          <a
            key={idx}
            href={prof.href}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-2xl bg-[#0d130f] border border-[#1f2e24] hover:border-[#10b981] hover:glow-emerald transition-all group space-y-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-[#080c09] border border-[#1f2e24] flex items-center justify-center font-mono-tech font-bold text-emerald-400 text-sm group-hover:border-[#10b981]">
                {prof.mark}
              </span>
              <FiArrowUpRight className="text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-emerald-100 group-hover:text-emerald-400">
                {prof.title}
              </h4>
              <span className="text-xs text-emerald-500">{prof.handle}</span>
              <p className="text-xs text-gray-400 font-sans leading-relaxed pt-2">
                {prof.description}
              </p>
            </div>

            <div className="pt-2 text-[11px] text-emerald-400 flex items-center gap-1">
              <span>View coding profile</span> ↗
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
