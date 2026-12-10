import React from 'react';
import { BookOpen, Code2, Brain, Zap, CheckCircle2, User, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlights = [
    {
      title: "BCA Student",
      subtitle: "Muthayammal College of Arts and Science",
      desc: "Currently pursuing Bachelor of Computer Applications with a 6.21 CGPA, building strong computer science fundamentals.",
      icon: BookOpen,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20"
    },
    {
      title: "Software Development",
      subtitle: "Core Focus & Passion",
      desc: "Deep interest in object-oriented programming, data structures, full-stack concepts, and modern web application development.",
      icon: Code2,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/20"
    },
    {
      title: "Problem Solving",
      subtitle: "Analytical Mindset",
      desc: "Passionate about designing logical solutions, breaking down complex programming challenges, and optimizing code flow.",
      icon: Brain,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Continuous Learner",
      subtitle: "Future Ready",
      desc: "Quick learner eager to adapt to emerging frameworks, cloud infrastructure practices, and software deployment pipelines.",
      icon: Zap,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/20"
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10 border-t border-white/5 bg-zinc-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Tag Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            About Me
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mt-4 mb-4">
            {PERSONAL_INFO.aboutHeadline}
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 leading-relaxed">
            A dedicated computer applications student focused on software engineering principles, clean code structure, and hands-on technical growth.
          </p>
        </div>

        {/* Main Bio Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Main Editorial Text Box */}
          <div className="lg:col-span-7 apple-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs text-zinc-400">Aspiring Software Developer</p>
                </div>
              </div>

              <p className="text-zinc-300 text-base leading-relaxed mb-6">
                {PERSONAL_INFO.aboutBio}
              </p>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-300">
                    <strong className="text-white font-semibold">Full-Stack Development Foundation:</strong> Proficient in standard web structures (HTML, CSS) and Object-Oriented Programming (Java, Python).
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-300">
                    <strong className="text-white font-semibold">Practical Cloud Exposure:</strong> Experienced 15-day Cloud Computing & DevOps internship covering VMs, networking, storage, and deployment fundamentals.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-300">
                    <strong className="text-white font-semibold">Team & Growth Mindset:</strong> Eager to contribute to innovative software development teams and build scalable applications.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
              <div>
                <span className="text-zinc-500">Location:</span> <span className="text-zinc-200 font-medium">Salem / Rasipuram, India</span>
              </div>
              <div>
                <span className="text-zinc-500">Degree:</span> <span className="text-zinc-200 font-medium">BCA (Pursuing)</span>
              </div>
              <div>
                <span className="text-zinc-500">CGPA:</span> <span className="text-blue-400 font-bold">6.21</span>
              </div>
            </div>
          </div>

          {/* Quick Highlight Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="apple-card rounded-2xl p-6 hover:scale-[1.01] transition-transform flex items-start gap-4"
                >
                  <div className={`p-3 rounded-2xl border ${item.bg} shrink-0`}>
                    <IconComp className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{item.title}</h4>
                    <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider block mb-1">
                      {item.subtitle}
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
