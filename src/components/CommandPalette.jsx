import React, { useState, useEffect } from 'react';
import { FiSearch, FiX, FiExternalLink, FiFileText, FiGithub, FiLinkedin, FiMail, FiTerminal, FiBriefcase, FiUser, FiCode } from 'react-icons/fi';

export default function CommandPalette({ isOpen, onClose, onOpenRecruiterModal }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const destinations = [
    {
      title: 'Projects & Case Studies',
      subtitle: 'EY ML Playground, Hospital Locator, ATS Scanner',
      icon: <FiCode className="text-emerald-400" />,
      href: '#projects',
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose(false);
      }
    },
    {
      title: 'Engineering Skills',
      subtitle: 'AI/ML, React, FastAPI, System Architecture',
      icon: <FiTerminal className="text-emerald-400" />,
      href: '#skills',
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose(false);
      }
    },
    {
      title: 'About Sanchit',
      subtitle: 'Engineering intelligence, bio & background',
      icon: <FiUser className="text-emerald-400" />,
      href: '#about',
      action: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        onClose(false);
      }
    },
    {
      title: 'Experience & Education',
      subtitle: 'EY AI/ML Intern & EY SAP ABAP Intern',
      icon: <FiBriefcase className="text-emerald-400" />,
      href: '#experience',
      action: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose(false);
      }
    },
    {
      title: 'Recruiter Mode',
      subtitle: 'Concise candidate overview & match summary',
      icon: <FiFileText className="text-emerald-400" />,
      href: '#recruiter',
      action: () => {
        onClose(false);
        if (onOpenRecruiterModal) onOpenRecruiterModal();
      }
    },
    {
      title: 'GitHub Profile',
      subtitle: 'Explore repositories & open source',
      icon: <FiGithub className="text-gray-400" />,
      external: true,
      href: 'https://github.com/sanchitchaudhary'
    },
    {
      title: 'LinkedIn Profile',
      subtitle: 'Connect professionally',
      icon: <FiLinkedin className="text-gray-400" />,
      external: true,
      href: 'https://linkedin.com/in/sanchitchaudhary'
    },
    {
      title: 'Contact Sanchit',
      subtitle: 'sanchiitchaudhary@gmail.com',
      icon: <FiMail className="text-emerald-400" />,
      external: true,
      href: 'mailto:sanchiitchaudhary@gmail.com'
    }
  ];

  const filtered = destinations.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-2xl bg-[#0d130f] border border-[#1f2e24] rounded-2xl shadow-2xl overflow-hidden text-emerald-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#1f2e24] bg-[#090d0a]">
          <FiSearch className="text-emerald-500 text-lg mr-3 shrink-0" />
          <input
            type="text"
            className="w-full bg-transparent text-sm focus:outline-none placeholder-gray-500 font-mono-tech text-emerald-100"
            placeholder="Search sections, projects, recruiter mode, links..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button
            onClick={() => onClose(false)}
            className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-[#1f2e24] transition-colors"
          >
            <FiX />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-[#1f2e24]/40">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-gray-500 font-mono-tech text-xs">
              No matching destinations found for "{query}"
            </div>
          ) : (
            filtered.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.external ? '_blank' : '_self'}
                rel={item.external ? 'noopener noreferrer' : ''}
                onClick={(e) => {
                  if (item.action) {
                    e.preventDefault();
                    item.action();
                  }
                }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-[#121a15] hover:border hover:border-[#1f2e24] group transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#080c09] border border-[#1f2e24] group-hover:border-[#2d4535]">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-emerald-100 group-hover:text-emerald-400 flex items-center gap-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-mono-tech">{item.subtitle}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 group-hover:text-emerald-400 font-mono-tech flex items-center gap-1">
                  Jump {item.external ? <FiExternalLink className="text-xs" /> : '↗'}
                </span>
              </a>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-[#080c09] border-t border-[#1f2e24] flex justify-between items-center text-[11px] font-mono-tech text-gray-500">
          <span>Navigate portfolio seamlessly</span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-[#121a15] border border-[#1f2e24] text-gray-400">ESC</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
