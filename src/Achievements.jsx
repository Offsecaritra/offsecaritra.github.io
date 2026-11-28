import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Fingerprint,
  Sparkles,
  ArrowUpRight,
  Cpu,
} from 'lucide-react';

const LEDGER_MILESTONES = [
  {
    id: '01',
    year: '2026',
    code: 'IDBI-FIN // 2026',
    title: 'IDBI Innovate Hackathon — Builder',
    org: 'IDBI Bank & Technology Partners',
    impact: 'MULTILINGUAL WEALTH AI',
    desc: 'Developed Prospera AI, a multilingual financial intelligence portal combining local dialect LLMs with client-side portfolio visualization.',
    status: 'VERIFIED',
  },
  {
    id: '02',
    year: '2026',
    code: 'GDG-DEV // KOL',
    title: 'Google for Developers "Build with AI"',
    org: 'Techno India University & Hack2Skill Kolkata',
    impact: 'LIVE TECHNICAL SESSION',
    desc: 'Presented technical workflows integrating modern generative AI APIs and web components with developers and students.',
    status: 'OFFICIAL DEVELOPER',
  },
  {
    id: '03',
    year: '2026',
    code: 'H2S // Google for Developers',
    title: 'Eventora-Studio',
    org: 'Hack2Skill x Google for Developers',
    impact: 'OFFCIAL BUILDER',
    desc: 'Developed Eventora-Studio, an AI-assisted event planning and management web application for organizing schedules, logistics, and structured event workflows.',
    status: 'OFFICIAL BUILDER',
  },
  {
    id: '04',
    year: '2025',
    code: 'EH // IITD',
    title: 'IIT Delhi',
    org: 'IIT Delhi x World Technocon',
    impact: 'INVITED DELEGATE',
    desc: 'Invited participant engaging with hands-on ethical hacking sessions covering reconnaissance methodologies, vulnerability analysis, and web application security.',
    status: 'INVITED DELEGATE',
  },
];

function HolographicCredentialPass() {
  const cardRef = useRef(null);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 260,
    damping: 26,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);

    setGlarePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div style={{ perspective: 1400 }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full bg-gradient-to-br from-[#0D1219] via-[#090C12] to-[#0B151E] border border-[#82D9E8]/35 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_45px_rgba(130,217,232,0.08)] overflow-hidden transition-colors duration-300 hover:border-[#82D9E8]/70"
      >
        {/* Dynamic Holographic Specular Glare */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-20"
          style={{
            opacity: glarePos.active ? 1 : 0,
            background: `radial-gradient(520px circle at ${glarePos.x}% ${glarePos.y}%, rgba(130, 217, 232, 0.16), rgba(192, 132, 252, 0.06) 40%, transparent 75%)`,
          }}
        />

        {/* Subtle Architectural Grid Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #82D9E8 1px, transparent 1px),
              linear-gradient(to bottom, #82D9E8 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Corner Crosshairs */}
        <span className="absolute top-3 left-3 font-mono text-[10px] text-[#82D9E8]/60">+</span>
        <span className="absolute top-3 right-3 font-mono text-[10px] text-[#82D9E8]/60">+</span>
        <span className="absolute bottom-3 left-3 font-mono text-[10px] text-[#82D9E8]/60">+</span>
        <span className="absolute bottom-3 right-3 font-mono text-[10px] text-[#82D9E8]/60">+</span>

        {/* Top Cryptographic Header Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 md:px-10 py-4 border-b border-white/[0.08] bg-black/40">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#82D9E8]/10 border border-[#82D9E8]/40 text-[#82D9E8] font-mono text-[11px] font-semibold tracking-widest uppercase">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>OFFICIAL BUILDER SELECTION</span>
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] tracking-widest text-zinc-500">
              CLEARANCE // TIER-01
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
            <span className="text-[#82D9E8]/90">ASIA-PACIFIC REGION</span>
            <span className="text-zinc-600">//</span>
            <span>2026</span>
          </div>
        </div>

        {/* Main Pass Body */}
        <div className="relative z-10 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 8 Cols: Primary Recognition */}
          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-2">
              <div className="font-mono text-xs tracking-[0.22em] text-[#82D9E8] uppercase">
                HACK2SKILL APAC BUILDER COHORT
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.08]">
                Top 1,000 Developers Cohort
              </h3>
            </div>

            <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl">
              Selected among thousands of applicants across the Asia-Pacific region into the Top 1,000 builder community, recognizing technical proficiency in modern web architecture, developer collaboration, and rapid prototyping capabilities.
            </p>

            {/* Bottom Verification Strip */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#82D9E8]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Verified Builder Status — GitHub Developer Program Member</span>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Cryptographic Seal & Telemetry Block */}
          <div className="lg:col-span-4 bg-black/55 border border-white/[0.1] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                CRYPTOGRAPHIC SEAL
              </span>
              <Fingerprint className="w-4 h-4 text-[#82D9E8]" />
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">NAME</span>
                <span className="text-white font-semibold">ARITRA MONDAL</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">HANDLE</span>
                <span className="text-[#82D9E8]">offsec.aritra</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">RANKING</span>
                <span className="text-emerald-400">TOP 1,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">SIGNATURE</span>
                <span className="text-zinc-300">SHA256::H2S-26</span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>STATUS: AUTHENTICATED</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Achievements() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="achievements"
      className="relative w-full max-w-6xl mx-auto px-6 pt-8 pb-24 text-white select-none"
    >
      {/* Top Architectural Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08] mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-[#82D9E8] uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>MILESTONES & RECOGNITION</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Verified Achievements
          </h2>
        </div>

        <p className="text-sm text-[#929AA5] max-w-md leading-relaxed">
          Official Hackathons & Technical Certifications.
        </p>
      </div>

      {/* 1. Primary Holographic Builder Pass */}
      <div className="mb-14">
        <HolographicCredentialPass />
      </div>

      {/* 2. 1px Hairline Verification Ledger */}
      <div className="space-y-4">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase px-2">
          <span>CHRONOLOGICAL VERIFICATION LEDGER</span>
          <span>03 RECORDS // 2026</span>
        </div>

        <div className="border-t border-b border-white/[0.08] divide-y divide-white/[0.08]">
          {LEDGER_MILESTONES.map((item) => {
            const isHovered = hoveredId === item.id;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative py-7 px-4 md:px-6 transition-colors duration-300 hover:bg-white/[0.02]"
              >
                {/* Left Cyan Active Accent Bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[2px] bg-[#82D9E8] transition-opacity duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                  {/* Left 3 Cols: Index, Year & Code */}
                  <div className="lg:col-span-3 flex lg:flex-col justify-between gap-2 font-mono">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#82D9E8] font-bold">/{item.id}</span>
                      <span className="text-sm text-white font-bold">{item.year}</span>
                    </div>
                    <span className="text-[11px] tracking-widest text-zinc-500 group-hover:text-[#82D9E8]/80 transition-colors">
                      [{item.code}]
                    </span>
                  </div>

                  {/* Middle 6 Cols: Title, Organization & Description */}
                  <div className="lg:col-span-6 space-y-1.5">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-[#82D9E8] transition-colors">
                      {item.title}
                    </h3>
                    <div className="font-mono text-xs text-zinc-400">
                      {item.org}
                    </div>
                    <p className="text-sm text-[#929AA5] pt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Right 3 Cols: Status Stamp & Impact Tag */}
                  <div className="lg:col-span-3 flex lg:flex-col items-start lg:items-end justify-between gap-2 pt-2 lg:pt-0">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest px-2.5 py-1 border border-[#82D9E8]/30 bg-[#82D9E8]/[0.05] text-[#82D9E8]">
                      <Sparkles className="w-3 h-3" />
                      <span>{item.status}</span>
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 flex items-center gap-1">
                      <span>{item.impact}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#82D9E8] transition-opacity" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}