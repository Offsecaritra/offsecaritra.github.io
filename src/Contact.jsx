import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, ArrowUpRight, X, Github, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

const CONTACT_META = {
  email: 'offsec.aritra@gmail.com',
  location: 'Kolkata, India',
  handle: 'offsec.aritra',
  githubUrl: 'https://github.com/Offsecaritra',
  web3formsAccessKey: '5062f8fd-e7fe-4416-873a-9f5967347e0d',
};

export default function Contact() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const [istTime, setIstTime] = useState('08:00:00 AM IST');
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const [scope, setScope] = useState('AI WEB APP');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);

  useEffect(() => {
    const tick = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: true,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' IST'
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const render = () => {
      t += 0.025;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2 + (pointerRef.current.active ? pointerRef.current.x * 24 : 0);
      const cy = h / 2 + (pointerRef.current.active ? pointerRef.current.y * 24 : 0);
      const baseR = Math.min(w, h) * 0.28;

      const aura = ctx.createRadialGradient(cx, cy, baseR * 0.3, cx, cy, baseR * 1.9);
      aura.addColorStop(0, 'rgba(130, 217, 232, 0.22)');
      aura.addColorStop(0.5, 'rgba(130, 217, 232, 0.05)');
      aura.addColorStop(1, 'rgba(8, 10, 13, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const points = 120;
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const pull = pointerRef.current.active
            ? Math.cos(angle - Math.atan2(pointerRef.current.y, pointerRef.current.x)) * 14
            : 0;
          const wave =
            Math.sin(angle * 4 + t * (1.4 + layer * 0.3)) * (7 - layer * 1.5) +
            Math.cos(angle * 3 - t * 1.1) * 5 +
            pull;
          const r = baseR - layer * 14 + wave;
          const px = cx + Math.cos(angle) * r;
          const py = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        if (layer === 0) {
          const grad = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.35, '#82D9E8');
          grad.addColorStop(0.7, '#182230');
          grad.addColorStop(1, '#82D9E8');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 3.5;
          ctx.stroke();

          ctx.fillStyle = 'rgba(10, 14, 22, 0.85)';
          ctx.fill();
        } else {
          ctx.strokeStyle =
            layer === 1 ? 'rgba(130, 217, 232, 0.45)' : 'rgba(255, 255, 255, 0.16)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const triggerCopy = () => {
    navigator?.clipboard?.writeText(CONTACT_META.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('access_key', CONTACT_META.web3formsAccessKey);
      formData.append('subject', `[Portfolio Brief: ${scope}] from ${fullName}`);
      formData.append('from_name', fullName);
      formData.append('name', fullName);
      formData.append('email', email);
      formData.append('phone', phone || 'Not provided');
      formData.append('scope', scope);
      formData.append('message', message);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setStatus('sent');
        setSubmittedInfo({ fullName, email, scope });
        setFullName('');
        setEmail('');
        setPhone('');
        setMessage('');
        setSheetOpen(false);
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Delivery failed. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Network error. Please copy email and send directly.');
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full max-w-6xl mx-auto px-6 pt-8 pb-24 text-white select-none"
    >
      <div
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
            y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="relative min-h-[580px] border border-white/[0.1] bg-[#080A0D] overflow-hidden flex flex-col items-center justify-between p-8 sm:p-12"
      >
        <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>KOLKATA, INDIA // {istTime}</span>
          </div>
          <a
            href={CONTACT_META.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-[#82D9E8] flex items-center gap-1.5 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>@OFFSECARITRA</span>
          </a>
        </div>

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <div className="relative z-10 text-center space-y-3 my-auto pointer-events-none">
          <span className="font-mono text-[11px] tracking-[0.3em] text-[#82D9E8] uppercase block">
            DIRECT FREQUENCY
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            Let’s Build Something
            <span className="block text-[#82D9E8]">Exceptional.</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto pt-1">
            Available for AI web builds, OSINT &amp; security research, and serious collaborations.
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#82D9E8]/25 bg-[#82D9E8]/[0.06] font-mono text-[11px] text-[#82D9E8] tracking-wider uppercase">
              RESPONSE SLA: EXPECT A REPLY IN &lt; 12 HOURS
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-6">
          <button
            type="button"
            onClick={triggerCopy}
            className="px-7 py-4 rounded-full bg-[#0D121B]/90 backdrop-blur-xl border border-white/15 hover:border-[#82D9E8] text-white font-mono text-xs flex items-center gap-3 transition-all hover:scale-105 cursor-pointer shadow-2xl"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-[#82D9E8]" />
            )}
            <span>{copied ? 'COPIED TO CLIPBOARD' : CONTACT_META.email}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setErrorMsg('');
              setSheetOpen(true);
            }}
            className="px-8 py-4 rounded-full bg-[#82D9E8] hover:bg-[#a5f3fc] text-[#080A0D] font-mono text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer shadow-[0_0_35px_rgba(130,217,232,0.35)]"
          >
            <span>INITIATE BRIEF</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Form Modal rendered directly on document.body via Portal */}
      {sheetOpen &&
        createPortal(
          <div
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-md overflow-y-auto flex items-start sm:items-center justify-center px-4 pt-24 pb-8 sm:p-8 text-white"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl my-auto bg-[#0B0F17] border border-[#82D9E8]/40 p-6 sm:p-9 space-y-5 shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#82D9E8] uppercase block">
                    DIRECT STUDIO BRIEF
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Send Direct Transmission
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {['AI WEB APP', 'OSINT & SECURITY', 'FRONTEND UI', 'BOOK / COLLAB'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setScope(tag)}
                      className={`px-3 py-1.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                        scope === tag
                          ? 'border-[#82D9E8] bg-[#82D9E8] text-[#080A0D] font-bold'
                          : 'border-white/10 text-zinc-400 hover:border-white/30'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="w-full bg-transparent border-b border-white/20 focus:border-[#82D9E8] py-3 font-mono text-xs text-white placeholder-zinc-500 focus:outline-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your return email (you@company.com)"
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#82D9E8] py-3 font-mono text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp (optional)"
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#82D9E8] py-3 font-mono text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are we building or researching together?"
                  className="w-full bg-transparent border-b border-white/20 focus:border-[#82D9E8] py-3 font-mono text-xs text-white placeholder-zinc-500 focus:outline-none resize-none"
                />

                {status === 'error' && (
                  <div className="p-3 border border-rose-400/40 bg-rose-400/10 text-rose-300 font-mono text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-4 bg-[#82D9E8] hover:bg-[#a5f3fc] text-[#080A0D] font-mono text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>DISPATCHING...</span>
                    </>
                  ) : (
                    <span>DISPATCH TO ARITRA →</span>
                  )}
                </button>

                <p className="text-center font-mono text-[11px] text-zinc-400">
                  DIRECT INBOX ROUTING // EXPECT A REPLY IN LESS THAN 12 HOURS
                </p>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* Confirmation Popup rendered directly on document.body via Portal */}
      {submittedInfo &&
        createPortal(
          <div
            onClick={() => {
              setSubmittedInfo(null);
              setStatus('idle');
            }}
            className="fixed inset-0 z-[100000] bg-black/85 backdrop-blur-md flex items-center justify-center px-4 text-white"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0B0F17] border border-emerald-400/50 p-7 sm:p-9 text-center space-y-5 shadow-[0_0_60px_rgba(52,211,153,0.25)]"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-400/15 border border-emerald-400/50 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] tracking-[0.25em] text-emerald-400 uppercase block">
                  TRANSMISSION CONFIRMED // 200 OK
                </span>
                <h3 className="text-2xl font-black text-white tracking-tight">
                  Thank you, {submittedInfo.fullName}!
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Your <span className="text-[#82D9E8] font-mono">{submittedInfo.scope}</span> brief has been routed to Aritra’s inbox. Expect a reply at{' '}
                  <span className="text-white font-mono">{submittedInfo.email}</span> in <strong className="text-emerald-400">&lt; 12 hours</strong>.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmittedInfo(null);
                  setStatus('idle');
                }}
                className="w-full py-3.5 bg-emerald-400 hover:bg-emerald-300 text-[#080A0D] font-mono text-xs font-black uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                DONE &amp; RETURN
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}