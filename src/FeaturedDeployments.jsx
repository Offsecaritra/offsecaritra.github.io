import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ExternalLink, Terminal } from 'lucide-react';

const PROJECTS = [
  {
    id: '01',
    badge: 'FINTECH AI WEB APP',
    title: 'Prospera AI',
    tagline: 'Multilingual Personal Finance Assistant',
    year: '2026',
    description:
      'An AI-powered personal finance web app built during the IDBI Innovate Hackathon ’26. It simplifies financial planning and explains portfolio insights in local Indian languages.',
    architecture:
      'Built with Next.js and Node.js integrated with Google Gen AI SDK to generate structured financial summaries in regional Indian languages.',
    stack: ['Next.js', 'Google Gen AI SDK', 'Tailwind CSS', 'Node.js'],
    telemetry: {
      label: 'STATUS',
      value: 'MULTILINGUAL AI // ACTIVE',
      status: 'LIVE WEB APP',
    },
    liveUrl: 'https://prospera-ai1.netlify.app/',
    repoUrl: 'https://github.com/ArixenX',
  },
  {
    id: '02',
    badge: 'CIVIC AI WEB APP',
    title: 'JanSahayak AI',
    tagline: 'Multilingual Public Scheme & Citizen Assistant',
    year: '2026',
    description:
      'An AI-driven civic assistance web app designed to help citizens discover government schemes, check eligibility, and get step-by-step guidance in simple local languages.',
    architecture:
      'Powered by a clean frontend interface connected to Google Gen AI SDK and REST APIs for instant, easy-to-understand scheme recommendations in Indian languages.',
    stack: ['Google Gen AI SDK', 'Vanilla JS'],
    telemetry: {
      label: 'STATUS',
      value: 'CITIZEN SUPPORT // ACTIVE',
      status: 'LIVE WEB APP',
    },
    liveUrl: '#', // Yahan JanSahayak AI ka live URL paste kar lena
    repoUrl: 'https://github.com/ArixenX/JanSahayak-AI.git',
  },
];

export default function FeaturedDeployments() {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative w-full pt-16 pb-6 md:pt-20 md:pb-8 px-6 md:px-12 max-w-7xl mx-auto text-white select-none"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase block mb-3">
            PROOF OF WORK
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Featured Deployments
          </h2>
        </div>

        <a
          href="#all-projects"
          onClick={(e) => {
            e.preventDefault();
            setSelectedProject(PROJECTS[0]);
          }}
          className="group inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-cyan-400 hover:text-white transition-colors"
        >
          <span>View All Projects</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Asymmetric Editorial Rows */}
      <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
        {PROJECTS.map((project, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onClick={() => setSelectedProject(project)}
              className="group relative py-10 md:py-12 cursor-pointer transition-colors duration-500"
            >
              {/* Left Cyan Hairline Accent */}
              <motion.div
                initial={false}
                animate={{
                  scaleY: isHovered ? 1 : 0,
                  opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-8 bottom-8 w-[2px] bg-cyan-400 origin-top"
              />

              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-500 ${
                  isHovered ? 'pl-5 md:pl-8' : 'pl-0'
                }`}
              >
                {/* Left Column: Index, Badge, Title & Tagline */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div className="flex items-center gap-4 mb-4">
                    <span
                      className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                        isHovered ? 'text-cyan-400' : 'text-zinc-600'
                      }`}
                    >
                      {project.id}
                    </span>

                    <span className="font-mono text-[11px] tracking-wider uppercase px-2.5 py-0.5 border border-cyan-400/25 text-cyan-300/90 bg-cyan-400/[0.04]">
                      {project.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight transition-colors duration-300 ${
                      isHovered
                        ? 'text-white'
                        : 'text-zinc-400 group-hover:text-zinc-200'
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p className="font-mono text-xs text-zinc-500 mt-2 tracking-wide">
                    {project.tagline}
                  </p>
                </div>

                {/* Middle Column: Description & Inline Slash Tech Stack */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                  <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-300">
                    {project.stack.map((tech, i) => (
                      <React.Fragment key={tech}>
                        <span
                          className={`transition-colors duration-300 ${
                            isHovered ? 'text-zinc-200' : 'text-zinc-500'
                          }`}
                        >
                          {tech}
                        </span>
                        {i < project.stack.length - 1 && (
                          <span className="text-cyan-400/50">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Right Column: Live Telemetry & Inspect Trigger */}
                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between h-full gap-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-zinc-400 group-hover:text-cyan-400 transition-colors">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <div
                    className={`text-left lg:text-right transition-opacity duration-300 ${
                      isHovered ? 'opacity-100' : 'opacity-40'
                    }`}
                  >
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-600 uppercase">
                      {project.telemetry.label}
                    </span>
                    <span className="block font-mono text-[11px] text-cyan-400/90 mt-0.5">
                      {project.telemetry.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sleek Monolithic Case Study Drawer via Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={() => setSelectedProject(null)}
                style={{ zIndex: 99999 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-end"
              >
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onMouseDown={(e) => e.stopPropagation()}
                  className="relative w-full max-w-xl h-full bg-[#080A0F] border-l border-white/[0.1] p-8 md:p-12 flex flex-col justify-between overflow-y-auto text-white"
                >
                  <div>
                    {/* Drawer Top Bar */}
                    <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3 font-mono text-xs text-cyan-400">
                        <Terminal className="w-4 h-4" />
                        <span>DEPLOYMENT DOSSIER // {selectedProject.id}</span>
                      </div>

                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.stopPropagation();
                          setSelectedProject(null);
                        }}
                        className="p-2.5 text-zinc-400 hover:text-white border border-white/[0.15] hover:border-cyan-400 hover:bg-white/[0.08] cursor-pointer transition-colors"
                        aria-label="Close drawer"
                      >
                        <X className="w-5 h-5 pointer-events-none" />
                      </button>
                    </div>

                    {/* Project Title & Meta */}
                    <div className="mt-8">
                      <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                        {selectedProject.badge} — {selectedProject.year}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-bold text-white mt-2">
                        {selectedProject.title}
                      </h3>
                      <p className="font-mono text-sm text-zinc-400 mt-1">
                        {selectedProject.tagline}
                      </p>
                    </div>

                    {/* Overview */}
                    <div className="mt-8 space-y-6">
                      <div>
                        <h4 className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-2">
                          EXECUTIVE BRIEF
                        </h4>
                        <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                          {selectedProject.description}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-2">
                          SYSTEM ARCHITECTURE
                        </h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                          {selectedProject.architecture}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.08]">
                        <h4 className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-3">
                          VERIFIED TELEMETRY
                        </h4>
                        <div className="flex items-center gap-2.5 font-mono text-xs text-cyan-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          <span>{selectedProject.telemetry.value}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/[0.08]">
                        <h4 className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-3">
                          CORE STACK
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.stack.map((item) => (
                            <span
                              key={item}
                              className="font-mono text-xs px-3 py-1 border border-white/[0.1] text-zinc-300 bg-white/[0.02]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-8 mt-8 border-t border-white/[0.08] flex flex-col sm:flex-row gap-4">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-cyan-400 text-black font-mono text-xs font-semibold uppercase tracking-widest hover:bg-cyan-300 transition-colors"
                    >
                      <span>Launch Deployment</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 border border-white/15 text-white font-mono text-xs uppercase tracking-widest hover:border-white/40 transition-colors"
                    >
                      <span>Source / Docs</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}