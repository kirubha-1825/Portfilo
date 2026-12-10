import React from 'react';
import { X, FileText, Mail, Phone, MapPin, Linkedin, Github, CheckCircle2, Award, GraduationCap, Cloud } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA, SKILLS_DATA, INTERNSHIP_DATA } from '../data/portfolioData';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-zinc-950 border border-white/10 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative text-zinc-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-colors"
          aria-label="Close resume sheet"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pb-6 mb-6 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2">
            <FileText className="w-4 h-4" />
            <span>Verified Candidate Profile</span>
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">{PERSONAL_INFO.name}</h2>
          <p className="text-sm text-blue-400 font-medium mt-0.5">{PERSONAL_INFO.role}</p>

          <div className="flex flex-wrap gap-4 mt-4 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-blue-400" /> {PERSONAL_INFO.email}</span>
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-400" /> {PERSONAL_INFO.phone}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-zinc-500" /> {PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* Resume Content Overview */}
        <div className="space-y-6 text-xs sm:text-sm">
          {/* Summary */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Objective & Summary</h3>
            <p className="p-4 rounded-2xl bg-zinc-900/80 border border-white/5 text-zinc-300 leading-relaxed">
              "{PERSONAL_INFO.heroDescription}"
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              <span>Education</span>
            </h3>
            <div className="space-y-3">
              {EDUCATION_DATA.map(edu => (
                <div key={edu.id} className="p-4 rounded-2xl bg-zinc-900/60 border border-white/5">
                  <div className="flex items-center justify-between font-bold text-white mb-1">
                    <span>{edu.degree}</span>
                    <span className="text-blue-400">{edu.year}</span>
                  </div>
                  <div className="text-xs text-zinc-400 mb-2">{edu.institution}, {edu.location} {edu.cgpa && `| CGPA: ${edu.cgpa}`}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Internship */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
              <Cloud className="w-4 h-4 text-cyan-400" />
              <span>Work Experience & Internship</span>
            </h3>
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/5">
              <div className="flex items-center justify-between font-bold text-white mb-1">
                <span>{INTERNSHIP_DATA.role}</span>
                <span className="text-cyan-400">{INTERNSHIP_DATA.year}</span>
              </div>
              <div className="text-xs text-zinc-400 mb-3">{INTERNSHIP_DATA.company}, {INTERNSHIP_DATA.location} ({INTERNSHIP_DATA.duration})</div>
              <p className="text-zinc-300 leading-relaxed text-xs">{INTERNSHIP_DATA.summary}</p>
            </div>
          </div>

          {/* Skills Matrix */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">Skills Matrix</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SKILLS_DATA.flatMap(cat => cat.skills).map((skill, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-zinc-900/80 border border-white/5 text-center">
                  <span className="font-semibold text-white text-xs block">{skill.name}</span>
                  <span className="text-[10px] text-zinc-500">{skill.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-zinc-500">Source: Official Candidate PDF Resume</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-colors"
          >
            Close Sheet
          </button>
        </div>
      </div>
    </div>
  );
};
