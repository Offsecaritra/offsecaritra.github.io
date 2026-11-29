import CoreCompetencies from './CoreCompetencies';
import SelectedWork from './SelectedWork';
import Achievements from './Achievements';
import Contact from './Contact';
import FeaturedDeployments from './FeaturedDeployments';
import Expertise from './Expertise';
import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Code2, Palette, ArrowUpRight, Github,
  Linkedin, Mail, CheckCircle2, Copy, Sparkles,
  ArrowRight, X, ChevronRight, Menu, ArrowDown
} from 'lucide-react';

// =================================================================
// 1. HIGH-CONTRAST LIQUID-CHROME 3D SCULPTURE WITH INTENSE CYAN RIM
// =================================================================
function Monolithic3DCore() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 6.4;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    container.appendChild(renderer.domElement);

    // Procedural Reflection Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ctx = envCanvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, '#00f7ff');     // Cyan flare
    grad.addColorStop(0.2, '#ffffff');   // Pure white specular hit
    grad.addColorStop(0.5, '#1e1b4b');   // Deep indigo contrast
    grad.addColorStop(0.8, '#c084fc');   // Magenta/purple iridescence
    grad.addColorStop(1, '#0284c7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    const envMap = pmremGenerator.fromEquirectangular(envTexture).texture;
    scene.environment = envMap;

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Faceted Liquid-Chrome Iridescent Body
    const coreGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x14202c,
      emissive: 0x052a38,
      emissiveIntensity: 0.6,
      roughness: 0.04,
      metalness: 0.98,
      reflectivity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      iridescence: 1.0,
      iridescenceIOR: 1.7,
      iridescenceThicknessRange: [250, 650],
      envMapIntensity: 3.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    masterGroup.add(coreMesh);

    // 2. Glowing Cyan Rim Silhouette
    const rimGeo = new THREE.IcosahedronGeometry(1.40, 1);
    const rimMat = new THREE.MeshBasicMaterial({
      color: 0x38e1ff,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    masterGroup.add(rimMesh);

    // 3. Inner Cyan Energy Core
    const auraGeo = new THREE.IcosahedronGeometry(1.30, 1);
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0x00f2ff,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    masterGroup.add(auraMesh);

    // 4. Polished Metallic Rings
    const createRing = (radius, tube, color, opacity) => {
      const ringGeo = new THREE.TorusGeometry(radius, tube, 24, 140);
      const ringMat = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.98,
        roughness: 0.08,
        transparent: true,
        opacity: opacity,
        envMapIntensity: 2.8,
      });
      return new THREE.Mesh(ringGeo, ringMat);
    };

    const ring1 = createRing(2.25, 0.018, 0x82d9e8, 0.95);
    const ring2 = createRing(2.62, 0.014, 0xffffff, 0.7);
    ring1.rotation.x = Math.PI / 2.7;
    ring2.rotation.y = Math.PI / 3.3;
    masterGroup.add(ring1);
    masterGroup.add(ring2);

    // 5. Stardust Field
    const particleCount = 130;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.2 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
      posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      posArray[i + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.038,
      color: 0x82d9e8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particleSystem);

    // 6. Studio Specular Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.5);
    keyLight.position.set(6, 8, 8);
    scene.add(keyLight);

    const cyanRimLight = new THREE.PointLight(0x00f2ff, 12.0, 25);
    cyanRimLight.position.set(-5, 3, 4);
    scene.add(cyanRimLight);

    const purpleLight = new THREE.PointLight(0xd946ef, 7.0, 25);
    purpleLight.position.set(5, -4, -3);
    scene.add(purpleLight);

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetX = x * 0.45;
      targetY = y * 0.45;
    };

    window.addEventListener('pointermove', onPointerMove);

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      masterGroup.rotation.y = elapsedTime * 0.18 + mouseX;
      masterGroup.rotation.x = mouseY + Math.sin(elapsedTime * 0.35) * 0.08;

      ring1.rotation.z = elapsedTime * 0.28;
      ring2.rotation.x = -elapsedTime * 0.22;
      particleSystem.rotation.y = -elapsedTime * 0.05;

      const breathe = 1 + Math.sin(elapsedTime * 1.8) * 0.02;
      coreMesh.scale.set(breathe, breathe, breathe);
      rimMesh.scale.set(breathe, breathe, breathe);
      auraMesh.scale.set(breathe, breathe, breathe);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      pmremGenerator.dispose();
      envTexture.dispose();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}

// =================================================================
// 2. PROJECT REPOSITORY & METADATA
// =================================================================
const PROJECTS = [
  {
    id: 'prospera-ai',
    title: 'Prospera AI',
    subtitle: 'Multilingual Wealth Intelligence',
    category: 'Full-Stack & GenAI',
    badge: 'Hackathon Finalist',
    description: 'An AI-driven personal finance and wealth management platform built for IDBI Innovate Hackathon \'26. Translates complex financial metrics into local languages with real-time portfolio health analytics.',
    tech: ['Next.js', 'Google Gen AI SDK', 'Tailwind CSS', 'Chart.js', 'Express'],
    metrics: ['Under 800ms AI latency', '4 Languages Supported', 'Zero Credential Leakage Architecture'],
  },
  {
    id: 'osint-playbook',
    title: 'EYES EVERYWHERE',
    subtitle: 'The Practical OSINT Playbook',
    category: 'Cybersecurity',
    badge: 'Security Handbook',
    description: 'A comprehensive offensive and defensive open-source intelligence research handbook covering entity footprinting, DNS deep-dives, metadata extraction, and counter-surveillance methodology.',
    tech: ['OSINT Frameworks', 'Reconnaissance', 'Python', 'Metadata Forensics', 'Threat Intel'],
    metrics: ['12 Recon Vectors', 'Hardened Methodologies', 'Zero False Positives Protocol'],
  },
  {
    id: 'time-hack',
    title: 'TIME HACK',
    subtitle: 'Reflex-Driven Cybernetic Web Game',
    category: 'Interactive Web',
    badge: 'WebGL Experience',
    description: 'A single-file high-speed reflex web game engineered using pure Vanilla JS, Canvas animations, and native Web Audio API synthesizing real-time cybernetic soundscapes without external audio files.',
    tech: ['HTML5 Canvas', 'Web Audio API', 'JavaScript ES6', 'GSAP Motion'],
    metrics: ['Sub-50KB Payload', '60 FPS Smooth Render', 'Zero Latency Audio Synth'],
  },
  {
    id: 'parikrama-app',
    title: 'Parikrama',
    subtitle: 'Real-time Geospatial Android Engine',
    category: 'Mobile & Cloud',
    badge: 'Production Native',
    description: 'Native Android application engineered in Kotlin and Jetpack Compose featuring real-time location tracing, dynamic event route caching, and Firebase cloud authentication.',
    tech: ['Kotlin', 'Jetpack Compose', 'Google Maps SDK', 'Firebase Auth'],
    metrics: ['Battery Optimized', 'Sub-second GPS Sync', 'Clean Jetpack Architecture'],
  }
];

const SKILL_CATEGORIES = [
  {
    title: 'Cybersecurity & Offensive Sec',
    icon: Shield,
    skills: ['OSINT & Reconnaissance', 'Web App Penetration Testing', 'OWASP Top 10 Hardening', 'Network Traffic Analysis', 'Security Architecture Auditing']
  },
  {
    title: 'Web Engineering & Architecture',
    icon: Code2,
    skills: ['React / Next.js / TypeScript', 'Tailwind CSS & High-Performance UI', 'RESTful & GraphQL API Integration', 'Node.js Backends', 'State Architecture & Performance']
  },
  {
    title: 'Visual Identity & System Design',
    icon: Palette,
    skills: ['Minimal Brand Systems', 'Vector Identity & Typography', 'Interactive 3D Web Experiences', 'Design Systems (Figma)', 'Digital Motion & Interaction']
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Indian Standard Time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: true,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' IST'
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('offsec.aritra@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#080A0D] text-[#F4F5F7] selection:bg-[#82D9E8] selection:text-[#080A0D] font-sans antialiased overflow-x-clip"
    >
      {/* 1. MOUSE SPRING GLOW RING */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-8 h-8 rounded-full border border-[#82D9E8]/40 z-50 hidden md:block"
        animate={{
          x: cursorPos.x - 16,
          y: cursorPos.y - 16,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 300,
          mass: 0.2
        }}
      />

      {/* 2. DYNAMIC AMBIENT SPOTLIGHT */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(850px circle at ${mousePos.x}px ${mousePos.y}px, rgba(130, 217, 232, 0.06), transparent 80%)`
        }}
      />

      {/* 3. ARCHITECTURAL MATRIX GRID */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.14]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #252A32 1px, transparent 1px),
            linear-gradient(to bottom, #252A32 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      />

      {/* 4. FLOATING HEADER */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 inset-x-0 z-50 flex justify-center px-4"
      >
        <nav className="w-full max-w-4xl bg-[#101318]/85 backdrop-blur-xl border border-white/[0.08] shadow-[0_16px_40px_rgba(0,0,0,0.6)] rounded-full px-5 py-2.5 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#82D9E8]/20 to-white/10 border border-[#82D9E8]/40 flex items-center justify-center text-xs font-mono font-bold text-[#82D9E8]">
              AM
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold tracking-wider uppercase text-white group-hover:text-[#82D9E8] transition-colors">
                Aritra Mondal
              </span>
              <span className="text-[10px] font-mono text-[#929AA5]">
                offsec.aritra
              </span>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] p-1 rounded-full border border-white/[0.04]">
            {[
              { id: 'home', label: 'Home' },
              { id: 'projects', label: 'Projects' },
              { id: 'expertise', label: 'Expertise' },
              { id: 'achievements', label: 'Achievements' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${activeTab === item.id
                  ? 'text-[#080A0D] font-semibold'
                  : 'text-[#929AA5] hover:text-white'
                  }`}
              >
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeTabBadge"
                    className="absolute inset-0 bg-[#82D9E8] rounded-full shadow-[0_0_15px_rgba(130,217,232,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-white/[0.08] text-[11px] font-mono text-[#929AA5]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-1.5 rounded-full bg-white text-[#080A0D] hover:bg-[#82D9E8] text-xs font-semibold transition-colors shadow-sm hidden sm:block"
            >
              Get in Touch
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-[#929AA5] hover:text-white"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#080A0D]/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-medium">
              {[
                { id: 'home', label: 'Home' },
                { id: 'projects', label: 'Projects & Work' },
                { id: 'expertise', label: 'Expertise & Skills' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'contact', label: 'Get in Touch' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left transition-colors ${activeTab === tab.id ? 'text-[#82D9E8] font-bold pl-2 border-l-2 border-[#82D9E8]' : 'text-zinc-400'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================= */}
      {/* 5. MAIN HERO & SECTIONS                                           */}
      {/* ================================================================= */}
      <main className="relative z-10 pt-24 pb-4">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-24"
            >
              {/* ---------------- COMPACT CINEMATIC HERO ---------------- */}
              <section className="relative h-[calc(100vh-6.5rem)] flex flex-col justify-between items-center px-4 overflow-hidden pt-1 pb-3">

                {/* 1. Top Eyebrow Badge Pill */}
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="z-20 mt-1 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101318]/90 border border-white/[0.1] text-[11px] font-mono text-[#82D9E8] backdrop-blur-md shadow-lg"
                >
                  <Sparkles size={12} className="text-[#82D9E8]" />
                  <span>CYBERSECURITY × FULL-STACK ENGINEERING</span>
                </motion.div>

                {/* 2. Bold Typography & Center 3D Core with Radial Contrast */}
                <div className="relative w-full max-w-6xl flex items-center justify-center my-auto py-8 sm:py-0">

                  {/* Display Typography (Mobile & Desktop par hamesha 3D Globe ke upar) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-20 pointer-events-none select-none text-center font-black tracking-tight leading-[1.02] text-white uppercase text-[11.5vw] sm:text-[10vw] md:text-[6.8rem] lg:text-[7.8rem] xl:text-[8.6rem] drop-shadow-[0_6px_28px_rgba(8,10,13,0.95)]"
                  >
                    <div className="tracking-[0.08em] sm:tracking-[0.12em]">I BUILD.</div>
                    <div className="tracking-[0.1em] sm:tracking-[0.15em]">I SECURE.</div>
                    <div className="tracking-[0.08em] sm:tracking-[0.11em] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-[#82D9E8]/80">
                      I CRAFT.
                    </div>
                  </motion.div>

                  {/* Soft Radial Glow behind text */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                    <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full bg-[#00f2ff]/12 blur-3xl pointer-events-none" />
                  </div>

                  {/* Center 3D Artifact (Mobile par text ke peeche subtle ambient) */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-45 sm:opacity-100">
                    <div className="w-[230px] h-[230px] sm:w-[400px] sm:h-[400px] md:w-[470px] md:h-[470px] pointer-events-none sm:pointer-events-auto">
                      <Monolithic3DCore />
                    </div>
                  </div>
                </div>

                {/* 3. ULTRA-PREMIUM INTERACTIVE CTA BUTTONS (GUARANTEED SLOW SHEEN) */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="z-20 flex flex-wrap items-center justify-center gap-4 mb-2"
                >
                  {/* Primary Button: Continuous Slow Liquid Chrome Sweep */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setActiveTab('projects');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="relative group overflow-hidden px-8 py-3 rounded-full bg-gradient-to-r from-[#82D9E8] via-[#a5f3fc] to-[#67e8f9] text-[#080A0D] font-bold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(130,217,232,0.45)] hover:shadow-[0_0_45px_rgba(130,217,232,0.8)] transition-all duration-300 flex items-center gap-2.5"
                  >
                    {/* Continuous Slow Liquid Light Beam */}
                    <span
                      className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none animate-slow-sheen"
                    />

                    {/* Inner Crisp Rim Accent */}
                    <span className="absolute inset-0 rounded-full border border-white/50 pointer-events-none" />

                    <span className="relative z-10 flex items-center gap-2">
                      <span>Explore Featured Work</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300 ease-out" />
                    </span>
                  </motion.button>

                  {/* Secondary Button: Frosted Obsidian Glass with Soft Sweep */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setActiveTab('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="relative group overflow-hidden px-8 py-3 rounded-full bg-[#101318]/90 text-white font-medium text-xs tracking-wider uppercase border border-white/[0.14] hover:border-[#82D9E8]/70 backdrop-blur-xl transition-all duration-300 flex items-center gap-2.5 hover:shadow-[0_0_35px_rgba(130,217,232,0.3)]"
                  >
                    {/* Continuous Elegant Frosted Sheen */}
                    <span
                      className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none animate-slow-sheen opacity-60 group-hover:opacity-100"
                    />

                    <span className="relative z-10 flex items-center gap-2 text-zinc-300 group-hover:text-white transition-colors duration-300">
                      <span>Contact Me</span>
                      <ArrowUpRight size={14} className="text-[#929AA5] group-hover:text-[#82D9E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </span>
                  </motion.button>
                </motion.div>

                {/* 4. Bottom Telemetry Strip */}
                <div className="w-full max-w-4xl pt-2.5 border-t border-white/[0.08] flex items-center justify-between font-mono text-[11px] text-[#929AA5] z-20 px-2">
                  <div className="text-left">
                    <div className="text-white font-bold text-xs sm:text-sm">Top 1,000</div>
                    <div>Asia Pacific</div>
                  </div>

                  <div className="text-center">
                    <div className="text-white font-bold text-xs sm:text-sm">Cybersecurity</div>
                    <div>Researcher</div>
                  </div>

                  {/* Center Circle Scroll Button */}
                  <button
                    onClick={() => window.scrollTo({ top: window.innerHeight * 0.95, behavior: 'smooth' })}
                    className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] hover:border-[#82D9E8] text-white flex items-center justify-center transition-all hover:scale-110"
                  >
                    <ArrowDown size={14} />
                  </button>

                  <div className="text-right">
                    <div className="text-white font-bold text-xs sm:text-sm">{currentTime || '08:48:23 AM IST'}</div>
                    <div>Active & Responsive</div>
                  </div>
                </div>

                {/* 5. Right Corner Sparkle Detail */}
                <div className="absolute right-8 bottom-4 pointer-events-none opacity-40 text-slate-400 hidden lg:block">
                  <Sparkles size={22} />
                </div>
              </section>

              {/* ---------------- THREE PILLARS ---------------- */}
              <CoreCompetencies />

              {/* ---------------- FEATURED WORK PREVIEW ---------------- */}
              <FeaturedDeployments />

              {/* ---------------- CALL TO ACTION ---------------- */}
              <div className="max-w-6xl mx-auto px-6 py-12">
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="w-full p-10 rounded-3xl bg-gradient-to-b from-[#101318] to-[#0a0d12] border border-white/[0.1] text-center space-y-6 relative overflow-hidden"
                >
                  <div className="space-y-2 max-w-xl mx-auto">
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                      Have a mission or high-stakes project?
                    </h3>
                    <p className="text-sm text-[#929AA5]">
                      Let’s collaborate to build an uncompromising product or analyze and secure your digital perimeter.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setActiveTab('contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-8 py-3 rounded-full bg-white text-[#080A0D] font-bold text-sm hover:bg-[#82D9E8] transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                    >
                      Start Conversation
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={copyEmail}
                      className="px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono text-white flex items-center gap-2 transition-all"
                    >
                      {copiedEmail ? <CheckCircle2 size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      <span>{copiedEmail ? 'Email Copied!' : 'offsec.aritra@gmail.com'}</span>
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* ----------------- TAB: PROJECTS ----------------- */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <SelectedWork />
            </motion.div>
          )}

          {/* ----------------- TAB: EXPERTISE & ABOUT ----------------- */}
          {activeTab === 'expertise' && (
            <motion.div
              key="expertise"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <Expertise />
            </motion.div>
          )}

          {/* ----------------- TAB: ACHIEVEMENTS ----------------- */}
          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <Achievements />
            </motion.div>
          )}

          {/* ----------------- TAB: CONTACT ----------------- */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-2xl bg-[#101318] border border-white/[0.15] rounded-3xl p-8 space-y-6 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.05] hover:bg-white/10 text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono text-[#82D9E8] px-3 py-1 rounded-full bg-[#82D9E8]/10 border border-[#82D9E8]/20">
                  {selectedProject.badge}
                </span>
                <h3 className="text-3xl font-bold text-white pt-2">{selectedProject.title}</h3>
                <p className="text-xs font-mono text-[#929AA5]">{selectedProject.subtitle}</p>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono uppercase text-[#82D9E8] tracking-widest">Engineering Highlights</h4>
                <div className="space-y-2">
                  {selectedProject.metrics.map((metric, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono text-zinc-200 bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
                      <CheckCircle2 size={14} className="text-[#82D9E8]" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-mono uppercase text-zinc-400">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="text-xs font-mono text-[#82D9E8] bg-[#82D9E8]/5 px-3 py-1 rounded-md border border-[#82D9E8]/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded-full bg-white text-[#080A0D] text-xs font-bold hover:bg-[#82D9E8] transition-colors"
                >
                  Close Case Study
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] py-8 text-center text-xs font-mono text-[#929AA5]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} Aritra Mondal (offsec.aritra). All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-white">
            <a
              href="https://github.com/Offsecaritra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-[#82D9E8] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <span className="text-zinc-600">•</span>
            <a
              href="https://instagram.com/offsec.aritra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#82D9E8] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <span className="text-zinc-600">•</span>
            <span className="text-[#82D9E8]">Kolkata, WB</span>
          </div>
        </div>
      </footer>
    </div>
  );
}