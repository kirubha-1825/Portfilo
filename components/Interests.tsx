import React from 'react';
import { Layers, Database, Cpu, Sparkles, Compass } from 'lucide-react';
import { INTERESTS_DATA } from '../data/portfolioData';

export const Interests: React.FC = () => {
  const getInterestIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-blue-400" />;
      case 'Database': return <Database className="w-6 h-6 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-purple-400" />;
      default: return <Sparkles className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="interests" className="py-24 relative z-10 border-t border-white/5 bg-zinc-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
            Passions & Exploration
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            What I Like to Explore
          </h2>
          <p className="max-w-xl mx-auto text-base text-zinc-400">
            Driven by curiosity to continually learn, build, and master modern software engineering domains.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INTERESTS_DATA.map((item, idx) => (
            <div
              key={item.id}
              className="apple-card rounded-3xl p-8 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.accent} rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform`} />

              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/20 transition-colors">
                  {getInterestIcon(item.iconName)}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
                <span>Core Area 0{idx + 1}</span>
                <Compass className="w-3.5 h-3.5 text-zinc-400 group-hover:rotate-45 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
