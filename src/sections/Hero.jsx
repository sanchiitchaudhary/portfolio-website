import React, { useEffect, useRef } from 'react';
import { FiArrowDown, FiArrowUpRight, FiGithub } from 'react-icons/fi';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Node network state
    const numNodes = 24;
    const nodes = Array.from({ length: numNodes }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: Math.random() * 2 + 1.5,
    }));

    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.25 * (1 - dist / 110)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes and calculate mouse attraction/repulsion
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          node.x -= (dx / dist) * 1.5;
          node.y -= (dy / dist) * 1.5;
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = dist < 80 ? '#34d399' : '#10b981';
        ctx.shadowBlur = dist < 80 ? 12 : 4;
        ctx.shadowColor = '#10b981';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-between pt-8 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Topline Mono Header Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono-tech text-emerald-500/80 uppercase tracking-wider pb-6 border-b border-[#1f2e24]">
        <span>PERSONAL RESEARCH ENVIRONMENT</span>
        <span>LOCATION / IND</span>
      </div>

      {/* Main Hero Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto py-8 items-center">
        {/* Left Column: Hero Text */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121c15] border border-[#1f2e24] text-xs font-mono-tech text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-[#10b981] beacon-dot"></span>
            <span>Open to full-time & internship opportunities</span>
          </div>

          <p className="text-xs font-mono-tech text-gray-400 uppercase tracking-widest">
            SANCHIT CHAUDHARY / SOFTWARE & AI ENGINEER
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-mono-tech tracking-tight text-emerald-50 leading-[1.08]">
            Engineering<br />
            intelligence<span className="text-[#10b981]">.</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl font-sans leading-relaxed">
            I build full-stack machine learning platforms, automated AI engines, and high-performance backend systems that solve real-world problems.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono-tech text-xs">
            <a
              href="#projects"
              className="px-5 py-3 rounded-xl bg-[#10b981] text-black font-semibold hover:bg-[#34d399] transition-all flex items-center gap-2 shadow-lg shadow-[#10b981]/20 glow-emerald"
            >
              Explore my work <FiArrowDown />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-[#121a15] text-emerald-300 border border-[#1f2e24] hover:border-[#10b981] transition-all flex items-center gap-2"
            >
              View resume <FiArrowUpRight />
            </a>

            <a
              href="https://github.com/sanchitchaudhary"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-[#0d130f] text-gray-400 border border-[#1f2e24] hover:text-emerald-300 hover:border-[#2d4535] transition-all flex items-center gap-2"
            >
              <FiGithub /> GitHub <FiArrowUpRight className="text-xs" />
            </a>
          </div>
        </div>

        {/* Right Column: Neural Environment Canvas Widget */}
        <div className="lg:col-span-5 w-full">
          <div className="relative rounded-2xl bg-[#0d130f] border border-[#1f2e24] p-5 shadow-2xl overflow-hidden group hover:border-[#2d4535] transition-all">
            {/* Widget Heading */}
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-emerald-400 pb-3 border-b border-[#1f2e24] mb-3">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
                NEURAL ENVIRONMENT
              </span>
              <span className="text-gray-500">INTERACTIVE / 01</span>
            </div>

            {/* Interactive Canvas Area */}
            <div className="relative h-64 w-full rounded-xl bg-[#080c09] border border-[#1f2e24]/60 overflow-hidden">
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#080c09] via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Canvas Quick Section Shortcuts */}
            <nav className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#1f2e24] text-[11px] font-mono-tech">
              <a href="#projects" className="p-2 rounded-lg bg-[#121a15] text-emerald-300 hover:bg-[#1a261f] hover:text-emerald-400 text-center transition-colors">
                <span className="text-emerald-500 block text-[9px]">01</span>
                Projects ↗
              </a>
              <a href="#skills" className="p-2 rounded-lg bg-[#121a15] text-emerald-300 hover:bg-[#1a261f] hover:text-emerald-400 text-center transition-colors">
                <span className="text-emerald-500 block text-[9px]">02</span>
                Skills ↗
              </a>
              <a href="mailto:sanchiitchaudhary@gmail.com" className="p-2 rounded-lg bg-[#121a15] text-emerald-300 hover:bg-[#1a261f] hover:text-emerald-400 text-center transition-colors">
                <span className="text-emerald-500 block text-[9px]">03</span>
                Contact ↗
              </a>
            </nav>
            <p className="text-[10px] font-mono-tech text-gray-500 text-center mt-2 uppercase tracking-widest">
              AN EXPLORATION OF CONNECTED INTELLIGENCE
            </p>
          </div>
        </div>
      </div>

      {/* Hero Bottom Monospace Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono-tech text-gray-500 pt-6 border-t border-[#1f2e24] gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-2 py-0.5 rounded bg-[#121a15] text-emerald-400 border border-[#1f2e24]">REACT</span>
          <span className="px-2 py-0.5 rounded bg-[#121a15] text-emerald-400 border border-[#1f2e24]">FASTAPI</span>
          <span className="px-2 py-0.5 rounded bg-[#121a15] text-emerald-400 border border-[#1f2e24]">PYTHON</span>
          <span className="px-2 py-0.5 rounded bg-[#121a15] text-emerald-400 border border-[#1f2e24]">POSTGRESQL</span>
          <span className="px-2 py-0.5 rounded bg-[#121a15] text-emerald-400 border border-[#1f2e24]">SAP ABAP</span>
        </div>

        <a href="#projects" className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors">
          SCROLL TO EXPLORE <FiArrowDown className="text-xs" />
        </a>
      </div>
    </section>
  );
}
