import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink, Check, Cpu, Activity } from 'lucide-react';

const ARCHIVE_PROJECTS = [
  {
    id: '01',
    badge: 'Fintech AI Web App',
    year: '2026',
    title: 'Prospera AI',
    tagline: 'Multilingual Personal Finance & Portfolio Assistant',
    description:
      'An AI-powered personal finance web application developed during the IDBI Innovate Hackathon ’26. It translates complex financial planning, budgeting, and portfolio insights into clear, actionable guidance across regional Indian languages.',
    architecture:
      'Architected with a Next.js frontend and Node.js backend integrated with Google Gen AI SDK, delivering structured financial summaries and interactive chart visualizations.',
    deliverables: [
      'Regional Indian Language Financial Guidance',
      'Interactive Portfolio & Expense Analytics',
      'Responsive, Accessible Web Interface',
    ],
    stack: ['Next.js', 'Google Gen AI SDK', 'Tailwind CSS', 'Chart.js', 'Node.js'],
    telemetry: 'LIVE WEB APP // DEPLOYED',
    liveUrl: 'https://prospera-ai1.netlify.app',
    repoUrl: 'https://github.com/Offsecaritra',
  },
  {
    id: '02',
    badge: 'Civic AI Web App',
    year: '2026',
    title: 'JanSahayak AI',
    tagline: 'Multilingual Public Scheme & Citizen Support Portal',
    description:
      'A civic-tech AI web application built to bridge the information gap between citizens and public welfare programs—helping users discover eligible government schemes and understand application steps in their native language.',
    architecture:
      'Engineered with a Next.js interface connected to Google Gen AI SDK and structured REST APIs to simplify complex policy documents into step-by-step multilingual responses.',
    deliverables: [
      'Automated Scheme Discovery & Eligibility Matching',
      'Simplified Multilingual Policy Explanations',
      'Mobile-First Citizen-Friendly Interface',
    ],
    stack: ['Next.js', 'Google Gen AI SDK', 'Tailwind CSS', 'REST API'],
    telemetry: 'LIVE WEB APP // DEPLOYED',
    liveUrl: '#', // Yahan JanSahayak AI ka live link paste kar lena
    repoUrl: 'https://github.com/Offsecaritra',
  },
  {
    id: '03',
    badge: 'Cinematography',
    year: '2026',
    title: 'Filmyguy Films',
    tagline: 'Luxury Wedding Cinematography & Brand Storytelling Platform',
    description:
      'A luxury cinematography and visual storytelling platform built to showcase timeless wedding films and high-end brand commercials—helping couples and businesses explore curated portfolios, review packages, and book custom shoots effortlessly.',
    architecture:
      'Developed using semantic HTML5, CSS3, and vanilla JavaScript with a focus on responsive layouts, smooth scroll animations, and optimized media delivery for high-resolution film presentation across devices.',
    deliverables: [
      'Curated Wedding Films & Commercial Portfolio Showcase',
      'Custom Shoot Package Explorer & Direct Booking Flow',
      'Responsive, High-Contrast Media Gallery Experience',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    telemetry: 'LIVE WEB APP // DEPLOYED',
    liveUrl: 'https://filmyguyfilms.in/',
    repoUrl: 'https://github.com/Offsecaritra',
  },
  {
    id: '04',
    badge: 'AI & Civic Tech',
    year: '2026',
    title: 'VayuMitra',
    tagline: 'Real-Time Hyper-Local Air Quality & AI Action-Plan Advisor',
    description:
      'An AI-powered clean-air advisor that translates raw AQI and wind telemetry into personalized daily action plans—helping users decide when to keep windows closed, plan safer commutes, and minimize indoor dust exposure based on their real-time local environment.',
    architecture:
      'Built with Next.js, TypeScript, and Tailwind CSS, integrating live environmental telemetry APIs with Google Gemini AI to generate context-aware health advisories and hyper-local air quality insights across West Bengal and Indian cities.',
    deliverables: [
      'Real-Time Hyper-Local AQI, Wind & Pollutant Telemetry',
      'AI-Powered Personalized Daily Clean-Air & Commute Plan',
      'Smart Window Ventilation & Indoor Dust Protection Alerts',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI'],
    telemetry: 'LIVE WEB APP // DEPLOYED',
    liveUrl: 'https://vayumitra1.netlify.app/',
    repoUrl: 'https://github.com/Offsecaritra/VayuMitra.git',
  },
  {
    id: '05',
    badge: 'Published Book',
    year: '2024',
    title: 'Increasing Cyber Crimes in India',
    tagline: 'Cybersecurity Awareness & Digital Safety',
    description:
      'A published non-fiction book analyzing the rapid growth of digital fraud, social engineering, and cyber threats in India—equipping everyday internet users with practical, preventative security practices.',
    architecture:
      'Structured into clear, research-backed chapters covering real-world Indian cybercrime patterns, digital hygiene frameworks, and actionable personal defense strategies.',
    deliverables: [
      'Comprehensive Analysis of Indian Cyber Threat Trends',
      'Phishing, Financial Fraud & Identity Protection Guides',
      'Practical Digital Safety Checklists for Everyday Users',
    ],
    stack: ['Cybersecurity', 'Digital Safety', 'Threat Awareness', 'Research'],
    telemetry: 'PUBLISHED BOOK // AUTHORED',
    notionPressUrl: 'https://notionpress.com/in/read/increasing-cyber-crimes-in-india',
    googlePlayUrl: 'https://play.google.com/store/books/details/Aritra_Mondal_Increasing_Cyber_Crimes_in_India?id=MkTzEAAAQBAJ',
  },
];

function StackingSlab({ project, index, total, progress }) {
  const [linkNotice, setLinkNotice] = useState('');
  const isLast = index === total - 1;
  const targetScale = isLast ? 1 : 1 - (total - index) * 0.03;
  const rangeStart = index * (1 / total);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const overlayOpacity = useTransform(progress, [rangeStart, 1], [0, isLast ? 0 : 0.45]);

  const handleActionClick = (e, url, label) => {
    if (!url || url === '#') {
      e.preventDefault();
      setLinkNotice(`${label} URL abhi add nahi hua hai — apna link paste karein`);
      setTimeout(() => setLinkNotice(''), 3000);
    }
  };

  return (
    <div
      style={{
        zIndex: index + 10,
      }}
      className="h-[100vh] flex items-start justify-center sticky top-0 pt-[96px]"
    >
      <motion.div
        style={{
          scale,
          top: `${index * 24}px`,
          transformOrigin: 'top center',
        }}
        className="relative group w-full min-h-[70vh] flex flex-col justify-between bg-[#090C12] border border-white/[0.12] hover:border-cyan-400/50 transition-colors duration-500 shadow-[0_-30px_70px_rgba(0,0,0,0.95)] overflow-hidden"
      >
        {/* Progressive Darkening Veil (Only for plates covered by newer slabs) */}
        {!isLast && (
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-black z-20"
          />
        )}

        {/* Top Cyan Hairline Glow */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Corner Crosshairs */}
        <span className="absolute top-3 left-3 font-mono text-[10px] text-zinc-700 group-hover:text-cyan-400/80">
          +
        </span>
        <span className="absolute top-3 right-3 font-mono text-[10px] text-zinc-700 group-hover:text-cyan-400/80">
          +
        </span>
        <span className="absolute bottom-3 left-3 font-mono text-[10px] text-zinc-700 group-hover:text-cyan-400/80">
          +
        </span>
        <span className="absolute bottom-3 right-3 font-mono text-[10px] text-zinc-700 group-hover:text-cyan-400/80">
          +
        </span>

        {/* Top Monolith Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-12 py-4 border-b border-white/[0.08] bg-[#0D1119]">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs md:text-sm tracking-widest text-cyan-400 font-semibold">
              {project.id} // {project.title.toUpperCase()}
            </span>
            <span className="font-mono text-[11px] tracking-wider uppercase px-3 py-1 border border-cyan-400/25 text-cyan-300 bg-cyan-400/[0.05]">
              {project.badge}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2 text-cyan-400/90">
              <Activity className="w-3.5 h-3.5" />
              <span>{project.telemetry}</span>
            </span>
            <span className="text-zinc-600">//</span>
            <span>{project.year}</span>
          </div>
        </div>

        {/* Main Expanded Slab Body */}
        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch my-auto">
          {/* Left 7 Cols */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                {project.title}
              </h3>
              <p className="font-mono text-xs md:text-sm text-cyan-400 mt-1.5 tracking-wide">
                {project.tagline}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <span className="block font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-1.5">
                  EXECUTIVE OVERVIEW
                </span>
                <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="p-4 bg-white/[0.02] border-l-2 border-cyan-400/60">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-cyan-400 uppercase mb-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{project.notionPressUrl ? 'BOOK STRUCTURE' : 'SYSTEM ARCHITECTURE'}</span>
                </div>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="pt-4 border-t border-white/[0.08]">
              <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-2.5">
                {project?.notionPressUrl ? 'CORE TOPICS & RESEARCH' : 'VERIFIED TECH STACK'}
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs md:text-sm text-zinc-200">
                {(project?.stack || []).map((tech, i, arr) => (
                  <React.Fragment key={tech}>
                    <span>{tech}</span>
                    {i < arr.length - 1 && (
                      <span className="text-cyan-400/50">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Cols */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-black/50 border border-white/[0.08] p-6 md:p-7 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
                  KEY DELIVERABLES & BENCHMARKS
                </span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>

              <ul className="space-y-3.5">
                {(project?.deliverables || []).map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 font-mono text-xs md:text-sm text-zinc-200"
                  >
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons: Notion Press + Google Play for Book OR Launch Live + GitHub Repo for Web Apps */}
            <div className="pt-5 border-t border-white/[0.08] space-y-2.5">
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                {project.notionPressUrl ? (
                  <>
                    {/* Notion Press Store Link with Custom SVG Logo */}
                    <a
                      href={project.notionPressUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-cyan-400 text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-cyan-300 transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
                        <path
                          d="M8 16V8L16 16V8"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Notion Press</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    {/* Google Play Books Link with Multicolor Triangle SVG */}
                    <a
                      href={project.googlePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 border border-white/15 bg-[#0D1119] text-white font-mono text-xs uppercase tracking-wider hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4.5 3.6C4.2 3.9 4 4.4 4 5V19C4 19.6 4.2 20.1 4.5 20.4L13.2 12L4.5 3.6Z"
                          fill="#38BDF8"
                        />
                        <path
                          d="M16.4 8.9L13.2 12L16.4 15.1L20 13.1C20.8 12.6 20.8 11.4 20 10.9L16.4 8.9Z"
                          fill="#FACC15"
                        />
                        <path
                          d="M4.5 20.4C4.9 20.8 5.6 20.9 6.3 20.5L16.4 15.1L13.2 12L4.5 20.4Z"
                          fill="#F43F5E"
                        />
                        <path
                          d="M4.5 3.6L13.2 12L16.4 8.9L6.3 3.5C5.6 3.1 4.9 3.2 4.5 3.6Z"
                          fill="#34D399"
                        />
                      </svg>
                      <span>Google Play</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleActionClick(e, project.liveUrl, project.title)}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-cyan-400 text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-cyan-300 transition-colors"
                    >
                      <span>Launch Live</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleActionClick(e, project.repoUrl, 'GitHub Repo')}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 border border-white/15 text-white font-mono text-xs uppercase tracking-widest hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </>
                )}
              </div>

              {linkNotice && (
                <p className="font-mono text-[11px] text-cyan-400 text-center">
                  {linkNotice}
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function SelectedWork() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="selected-work"
      className="relative w-full pt-10 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-white select-none"
    >
      {/* Section Header */}
      <div className="pb-10 border-b border-white/[0.08] mb-6">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase block mb-3">
          ARCHIVE & PROOF
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
          Selected Engineering Work
        </h2>
        <p className="text-sm md:text-base text-zinc-400 max-w-2xl mt-3 leading-relaxed">
          Real, verifiable AI web applications and published cybersecurity work built with clarity, reliability, and practical impact.
        </p>
      </div>

      {/* Full-Viewport Stacking Runway */}
      <div ref={containerRef} className="relative">
        {ARCHIVE_PROJECTS.map((project, index) => (
          <StackingSlab
            key={project.id}
            project={project}
            index={index}
            total={ARCHIVE_PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}