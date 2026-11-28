import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Code2, Palette, Crosshair, ChevronDown, Terminal } from 'lucide-react';

const EXPERTISE_DOMAINS = [
  {
    id: '01',
    code: 'OFFSEC // OSINT',
    displayTitle: 'CYBERSECURITY & OSINT',
    fullTitle: 'Offensive Security, OSINT & Cyber Awareness',
    subtitle: 'Reconnaissance, Web Application Hardening & Threat Research',
    icon: Shield,
    metric: 'OFFSEC & CYBER AWARENESS',
    summary:
      'Approaching security with an offensive mindset to uncover vulnerabilities, analyze public digital footprints, and educate users against modern online threats—backed by my published book, Increasing Cyber Crimes in India.',
    capabilities: [
      { name: 'OSINT & Digital Footprint Reconnaissance', tag: 'ACTIVE INTEL' },
      { name: 'Web Application Vulnerability Assessment', tag: 'VULN AUDIT' },
      { name: 'Domain, DNS & Metadata Investigation', tag: 'RECON' },
      { name: 'Phishing & Social Engineering Analysis', tag: 'THREAT STUDY' },
      { name: 'Personal Digital Hygiene & Safety Practices', tag: 'AWARENESS' },
    ],
    arsenal: ['OSINT Frameworks', 'Nmap', 'Wireshark', 'Kali Linux', 'Recon Tools'],
  },
  {
    id: '02',
    code: 'SYS // APPLIED AI & WEB',
    displayTitle: 'WEB ARCHITECTURE',
    fullTitle: 'Full-Stack & Applied AI Engineering',
    subtitle: 'Multilingual AI Web Apps, Next.js & Modern REST APIs',
    icon: Code2,
    metric: 'PRODUCTION WEB APPS',
    summary:
      'Architecting end-to-end web applications like Prospera AI and JanSahayak AI—integrating Google Gen AI SDK with clean, responsive frontends to solve real-world personal finance and civic challenges.',
    capabilities: [
      { name: 'Next.js & React Web Applications', tag: 'FRONTEND' },
      { name: 'Google Gen AI SDK Integration', tag: 'APPLIED AI' },
      { name: 'Node.js & REST API Architecture', tag: 'BACKEND' },
      { name: 'Multilingual Indian Language Workflows', tag: 'ACCESSIBILITY' },
      { name: 'End-to-End Cloud Deployment & Hosting', tag: 'NETLIFY/VERCEL' },
    ],
    arsenal: ['Next.js', 'React', 'Node.js', 'Google Gen AI SDK', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: '03',
    code: 'CRAFT // UI SYSTEMS',
    displayTitle: 'VISUAL SYSTEMS',
    fullTitle: 'Frontend & UI Design',
    subtitle: 'Minimalist Brand Geometry, Responsive Layouts & Kinetic Motion',
    icon: Palette,
    metric: 'ARCHITECTURAL CLARITY',
    summary:
      'Eliminating decorative noise in favor of razor-sharp typographic hierarchy, tactile micro-interactions, and hardware-accelerated 3D spatial environments.',
    capabilities: [
      { name: 'Minimal Brand & Monogram Systems', tag: 'IDENTITY' },
      { name: 'Tailwind CSS Design Systems', tag: 'STYLING' },
      { name: 'Framer Motion Micro-Interactions', tag: 'MOTION' },
      { name: 'Responsive Grid Layouts', tag: 'UX' },
      { name: 'Interactive Data Charts & Dashboards', tag: 'CHART.JS' },
    ],
    arsenal: ['Tailwind CSS', 'Framer Motion', 'Chart.js', 'Figma', 'SVG Geometry', 'Vite'],
  },
];

export default function Expertise() {
  const [openId, setOpenId] = useState('01');

  const toggleDomain = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="expertise"
      className="relative w-full max-w-6xl mx-auto px-6 pt-8 pb-24 text-white select-none"
    >
      {/* Top Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/[0.1]">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-[#82D9E8] uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>CAPABILITIES & APPROACH</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.05]">
            Technical Thinking.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-600">
              Creative Execution.
            </span>
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-end space-y-4">
          <p className="text-sm md:text-base text-[#929AA5] leading-relaxed">
            I build practical AI web applications and secure digital interfaces. Rather than treating security or usability as an afterthought, I focus on clean architecture, defensive awareness, and intuitive user experiences.
          </p>
          <div className="flex items-center gap-4 pt-2 font-mono text-[11px] text-zinc-500 uppercase tracking-widest">
            <span>03 DOMAINS</span>
            <span className="text-[#82D9E8]">•</span>
            <span>CLICK ANY INDEX TO UNROLL SPEC</span>
          </div>
        </div>
      </div>

      {/* Editorial Typography Index Rows */}
      <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
        {EXPERTISE_DOMAINS.map((domain) => {
          const isOpen = openId === domain.id;
          const Icon = domain.icon;

          return (
            <div key={domain.id} className="group relative">
              {/* Interactive Oversized Typography Row */}
              <button
                type="button"
                onClick={() => toggleDomain(domain.id)}
                className="w-full py-7 md:py-9 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer focus:outline-none"
              >
                <div className="flex items-baseline gap-5 md:gap-10 min-w-0">
                  {/* Monospace Index */}
                  <span
                    className={`font-mono text-xs md:text-sm tracking-widest transition-colors duration-300 ${
                      isOpen ? 'text-[#82D9E8] font-bold' : 'text-zinc-600 group-hover:text-[#82D9E8]'
                    }`}
                  >
                    /{domain.id}
                  </span>

                  {/* Oversized Display Title */}
                  <div className="min-w-0">
                    <h3
                      className={`text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase transition-all duration-300 truncate ${
                        isOpen
                          ? 'text-white translate-x-2'
                          : 'text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-1.5'
                      }`}
                    >
                      {domain.displayTitle}
                    </h3>
                    <p
                      className={`font-mono text-[11px] md:text-xs mt-1.5 tracking-wider transition-colors ${
                        isOpen ? 'text-[#82D9E8]' : 'text-zinc-600 group-hover:text-zinc-400'
                      }`}
                    >
                      {domain.fullTitle} — {domain.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Telemetry Tag & Expand Indicator */}
                <div className="flex items-center gap-4 shrink-0">
                  <span
                    className={`hidden md:inline-block font-mono text-[11px] tracking-widest px-3 py-1 border transition-colors ${
                      isOpen
                        ? 'border-[#82D9E8]/40 text-[#82D9E8] bg-[#82D9E8]/[0.06]'
                        : 'border-white/[0.08] text-zinc-500 group-hover:border-white/20 group-hover:text-zinc-300'
                    }`}
                  >
                    {domain.metric}
                  </span>

                  <div
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'border-[#82D9E8] bg-[#82D9E8] text-[#080A0D] rotate-180'
                        : 'border-white/[0.12] text-zinc-400 group-hover:border-[#82D9E8]/60 group-hover:text-white'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </button>

              {/* Inline Unrolling Specification Drawer */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-10 pt-2 pl-0 md:pl-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                      {/* Left 5 Cols: Operational Philosophy & Arsenal */}
                      <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-[#0B0E14] border border-white/[0.08] p-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2.5 text-[#82D9E8] font-mono text-xs tracking-widest uppercase">
                            <Icon className="w-4 h-4" />
                            <span>{domain.code}</span>
                          </div>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            {domain.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                          <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                            CORE ARSENAL & TOOLING
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {domain.arsenal.map((tool) => (
                              <span
                                key={tool}
                                className="font-mono text-[11px] px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] text-zinc-300"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right 7 Cols: Indexed Capability Spec Sheet */}
                      <div className="lg:col-span-7 bg-[#090C12] border border-white/[0.08] p-6">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                          <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                            VERIFIED CAPABILITY MATRIX
                          </span>
                          <span className="font-mono text-[11px] text-[#82D9E8]">
                            {domain.capabilities.length} MODULES
                          </span>
                        </div>

                        <div className="divide-y divide-white/[0.06]">
                          {domain.capabilities.map((cap, idx) => (
                            <div
                              key={idx}
                              className="py-3 flex items-center justify-between gap-4 group/item"
                            >
                              <div className="flex items-center gap-3.5">
                                <span className="font-mono text-[11px] text-[#82D9E8]/70">
                                  0{idx + 1}
                                </span>
                                <span className="text-xs md:text-sm font-medium text-zinc-200 group-hover/item:text-white transition-colors">
                                  {cap.name}
                                </span>
                              </div>
                              <span className="font-mono text-[10px] tracking-widest text-zinc-500 group-hover/item:text-[#82D9E8] transition-colors">
                                // {cap.tag}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}