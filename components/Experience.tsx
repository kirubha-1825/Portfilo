import React, { useState } from 'react';
import { 
  Cloud, Server, Cpu, Database, Network, ShieldCheck, 
  Layers, ChevronRight, Sparkles, Building2, Calendar, MapPin, CheckCircle2
} from 'lucide-react';
import { INTERNSHIP_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const keyFocusNodes = [
    { name: "Cloud Fundamentals", icon: Cloud, desc: "Architectural service models, cloud virtualization, and deployment strategies." },
    { name: "DevOps Concepts", icon: Server, desc: "CI/CD principles, infrastructure management, and service operations." },
    { name: "Virtual Machines", icon: Cpu, desc: "VM creation, compute node provisioning, and virtual resource isolation." },
    { name: "Cloud Storage", icon: Database, desc: "Object and block storage systems, persistence, and data management." },
    { name: "Networking", icon: Network, desc: "Virtual networks, subnets, IP allocation, routing, and security rules." },
    { name: "Software Logic", icon: Layers, desc: "Data types, control structures, arrays, and infrastructure deployment." },
  ];

  return (
    <section id="experience" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Professional Experience
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Internship Highlight
          </h2>
          <p className="max-w-xl mx-auto text-base text-zinc-400">
            Practical hands-on exposure to enterprise cloud infrastructure, virtual machine management, and DevOps methodology.
          </p>
        </div>

        {/* Main Experience Feature Hero Card */}
        <div className="apple-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] pointer-events-none rounded-full" />

          {/* Card Top Metadata */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-8 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  {INTERNSHIP_DATA.duration}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-800 text-zinc-300 border border-white/5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  {INTERNSHIP_DATA.year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {INTERNSHIP_DATA.role}
              </h3>

              <div className="flex items-center gap-2 mt-2 text-sm text-zinc-300 font-medium">
                <Building2 className="w-4 h-4 text-blue-400" />
                <span>{INTERNSHIP_DATA.company}</span>
                <span className="text-zinc-600">•</span>
                <MapPin className="w-4 h-4 text-zinc-500" />
                <span className="text-zinc-400">{INTERNSHIP_DATA.location}</span>
              </div>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center gap-4 bg-zinc-900/90 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Cloud className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-zinc-400 uppercase font-semibold">Specialization</div>
                <div className="text-sm font-bold text-white">Cloud & Infrastructure</div>
                <div className="text-[11px] text-emerald-400 font-medium">Optimus Technocrates</div>
              </div>
            </div>
          </div>

          {/* Internship Summary Paragraph */}
          <p className="text-zinc-300 text-base leading-relaxed mb-10 max-w-4xl">
            {INTERNSHIP_DATA.summary}
          </p>

          {/* Module Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {INTERNSHIP_DATA.topics.map((topicGroup, idx) => (
              <div key={idx} className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>{topicGroup.category}</span>
                </h4>
                <ul className="space-y-3">
                  {topicGroup.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Technology Nodes Grid */}
          <div>
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">
              Core Technical Competencies Learned
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {keyFocusNodes.map((node, nIdx) => {
                const IconC = node.icon;
                return (
                  <div
                    key={nIdx}
                    className="p-4 rounded-2xl bg-zinc-900/80 border border-white/5 hover:border-blue-500/30 hover:bg-zinc-900 transition-all text-center group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                      <IconC className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-white mb-1">{node.name}</div>
                    <div className="text-[10px] text-zinc-400 line-clamp-2 leading-tight">{node.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
