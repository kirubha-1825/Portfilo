import React from 'react';
import { GraduationCap, Award, BookOpen, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-blue-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-emerald-400" />;
      default:
        return <BookOpen className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="education" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Academic Background
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Education Journey
          </h2>
          <p className="max-w-xl mx-auto text-base text-zinc-400">
            Strong academic stepping stones shaping computer science expertise and problem-solving fundamentals.
          </p>
        </div>

        {/* Timeline & Cards Layout */}
        <div className="relative border-l border-zinc-800 ml-4 sm:ml-8 lg:ml-12 space-y-12">
          {EDUCATION_DATA.map((edu, idx) => (
            <div key={edu.id} className="relative pl-8 sm:pl-12 group">
              {/* Timeline Marker Node */}
              <div className="absolute -left-[17px] top-1.5 w-9 h-9 rounded-full bg-zinc-950 border border-zinc-700 group-hover:border-blue-500 flex items-center justify-center transition-colors shadow-lg shadow-black">
                {getIcon(edu.icon)}
              </div>

              {/* Education Content Card */}
              <div className="apple-card rounded-3xl p-6 sm:p-8 hover:border-zinc-700 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {edu.year}
                      </span>
                      {edu.cgpa && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          CGPA: {edu.cgpa}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {edu.degree}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>{edu.institution}</span>
                </div>

                <ul className="space-y-2">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400/80 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
