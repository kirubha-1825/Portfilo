import React from 'react';
import { ArrowRight, Code2, Terminal, Sparkles, ChevronDown, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = el.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background Glows & Apple-Style Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[350px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-cyan-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300 backdrop-blur-md mb-8 shadow-xl shadow-black/50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-medium">BCA Student & Aspiring Software Developer</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400 hidden sm:inline">Salem, India</span>
        </div>

        {/* Main Name Headline */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-4 drop-shadow-sm">
          {PERSONAL_INFO.name}
        </h1>

        {/* Subtitle Role */}
        <p className="text-xl sm:text-3xl lg:text-4xl font-semibold text-gradient-blue tracking-tight mb-8">
          {PERSONAL_INFO.role}
        </p>

        {/* Main Description */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed font-normal mb-10">
          "{PERSONAL_INFO.heroDescription}"
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollToSection('skills')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-100 transition-all duration-300 shadow-xl shadow-white/10 hover:scale-[1.02] text-sm tracking-tight"
          >
            <span>View My Work</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800/90 text-white font-medium rounded-full border border-white/10 hover:border-zinc-700 transition-all duration-300 backdrop-blur-md text-sm tracking-tight"
          >
            <span>Contact Me</span>
          </button>
        </div>

        {/* Tech Stack Pills / Quick Highlights */}
        <div className="pt-8 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div className="apple-glass rounded-2xl p-4 text-center group hover:border-blue-500/30 transition-all">
            <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mb-1">Degree</div>
            <div className="text-sm sm:text-base font-semibold text-white group-hover:text-blue-400 transition-colors">BCA Pursuing</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">MCAS Autonomous</div>
          </div>

          <div className="apple-glass rounded-2xl p-4 text-center group hover:border-emerald-500/30 transition-all">
            <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mb-1">Core Tech</div>
            <div className="text-sm sm:text-base font-semibold text-white group-hover:text-emerald-400 transition-colors">Java & Python</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Web & Logic</div>
          </div>

          <div className="apple-glass rounded-2xl p-4 text-center group hover:border-cyan-500/30 transition-all">
            <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mb-1">Experience</div>
            <div className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Cloud & DevOps</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Optimus Technocrates</div>
          </div>

          <div className="apple-glass rounded-2xl p-4 text-center group hover:border-purple-500/30 transition-all">
            <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mb-1">Focus</div>
            <div className="text-sm sm:text-base font-semibold text-white group-hover:text-purple-400 transition-colors">Full-Stack</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Problem Solving</div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
        <button
          onClick={() => scrollToSection('about')}
          className="p-2 rounded-full text-zinc-400 hover:text-white transition-colors animate-bounce"
          aria-label="Scroll down to About section"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
