import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const COMPETENCIES = [
    {
        id: '01',
        title: 'Full-Stack & GenAI Systems',
        subtitle: 'REACT • NEXT.JS • AI',
        description:
            'Architecting responsive React and Next.js applications backed by structured APIs, clean state logic, and practical LLM integrations.',
        capabilities: [
            'React & Next.js Web Apps',
            'REST API & Backend Integration',
            'AI & LLM Feature Integration',
            'Performance & Speed Optimization',
        ],
        metric: 'FOCUS // Clean Code & Fast Performance',
    },
    {
        id: '02',
        title: 'OSINT & Security Recon',
        subtitle: 'DIGITAL FOOTPRINTING',
        description:
            'Conducting open-source intelligence gathering, public footprint mapping, and enforcing strict authentication and input validation across web applications.',
        capabilities: [
            'OSINT & Public Research',
            'Digital Footprint Analysis',
            'IAM & Data Protection Architecture',
            'Application & API Security',
        ],
        metric: 'FOCUS // Public Recon & App Hardening',
    },
    {
        id: '03',
        title: 'UI Systems & Interactive 3D',
        subtitle: 'INTERFACE & 3D WEB',
        description:
            'Crafting modern interface systems defined by sharp typographic hierarchy, fluid motion choreography, and interactive 3D web elements.',
        capabilities: [
            'Modern UI Design Systems',
            'Interactive 3D Web Elements',
            'Smooth Animations & Transitions',
            'Brand Identity & Clean Layouts',
        ],
        metric: 'FOCUS // Visual Clarity & User Experience',
    },
];

export default function CoreCompetencies() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section
            id="competencies"
            className="relative w-full py-0 px-6 md:px-12 max-w-7xl mx-auto text-white select-none"
        >
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
                <div>
                    <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase block mb-3">
                        DISCIPLINE
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                        Core Competencies
                    </h2>
                </div>

                <p className="text-sm md:text-base text-zinc-400 max-w-md leading-relaxed">
                    
                </p>
            </div>

            {/* Monolithic Hairline Drawer List */}
            <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                {COMPETENCIES.map((item, index) => {
                    const isOpen = activeIndex === index;

                    return (
                        <div
                            key={item.id}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => setActiveIndex(isOpen ? -1 : index)}
                            className="group relative py-8 md:py-11 cursor-pointer transition-colors duration-500"
                        >
                            {/* Subtle Left Cyan Hairline Indicator on Active */}
                            <motion.div
                                initial={false}
                                animate={{
                                    scaleY: isOpen ? 1 : 0,
                                    opacity: isOpen ? 1 : 0,
                                }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute left-0 top-6 bottom-6 w-[2px] bg-cyan-400 origin-top"
                            />

                            {/* Top Row: Index + Main Title + Subtitle */}
                            <div
                                className={`flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-500 ${isOpen ? 'pl-5 md:pl-7' : 'pl-0'
                                    }`}
                            >
                                <div className="flex items-baseline gap-6 md:gap-10">
                                    <span
                                        className={`font-mono text-xs md:text-sm tracking-widest transition-colors duration-300 ${isOpen ? 'text-cyan-400' : 'text-zinc-600'
                                            }`}
                                    >
                                        {item.id}
                                    </span>

                                    <h3
                                        className={`text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight transition-colors duration-300 ${isOpen
                                                ? 'text-white'
                                                : 'text-zinc-500 group-hover:text-zinc-300'
                                            }`}
                                    >
                                        {item.title}
                                    </h3>
                                </div>

                                <div className="flex items-center justify-between md:justify-end gap-6 pl-10 md:pl-0">
                                    <span
                                        className={`font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${isOpen ? 'text-zinc-300' : 'text-zinc-600'
                                            }`}
                                    >
                                        {item.subtitle}
                                    </span>

                                    <ArrowUpRight
                                        className={`w-5 h-5 transition-all duration-300 ${isOpen
                                                ? 'text-cyan-400 rotate-45 translate-x-0.5 -translate-y-0.5'
                                                : 'text-zinc-700 group-hover:text-zinc-400'
                                            }`}
                                    />
                                </div>
                            </div>

                            {/* Smooth Accordion Drawer Content */}
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                            height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                                            opacity: { duration: 0.3, delay: 0.08 },
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pt-7 pl-5 md:pl-16 pr-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                            {/* Left: Brief Description */}
                                            <div className="lg:col-span-6">
                                                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                                                    {item.description}
                                                </p>

                                                <div className="mt-5 inline-flex items-center gap-2.5 font-mono text-xs text-cyan-400/90">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                                    <span> {item.metric}</span>
                                                </div>
                                            </div>

                                            {/* Right: Clean Minimalist Capabilities List */}
                                            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
                                                {item.capabilities.map((cap, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3 text-xs md:text-sm font-mono text-zinc-300 py-1.5 border-b border-white/[0.05]"
                                                    >
                                                        <span className="text-cyan-400/70">/</span>
                                                        <span>{cap}</span>
                                                    </div>
                                                ))}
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