import React, { useState } from 'react';
import { 
  Code2, Terminal, Globe, Palette, Briefcase, Table, FileText, 
  Presentation, Zap, Brain, Sparkles, Search, Check
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5 text-blue-400" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-indigo-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-emerald-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-cyan-400" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-purple-400" />;
      case 'Table': return <Table className="w-5 h-5 text-emerald-400" />;
      case 'FileText': return <FileText className="w-5 h-5 text-blue-400" />;
      case 'Presentation': return <Presentation className="w-5 h-5 text-orange-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Brain': return <Brain className="w-5 h-5 text-pink-400" />;
      default: return <Sparkles className="w-5 h-5 text-blue-400" />;
    }
  };

  const filteredCategories = SKILLS_DATA.map(category => {
    if (activeTab !== 'all' && category.id !== activeTab) return null;

    const filteredSkills = category.skills.filter(skill =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filteredSkills.length === 0) return null;

    return {
      ...category,
      skills: filteredSkills
    };
  }).filter(Boolean);

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-white/5 bg-zinc-950/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            Technical Proficiency
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Skills & Capabilities
          </h2>
          <p className="max-w-xl mx-auto text-base text-zinc-400">
            A verified showcase of core programming languages, web standards, productivity tools, and soft skill strengths.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-zinc-900/80 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All Skills
            </button>
            {SKILLS_DATA.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === cat.id
                    ? 'bg-white text-black shadow-lg'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Skills Display Grid */}
        <div className="space-y-10">
          {filteredCategories.map((category) => (
            <div key={category!.id} className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-white tracking-tight">{category!.title}</h3>
                <div className="h-[1px] flex-1 bg-white/10" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category!.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="apple-card rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-blue-500/30 transition-colors">
                          {getSkillIcon(skill.icon)}
                        </div>
                        {skill.level && (
                          <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-800/80 text-zinc-300 border border-white/5">
                            {skill.level}
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-1">
                        {skill.name}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
                      <span>Verified Resume Skill</span>
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="text-center py-12 apple-card rounded-3xl p-8">
              <p className="text-zinc-400 text-sm">No skills matching "{searchQuery}"</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveTab('all'); }}
                className="mt-3 text-xs text-blue-400 hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
