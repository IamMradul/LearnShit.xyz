import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Code2,
  Layers,
  Cpu,
  BookOpen,
  Check,
  Loader2,
  Sparkles,
  ShieldCheck,
  Zap,
  GitBranch,
} from 'lucide-react';
import { CseRingHero } from './CseRingHero';
import { CseScannerConveyor } from './CseScannerConveyor';
import { CseDetailDrawer } from './CseDetailDrawer';
import {
  CSE_ARTIFACTS,
  CATALOG_EXTRA_ROWS,
  renderArtifactSvg,
  type CseArtifact,
} from './CseRingData';
import { useUIStore } from '../../store/uiStore';
import { useEditorStore } from '../../store/editorStore';
import { useTraceStore } from '../../store/traceStore';
import { ALGORITHM_PRESETS } from '../../engine/presets';
import { getAdapter } from '../../engine/adapters/AdapterRegistry';
import type { SupportedLanguage } from '../../engine/TraceTypes';
import { navigate } from '../../utils/router';

/* ─── Smooth Top Scroll Progress Hairline ────────────────────────────────────── */
function ScrollProgressLine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 62,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 95,
        pointerEvents: 'none',
        background: 'transparent',
      }}
    >
      <div
        style={{
          height: '100%',
          width: '100%',
          transformOrigin: 'left center',
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-hover) 60%, var(--accent-hover) 100%)',
          boxShadow: '0 0 10px rgba(var(--accent-rgb),0.65)',
          transition: 'transform 0.08s linear',
        }}
      />
    </div>
  );
}

/* ─── SSR-Safe Scroll-Reveal Wrapper ────────────────────────────────────────── */
function ScrollReveal({
  children,
  delayMs = 0,
  offsetY = 26,
}: {
  children: React.ReactNode;
  delayMs?: number;
  offsetY?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) return;

    setHidden(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translate3d(0, ${offsetY}px, 0)` : 'translate3d(0, 0, 0)',
        transition: `opacity 0.72s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 0.72s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

/* ─── 9-Blade SVG Optical Aperture Iris ("THE ENGINE") ─────────────────────── */
const F_STOPS = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'];
const IRIS_BLADES = 9;
const IRIS_IR = 134;

function ApertureIrisVisual({ isLight }: { isLight: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [scrollOpen, setScrollOpen] = useState(0.32);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let visible = true;
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    const onScroll = () => {
      if (!visible || !containerRef.current) return;
      const r = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const prog = Math.max(0, Math.min(1, 1 - (r.top + r.height * 0.3) / (vh + r.height * 0.6)));
      setScrollOpen(0.18 + Math.sin(prog * Math.PI) * 0.65);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const open = hovered ? 0.94 : scrollOpen;
  const ro = 14 + open * (IRIS_IR - 28);
  const twist = (1 - open) * 34;

  const bezelBg = isLight ? '#EEF2F8' : '#12141a';
  const ringBorder = isLight ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.14)';
  const tickInk = isLight ? 'rgba(15,23,42,0.36)' : 'rgba(255,255,255,0.26)';
  const labelInk = isLight ? '#334155' : '#9ca3af';

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        cursor: 'pointer',
      }}
    >
      {/* Dynamic core glow behind iris */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 390,
          height: 390,
          borderRadius: '50%',
          background: isLight
            ? 'radial-gradient(circle, rgba(var(--accent-rgb),0.24) 0%, rgba(29,78,216,0.1) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(var(--accent-rgb),0.36) 0%, rgba(61,123,255,0.16) 45%, transparent 72%)',
          transform: `scale(${0.68 + open * 0.48})`,
          transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
        }}
      />

      <svg
        viewBox="-215 -215 430 430"
        width="420"
        height="420"
        style={{ maxWidth: '90vw', height: 'auto', position: 'relative', zIndex: 2 }}
        aria-label="Interactive 9-blade execution engine aperture iris"
      >
        <defs>
          <radialGradient id={`lsIrisCore-${isLight ? 'l' : 'd'}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isLight ? '#F0F3F7' : '#D5DCE6'} />
            <stop offset="56%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor={isLight ? 'var(--accent)' : '#0E1014'} />
          </radialGradient>
          <linearGradient id={`lsBladeA-${isLight ? 'l' : 'd'}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#252933'} />
            <stop offset="100%" stopColor={isLight ? '#E1E4EA' : '#111318'} />
          </linearGradient>
          <linearGradient id={`lsBladeB-${isLight ? 'l' : 'd'}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#EBEDF1' : '#1b1e26'} />
            <stop offset="100%" stopColor={isLight ? '#D5DAE2' : '#0b0c10'} />
          </linearGradient>
          <clipPath id="lsIrisClip">
            <circle cx="0" cy="0" r={IRIS_IR} />
          </clipPath>
        </defs>

        {/* Outer knurled bezel + vernier champagne ring */}
        <circle cx="0" cy="0" r="205" fill="none" stroke="rgba(var(--accent-rgb),0.3)" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="0" cy="0" r="198" fill={bezelBg} stroke={ringBorder} strokeWidth="1.6" />
        <circle cx="0" cy="0" r="174" fill="none" stroke={ringBorder} strokeWidth="1" />
        {Array.from({ length: 64 }).map((_, i) => {
          const ang = (i / 64) * Math.PI * 2;
          const r1 = i % 4 === 0 ? 179 : 186;
          const r2 = 195;
          return (
            <line
              key={i}
              x1={Math.cos(ang) * r1}
              y1={Math.sin(ang) * r1}
              x2={Math.cos(ang) * r2}
              y2={Math.sin(ang) * r2}
              stroke={i % 8 === 0 ? 'var(--accent)' : tickInk}
              strokeWidth={i % 4 === 0 ? 1.8 : 0.9}
            />
          );
        })}

        {/* Glowing Core */}
        <circle cx="0" cy="0" r={IRIS_IR} fill={`url(#lsIrisCore-${isLight ? 'l' : 'd'})`} />

        {/* 9 Overlapping Rotating Aperture Blades */}
        <g clipPath="url(#lsIrisClip)">
          {Array.from({ length: IRIS_BLADES }).map((_, k) => {
            const baseDeg = (k / IRIS_BLADES) * 360 + twist;
            const edgeDeg = -twist * 1.6;
            return (
              <g
                key={k}
                transform={`rotate(${baseDeg}) translate(0, ${-ro}) rotate(${edgeDeg})`}
                style={{ transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                <rect
                  x="-210"
                  y="-220"
                  width="420"
                  height="220"
                  fill={
                    k % 2 === 0
                      ? `url(#lsBladeA-${isLight ? 'l' : 'd'})`
                      : `url(#lsBladeB-${isLight ? 'l' : 'd'})`
                  }
                />
                <line
                  x1="-210"
                  y1="0"
                  x2="210"
                  y2="0"
                  stroke={isLight ? 'rgba(16,18,22,0.22)' : 'rgba(255,255,255,0.24)'}
                  strokeWidth="1.2"
                />
              </g>
            );
          })}
        </g>

        {/* Inner lens rim */}
        <circle cx="0" cy="0" r={IRIS_IR} fill="none" stroke={ringBorder} strokeWidth="2.2" />

        {/* Complexity notations cleanly centered in the open bezel ring (never overlapped by blades) */}
        {F_STOPS.map((stop, idx) => {
          const ang = -Math.PI / 2 + (idx - 2.5) * 0.45;
          const tx = Math.cos(ang) * 157;
          const ty = Math.sin(ang) * 157;
          return (
            <text
              key={stop}
              x={tx}
              y={ty + 3}
              textAnchor="middle"
              fill={labelInk}
              fontSize="8.8"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {stop}
            </text>
          );
        })}
      </svg>

      <div
        style={{
          marginTop: 16,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11.5,
          fontWeight: 600,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: hovered ? 'var(--accent)' : labelInk,
          transition: 'color 0.2s ease',
        }}
      >
        AST KERNEL · {hovered ? 'WIDE OPEN · 60 FPS TRACE' : 'HOVER TO INSPECT CORE'}
      </div>
    </div>
  );
}

/* ─── Count-Up Stat ────────────────────────────────────────────────────────── */
function CountUpStat({ target, suffix = '', label, isLight }: { target: number; suffix?: string; label: string; isLight: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVal(target);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTs = performance.now();
          const dur = 1400;
          const step = (ts: number) => {
            const t = Math.min(1, (ts - startTs) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(eased * target));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div ref={ref}>
      <div
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 54,
          fontWeight: 600,
          lineHeight: 0.92,
          color: isLight ? '#0F172A' : '#f4f5f7',
        }}
      >
        {val.toLocaleString()}
        {suffix}
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: isLight ? '#475569' : '#9ca3af',
        }}
      >
        {label}
      </div>
    </div>
  );
}

const RUNTIME_MATRIX: Array<{
  lang: SupportedLanguage;
  name: string;
  engine: string;
  badge: string;
  presetId: string;
  accent: string;
}> = [
    { lang: 'python', name: 'Python 3.11', engine: 'Pyodide + sys.settrace()', badge: 'Native Trace', presetId: 'bst-search', accent: '#3776AB' },
    { lang: 'javascript', name: 'JavaScript', engine: 'Babel AST + Worker', badge: 'ES2024', presetId: 'quick-sort', accent: '#E5A93C' },
    { lang: 'cpp', name: 'C++ 20', engine: 'AST Transpiler + Trace', badge: 'STL Ready', presetId: 'two-sum-cpp', accent: '#3d7bff' },
    { lang: 'java', name: 'Java 17', engine: 'AST Transpiler + Trace', badge: 'OOP Classes', presetId: 'two-sum-java', accent: '#A8B4C4' },
    { lang: 'go', name: 'Go 1.22', engine: 'AST Transpiler + Trace', badge: 'Slices & Maps', presetId: 'two-sum', accent: '#00ADD8' },
    { lang: 'rust', name: 'Rust', engine: 'AST Transpiler + Trace', badge: 'Vec & Match', presetId: 'binary-search', accent: '#DEA584' },
  ];

/* ─── Main Home Page (Strictly About LearnShit) ───────────────────────────── */
export const LearnShitHomePage: React.FC = () => {
  const theme = useUIStore((s) => s.theme);
  const isLight = theme === 'light';

  const { setCode, setInput, setLanguage } = useEditorStore();
  const { setResult, setStatus, setRunning, setError } = useTraceStore();

  const [drawerArtifact, setDrawerArtifact] = useState<{ item: CseArtifact; index: number } | null>(null);

  // Quick Starter Form state
  const [starterLang, setStarterLang] = useState<SupportedLanguage>('python');
  const [starterPreset, setStarterPreset] = useState('two-sum');
  const [starterTarget, setStarterTarget] = useState<'visualizer' | 'playgrounds'>('visualizer');
  const [launchState, setLaunchState] = useState<'idle' | 'launching' | 'done'>('idle');

  const inkCol = isLight ? '#0F172A' : '#f4f5f7';
  const muteCol = isLight ? '#475569' : '#9aa0ac';
  const cardBg = isLight ? 'rgba(255, 255, 255, 0.68)' : '#121318';
  const borderCol = isLight ? 'rgba(15, 23, 42, 0.09)' : 'rgba(255,255,255,0.11)';

  const handleLaunchPreset = async (presetId: string, lang: 'python' | 'javascript' | 'cpp' | SupportedLanguage) => {
    const preset = ALGORITHM_PRESETS.find((p) => p.id === presetId) ?? ALGORITHM_PRESETS[0];
    const langData = preset.languages[lang] ?? preset.languages.python ?? preset.languages.javascript;
    if (langData) {
      setLanguage(lang);
      setCode(langData.code);
      setInput(langData.input);
      useTraceStore.getState().setTraceSource('gallery');
      useUIStore.getState().setCenterViewMode('ds');

      setRunning(true);
      setError(null);
      try {
        const adapter = getAdapter(lang);
        const res = await adapter.trace({
          code: langData.code,
          input: langData.input,
          mode: 'auto',
          maxSteps: 5000,
          timeoutMs: 10000,
          language: lang,
        });
        setResult(res);
        if (res.steps.length > 0) setStatus('playing');
      } catch (err) {
        setError(String(err));
      } finally {
        setRunning(false);
      }
    }
    navigate('/visualizer');
  };

  const handleStarterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (launchState === 'launching') return;
    setLaunchState('launching');
    if (starterTarget === 'playgrounds') {
      setTimeout(() => {
        setLaunchState('done');
        setTimeout(() => {
          setLaunchState('idle');
          navigate('/playgrounds');
        }, 450);
      }, 650);
      return;
    }
    await handleLaunchPreset(starterPreset, starterLang);
    setLaunchState('idle');
  };

  const columns = [
    { title: 'CODE VISUALIZER & CORE', colIdx: 0 as const },
    { title: '26 PLAYGROUND STUDIOS', colIdx: 1 as const },
    { title: 'CHEATSHEETS, SHEETS & BOOKS', colIdx: 2 as const },
  ];

  return (
    <div
      style={{
        background: isLight
          ? 'radial-gradient(circle at 14% 30%, rgba(var(--accent-rgb),0.08) 0%, transparent 42%), radial-gradient(circle at 86% 48%, rgba(90,80,60,0.045) 0%, transparent 44%), radial-gradient(circle at 30% 78%, rgba(60,70,80,0.035) 0%, transparent 42%), #F4F5F7'
          : '#0b0c0e',
        color: inkCol,
        position: 'relative',
      }}
    >
      <ScrollProgressLine />

      {/* Subtle Static Film-Grain SVG Overlay */}
      <svg
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 45,
          opacity: isLight ? 0.025 : 0.04,
        }}
      >
        <filter id="ls-grain-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ls-grain-filter)" />
      </svg>

      {/* ── 1. Rotating Kernel Dial Hero ──────────────────────────────────── */}
      <CseRingHero
        isLight={isLight}
        onSelectArtifactDrawer={(item, index) => setDrawerArtifact({ item, index })}
        onLaunchPreset={handleLaunchPreset}
      />

      {/* ── 1b. Live Trace Distillation Scanner Conveyor ──────────────────── */}
      <CseScannerConveyor isLight={isLight} />

      {/* ── 2. Dual Core Destinations Band (Distinct Redirect Styles) ─────── */}
      <section
        aria-label="LearnShit Core Workspaces"
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '96px 24px 48px',
        }}
      >
        <ScrollReveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 28 }}>
            <div>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11.5,
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  marginBottom: 8,
                }}
              >
                TWO CORE WORKSPACES
              </div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 'clamp(38px, 4.6vw, 66px)',
                  fontWeight: 600,
                  lineHeight: 0.92,
                  textTransform: 'uppercase',
                  color: inkCol,
                }}
              >
                DEBUG YOUR CODE{' '}
                <span style={{ fontFamily: "'Newsreader', Georgia, serif", fontStyle: 'italic', fontWeight: 400, textTransform: 'none' }}>
                  or test 26 studios.
                </span>
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, maxWidth: '46ch' }}>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: muteCol }}>
                Keep your editor clean in /visualizer for arbitrary code debugging, or open /playgrounds to test 26 data structures and algorithms with inline pop-out traces.
              </p>
              <button
                type="button"
                className="ls-pill-btn"
                onClick={() => navigate('/cheatsheet')}
                style={{
                  padding: '10px 20px',
                  borderRadius: 999,
                  border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
                  background: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.04)',
                  backdropFilter: isLight ? 'blur(16px) saturate(150%)' : undefined,
                  WebkitBackdropFilter: isLight ? 'blur(16px) saturate(150%)' : undefined,
                  boxShadow: isLight
                    ? '0 6px 18px rgba(15,23,42,0.05), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(15,23,42,0.07)'
                    : 'none',
                  color: inkCol,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11.5,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Cpu size={14} style={{ color: 'var(--accent)' }} />
                <span>Open Cheat Sheet</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 24,
          }}
        >
          {/* Card 1: Visualizer Spotlight (Theme-Cohesive Luxury Card) */}
          <ScrollReveal delayMs={40}>
            <div
              className="ls-lux-card"
              onClick={() => navigate('/visualizer')}
              style={{
                padding: '32px 34px',
                borderRadius: 20,
                background: isLight
                  ? 'linear-gradient(145deg, rgba(255,255,255,0.84) 0%, rgba(247,246,243,0.68) 100%)'
                  : 'linear-gradient(145deg, #161922 0%, #0d0f14 100%)',
                backdropFilter: isLight ? 'blur(20px) saturate(165%)' : undefined,
                WebkitBackdropFilter: isLight ? 'blur(20px) saturate(165%)' : undefined,
                color: inkCol,
                border: isLight ? '1px solid rgba(255,255,255,0.9)' : '1px solid rgba(var(--accent-rgb), 0.42)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
                cursor: 'pointer',
                height: '100%',
                boxShadow: isLight
                  ? '0 20px 50px rgba(15,23,42,0.07), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(var(--accent-rgb), 0.22)'
                  : '0 24px 56px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 11.5,
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: isLight ? 'var(--accent)' : 'var(--accent)',
                  }}
                >
                  01 · DEDICATED IDE ROUTE
                </span>
                <Code2 size={20} style={{ color: 'var(--accent)' }} />
              </div>

              {/* Mini Inline Code Trace Visual */}
              <div
                aria-hidden="true"
                style={{
                  borderRadius: 12,
                  background: isLight ? 'rgba(241, 245, 252, 0.85)' : 'rgba(6, 7, 10, 0.72)',
                  border: isLight ? '1px solid rgba(15,23,42,0.09)' : '1px solid rgba(255,255,255,0.09)',
                  padding: '12px 14px',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11.5,
                  lineHeight: 1.55,
                  color: isLight ? '#475569' : '#9ca3af',
                }}
              >
                <div style={{ color: isLight ? '#64748B' : '#6b7280' }}>{'// step 14 / 42 · call depth 3'}</div>
                <div style={{ color: isLight ? '#0F172A' : '#eef0f3' }}>
                  <span style={{ color: isLight ? 'var(--accent)' : 'var(--accent)', fontWeight: 600 }}>if</span> (arr[mid] === target){' '}
                  <span style={{ color: isLight ? '#15803D' : '#38A169', fontWeight: 600 }}>→ return mid;</span>
                </div>
                <div
                  style={{
                    marginTop: 4,
                    padding: '3px 8px',
                    borderRadius: 6,
                    background: isLight ? 'rgba(var(--accent-rgb),0.12)' : 'rgba(var(--accent-rgb),0.16)',
                    borderLeft: '2px solid var(--accent)',
                    color: isLight ? 'var(--accent)' : 'var(--accent-hover)',
                    fontSize: 11,
                    fontWeight: isLight ? 600 : 400,
                  }}
                >
                  lo: 2 · mid: 4 · hi: 6 · arr[4] = 37
                </div>
              </div>

              <div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 'clamp(34px, 3vw, 44px)',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    lineHeight: 0.94,
                    color: inkCol,
                  }}
                >
                  Step-by-Step Code Visualizer
                </h3>
                <p style={{ margin: '12px 0 0', fontSize: 14.5, lineHeight: 1.6, color: muteCol }}>
                  Paste Python, JavaScript, C++, Java, Go, or Rust. Watch every line highlight, call frame push, and structure mutate live.
                </p>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12.5,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: isLight ? 'var(--accent)' : 'var(--accent)',
                }}
              >
                <span>Enter /visualizer Workspace</span>
                <ArrowRight size={15} className="ls-arrow-nudge" />
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Playgrounds Spotlight (Architectural Blueprint Style) */}
          <ScrollReveal delayMs={120}>
            <div
              className="ls-lux-card"
              onClick={() => navigate('/playgrounds')}
              style={{
                padding: '32px 34px',
                borderRadius: 20,
                background: cardBg,
                backdropFilter: isLight ? 'blur(20px) saturate(165%)' : undefined,
                WebkitBackdropFilter: isLight ? 'blur(20px) saturate(165%)' : undefined,
                color: inkCol,
                border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
                cursor: 'pointer',
                height: '100%',
                boxShadow: isLight
                  ? '0 20px 50px rgba(15,23,42,0.07), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(15,23,42,0.07)'
                  : '0 24px 56px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 11.5,
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: isLight ? '#1D4ED8' : '#3d7bff',
                  }}
                >
                  02 · INTERACTIVE STUDIOS
                </span>
                <Layers size={20} style={{ color: isLight ? '#1D4ED8' : '#3d7bff' }} />
              </div>

              {/* Mini Inline Playground Vector Preview */}
              <div
                aria-hidden="true"
                style={{
                  borderRadius: 12,
                  background: isLight ? 'rgba(241, 245, 252, 0.85)' : 'rgba(255,255,255,0.035)',
                  border: `1px solid ${borderCol}`,
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: 8,
                  height: 82,
                }}
              >
                {[38, 68, 28, 92, 54, 78, 44, 86].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h}%`,
                      borderRadius: 4,
                      background:
                        i === 3
                          ? 'var(--accent)'
                          : i === 5
                            ? isLight
                              ? '#1D4ED8'
                              : '#3d7bff'
                            : isLight
                              ? 'rgba(16,18,22,0.18)'
                              : 'rgba(255,255,255,0.16)',
                    }}
                  />
                ))}
              </div>

              <div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 'clamp(34px, 3vw, 44px)',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    lineHeight: 0.94,
                  }}
                >
                  26 Algorithm Playgrounds
                </h3>
                <p style={{ margin: '12px 0 0', fontSize: 14.5, lineHeight: 1.6, color: muteCol }}>
                  Test Sorting, Heaps, Trees, Graphs, Dynamic Programming, and Convex Hull interactively—with inline visualizer pop-out on click.
                </p>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12.5,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: isLight ? '#1D4ED8' : '#3d7bff',
                }}
              >
                <span>Explore /playgrounds Studio</span>
                <ArrowRight size={15} className="ls-arrow-nudge" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 2b. CLIENT-SIDE PIPELINE & 6 SUPPORTED RUNTIMES (More Home Details) ── */}
      <section
        aria-label="LearnShit Engine Pipeline and Supported Languages"
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '56px 24px 64px',
        }}
      >
        <ScrollReveal>
          <div
            style={{
              borderRadius: 22,
              border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
              background: isLight
                ? 'linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(247,246,243,0.64) 100%)'
                : 'linear-gradient(180deg, rgba(20,22,29,0.85) 0%, rgba(12,13,17,0.95) 100%)',
              backdropFilter: isLight ? 'blur(22px) saturate(165%)' : undefined,
              WebkitBackdropFilter: isLight ? 'blur(22px) saturate(165%)' : undefined,
              padding: '36px 32px',
              boxShadow: isLight
                ? '0 20px 50px rgba(15,23,42,0.06), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(15,23,42,0.07)'
                : '0 24px 60px rgba(0,0,0,0.34)',
            }}
          >
            {/* 3 Pipeline Guarantees */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 24,
                paddingBottom: 28,
                borderBottom: `1px solid ${borderCol}`,
              }}
            >
              {[
                {
                  icon: <GitBranch size={17} style={{ color: 'var(--accent)' }} />,
                  step: 'STAGE 01',
                  title: 'AST & Frame Instrumentation',
                  desc: 'Detects LeetCode-style classes, recursive functions, or full programs automatically and binds line-level hooks.',
                },
                {
                  icon: <ShieldCheck size={17} style={{ color: '#38A169' }} />,
                  step: 'STAGE 02',
                  title: '100% In-Browser Worker',
                  desc: 'Pyodide and JS Web Workers execute safely inside your browser tab—zero server queues, zero code leaves your device.',
                },
                {
                  icon: <Zap size={17} style={{ color: '#3d7bff' }} />,
                  step: 'STAGE 03',
                  title: 'Auto Data-Structure Detection',
                  desc: 'Automatically switches between Arrays, Trees, Graphs, Matrices, Hash Maps, Bitmasks, and Recursion Call Trees.',
                },
              ].map((item) => (
                <div key={item.step} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {item.icon}
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: '0.16em',
                        color: muteCol,
                      }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: 24,
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      color: inkCol,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: muteCol }}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* 6 Supported Runtimes Strip */}
            <div style={{ marginTop: 26 }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: muteCol,
                  }}
                >
                  SUPPORTED CLIENT RUNTIMES · CLICK TO LAUNCH PRESET
                </span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: 'var(--accent)' }}>
                  241+ verified language corpus fixtures
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                  gap: 10,
                }}
              >
                {RUNTIME_MATRIX.map((rt) => (
                  <button
                    key={rt.lang}
                    type="button"
                    className="ls-runtime-chip"
                    onClick={() => handleLaunchPreset(rt.presetId, rt.lang)}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
                      background: isLight ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.03)',
                      backdropFilter: isLight ? 'blur(12px)' : undefined,
                      WebkitBackdropFilter: isLight ? 'blur(12px)' : undefined,
                      boxShadow: isLight
                        ? '0 4px 14px rgba(15,23,42,0.04), 0 0 0 1px rgba(15,23,42,0.06)'
                        : 'none',
                      color: inkCol,
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 600, letterSpacing: '0.02em' }}>
                        {rt.name}
                      </span>
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: isLight && rt.accent === '#DEA584' ? '#C25E28' : rt.accent,
                          boxShadow: `0 0 8px ${isLight && rt.accent === '#DEA584' ? '#C25E28' : rt.accent}`,
                        }}
                      />
                    </div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: muteCol }}>{rt.engine}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── 3. THE ENGINE (Equiv. of "THE BENCH" + 9-Blade SVG Iris) ───────── */}
      <section
        aria-label="About the Execution Engine"
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          minHeight: '88vh',
          padding: '72px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: 52,
        }}
      >
        <ScrollReveal>
          <div>
            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: 12,
              }}
            >
              BUILT FOR CLARITY
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(52px, 6.4vw, 102px)',
                fontWeight: 600,
                lineHeight: 0.89,
                textTransform: 'uppercase',
                letterSpacing: '0.01em',
                color: inkCol,
              }}
            >
              WRITE.
              <br />
              TRACE.
              <br />
              MASTER.
            </h2>
            <p
              style={{
                marginTop: 24,
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                lineHeight: 1.68,
                color: muteCol,
                maxWidth: '48ch',
              }}
            >
              Built for students and engineers tired of tracing linked lists and recursion trees on scrap paper. Every step in LearnShit maps straight back to the exact line, stack frame, and structure in your code.
            </p>

            {/* Count-Up Engineering Stats */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, marginTop: 36 }}>
              <CountUpStat target={241} suffix="+" label="Verified Code Fixtures" isLight={isLight} />
              <CountUpStat target={6} label="Supported Languages" isLight={isLight} />
              <CountUpStat target={26} label="Algorithm Playgrounds" isLight={isLight} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 36 }}>
              <button
                type="button"
                className="ls-pill-btn"
                onClick={() => navigate('/resources?tab=sheets')}
                style={{
                  padding: '13px 24px',
                  borderRadius: 999,
                  border: 'none',
                  background: 'var(--accent)',
                  color: '#FFFFFF',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12.5,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: '0 8px 24px rgba(var(--accent-rgb),0.32)',
                }}
              >
                <Sparkles size={14} />
                <span>Explore DSA Sheet</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <ApertureIrisVisual isLight={isLight} />
        </ScrollReveal>
      </section>

      {/* ── 4. PLATFORM SUITE INDEX (3-Column Catalog) ────────────────────── */}
      <section
        aria-label="Complete LearnShit Platform Index"
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '80px 24px',
          borderTop: `1px solid ${borderCol}`,
        }}
      >
        <ScrollReveal>
          <div style={{ marginBottom: 46 }}>
            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: 8,
              }}
            >
              PLATFORM SUITE
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(46px, 5.6vw, 88px)',
                fontWeight: 600,
                lineHeight: 0.9,
                textTransform: 'uppercase',
                color: inkCol,
              }}
            >
              EVERYTHING INSIDE LEARNSHIT
            </h2>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 28,
          }}
        >
          {columns.map((col, colIdx) => {
            const artifactsInCol = CSE_ARTIFACTS.filter((a) => a.column === col.colIdx);
            const extrasInCol = CATALOG_EXTRA_ROWS.filter((r) => r.column === col.colIdx);
            return (
              <ScrollReveal key={col.title} delayMs={colIdx * 90}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11.5,
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      color: muteCol,
                      paddingBottom: 12,
                      borderBottom: `1px solid ${borderCol}`,
                    }}
                  >
                    {col.title}
                  </div>

                  {artifactsInCol.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() =>
                        setDrawerArtifact({
                          item: art,
                          index: Math.max(0, CSE_ARTIFACTS.findIndex((x) => x.id === art.id)),
                        })
                      }
                      className="cse-catalog-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '13px 10px',
                        borderRadius: 14,
                        border: 'none',
                        borderBottom: `1px solid ${borderCol}`,
                        background: 'transparent',
                        color: inkCol,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s',
                      }}
                    >
                      <div
                        className="cse-catalog-thumb"
                        style={{
                          width: 68,
                          height: 68,
                          borderRadius: '50%',
                          background: isLight ? 'rgba(255, 255, 255, 0.85)' : '#14161c',
                          backdropFilter: isLight ? 'blur(12px)' : undefined,
                          border: `1px solid ${isLight ? 'rgba(255,255,255,0.92)' : borderCol}`,
                          boxShadow: isLight
                            ? '0 6px 16px rgba(15,23,42,0.06), 0 0 0 1px rgba(15,23,42,0.06)'
                            : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          overflow: 'visible',
                          padding: 6,
                          transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        }}
                      >
                        {renderArtifactSvg(art.id, art.accent, false, isLight)}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 600, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                          {art.name}
                        </div>
                        <div style={{ fontSize: 12.5, color: muteCol }}>
                          {art.type} · {art.yearOrBadge}
                        </div>
                      </div>
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: isLight ? 'rgba(37, 99, 235, 0.1)' : 'rgba(61, 123, 255, 0.14)',
                          color: isLight ? '#1D4ED8' : '#7aa4ff',
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: 10.5,
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Inspect
                      </span>
                    </button>
                  ))}

                  {extrasInCol.map((row) => (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => navigate(row.route)}
                      className="cse-catalog-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: '15px 10px',
                        borderRadius: 14,
                        border: 'none',
                        borderBottom: `1px solid ${borderCol}`,
                        background: 'transparent',
                        color: inkCol,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s',
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 600, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                          {row.name}
                        </div>
                        <div style={{ fontSize: 12.5, color: muteCol }}>{row.meta}</div>
                      </div>
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: 999,
                          background:
                            row.badgeTone === 'accent'
                              ? isLight
                                ? 'rgba(var(--accent-rgb),0.11)'
                                : 'rgba(var(--accent-rgb),0.14)'
                              : row.badgeTone === 'amber'
                                ? isLight
                                  ? 'rgba(217,119,6,0.12)'
                                  : 'rgba(229,169,60,0.14)'
                                : isLight
                                  ? 'rgba(37,99,235,0.1)'
                                  : 'rgba(61,123,255,0.14)',
                          color:
                            row.badgeTone === 'accent'
                              ? isLight
                                ? '#B83923'
                                : 'var(--accent)'
                              : row.badgeTone === 'amber'
                                ? isLight
                                  ? '#3A4556'
                                  : '#E5A93C'
                                : isLight
                                  ? '#1D4ED8'
                                  : '#7aa4ff',
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: 10.5,
                          fontWeight: 600,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          flexShrink: 0,
                        }}
                      >
                        {row.badge}
                      </span>
                    </button>
                  ))}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── 5. INTERACTIVE QUICK LAUNCHER (Equiv. of "VISIT") ─────────────── */}
      <section
        aria-label="Start a Live Session"
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '80px 24px 96px',
          borderTop: `1px solid ${borderCol}`,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          alignItems: 'center',
          gap: 52,
        }}
      >
        <ScrollReveal>
          <div>
            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: 12,
              }}
            >
              JUMP STRAIGHT IN
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(46px, 5.6vw, 88px)',
                fontWeight: 600,
                lineHeight: 0.9,
                textTransform: 'uppercase',
                color: inkCol,
              }}
            >
              RUN YOUR
              <br />
              FIRST TRACE.
            </h2>
            <p style={{ marginTop: 20, fontSize: 16, lineHeight: 1.65, color: muteCol, maxWidth: '44ch' }}>
              No sign-ups, no paywalls, no remote judge wait times. Pick a language and starter problem—or head straight to our 26 playgrounds, DSA sheets, and CS textbook vault.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
              <button
                type="button"
                className="ls-pill-btn"
                onClick={() => navigate('/books')}
                style={{
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
                  background: isLight ? 'rgba(255,255,255,0.68)' : 'transparent',
                  backdropFilter: isLight ? 'blur(14px) saturate(150%)' : undefined,
                  WebkitBackdropFilter: isLight ? 'blur(14px) saturate(150%)' : undefined,
                  boxShadow: isLight ? '0 4px 14px rgba(15,23,42,0.05), 0 0 0 1px rgba(15,23,42,0.07)' : 'none',
                  color: inkCol,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <BookOpen size={13} />
                <span>CS Book Vault</span>
              </button>
              <button
                type="button"
                className="ls-pill-btn"
                onClick={() => navigate('/resources?tab=sheets')}
                style={{
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
                  background: isLight ? 'rgba(255,255,255,0.68)' : 'transparent',
                  backdropFilter: isLight ? 'blur(14px) saturate(150%)' : undefined,
                  WebkitBackdropFilter: isLight ? 'blur(14px) saturate(150%)' : undefined,
                  boxShadow: isLight ? '0 4px 14px rgba(15,23,42,0.05), 0 0 0 1px rgba(15,23,42,0.07)' : 'none',
                  color: inkCol,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Sparkles size={13} />
                <span>Practice Sheets</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Form Card */}
        <ScrollReveal delayMs={100}>
          <form
            onSubmit={handleStarterSubmit}
            style={{
              background: cardBg,
              backdropFilter: isLight ? 'blur(22px) saturate(165%)' : undefined,
              WebkitBackdropFilter: isLight ? 'blur(22px) saturate(165%)' : undefined,
              border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : borderCol}`,
              borderRadius: 20,
              padding: 32,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              boxShadow: isLight
                ? '0 22px 54px rgba(15,23,42,0.07), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(15,23,42,0.07)'
                : '0 24px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            <div>
              <label
                htmlFor="home-workspace-select"
                style={{
                  display: 'block',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: muteCol,
                  marginBottom: 7,
                }}
              >
                Workspace Route
              </label>
              <select
                id="home-workspace-select"
                value={starterTarget}
                onChange={(e) => setStarterTarget(e.target.value as 'visualizer' | 'playgrounds')}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 10,
                  border: `1px solid ${borderCol}`,
                  background: isLight ? 'rgba(246, 247, 251, 0.85)' : '#0b0c0e',
                  color: inkCol,
                  colorScheme: isLight ? 'light' : 'dark',
                  fontSize: 14.5,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <option value="visualizer">Code Execution Visualizer (/visualizer)</option>
                <option value="playgrounds">26 Playground Studios (/playgrounds)</option>
              </select>
            </div>

            {starterTarget === 'visualizer' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label
                    htmlFor="home-lang-select"
                    style={{
                      display: 'block',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: muteCol,
                      marginBottom: 7,
                    }}
                  >
                    Language
                  </label>
                  <select
                    id="home-lang-select"
                    value={starterLang}
                    onChange={(e) => setStarterLang(e.target.value as SupportedLanguage)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 10,
                      border: `1px solid ${borderCol}`,
                      background: isLight ? 'rgba(246, 247, 251, 0.85)' : '#0b0c0e',
                      color: inkCol,
                      colorScheme: isLight ? 'light' : 'dark',
                      fontSize: 14.5,
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                    <option value="cpp">C++</option>
                    <option value="java">Java</option>
                    <option value="go">Go</option>
                    <option value="rust">Rust</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="home-preset-select"
                    style={{
                      display: 'block',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: muteCol,
                      marginBottom: 7,
                    }}
                  >
                    Starter Algorithm
                  </label>
                  <select
                    id="home-preset-select"
                    value={starterPreset}
                    onChange={(e) => setStarterPreset(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 10,
                      border: `1px solid ${borderCol}`,
                      background: isLight ? 'rgba(246, 247, 251, 0.85)' : '#0b0c0e',
                      color: inkCol,
                      colorScheme: isLight ? 'light' : 'dark',
                      fontSize: 14.5,
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    <option value="two-sum">Two Sum</option>
                    <option value="bubble-sort">Bubble Sort</option>
                    <option value="quick-sort">Quick Sort</option>
                    <option value="binary-search">Binary Search</option>
                    <option value="bst-search">BST Search</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={launchState === 'launching'}
              className="ls-pill-btn"
              style={{
                marginTop: 6,
                padding: '14px 22px',
                borderRadius: 999,
                border: 'none',
                background: 'var(--accent)',
                color: '#FFFFFF',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: '0 8px 24px rgba(var(--accent-rgb),0.3)',
              }}
            >
              {launchState === 'launching' ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Initializing Workspace…</span>
                </>
              ) : launchState === 'done' ? (
                <>
                  <Check size={15} />
                  <span>Workspace Ready</span>
                </>
              ) : (
                <>
                  <span>Launch {starterTarget === 'visualizer' ? 'Visualizer' : 'Playgrounds'}</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </ScrollReveal>
      </section>

      {/* ── 6. Monumental Editorial Wordmark Banner ───────────────────────── */}
      <ScrollReveal>
        <div
          aria-hidden="true"
          style={{
            overflow: 'hidden',
            padding: '20px 24px 16px',
            borderTop: `1px solid ${borderCol}`,
            textAlign: 'center',
          }}
        >
          <svg
            viewBox="0 0 1200 164"
            style={{
              width: '100%',
              maxWidth: 1320,
              height: 'auto',
              display: 'block',
              margin: '0 auto',
              userSelect: 'none',
            }}
          >
            <defs>
              <linearGradient
                id={`ls-wordmark-grad-${isLight ? 'light' : 'dark'}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor={isLight ? '#0F172A' : '#f4f5f7'} stopOpacity={isLight ? 0.92 : 0.98} />
                <stop offset="48%" stopColor={isLight ? '#0F172A' : '#f4f5f7'} stopOpacity={isLight ? 0.7 : 0.76} />
                <stop offset="72%" stopColor={isLight ? '#0F172A' : '#9ca3af'} stopOpacity={isLight ? 0.14 : 0.16} />
                <stop offset="100%" stopColor={isLight ? '#0F172A' : '#9ca3af'} stopOpacity={isLight ? 0.025 : 0.035} />
              </linearGradient>
            </defs>
            <text
              x="600"
              y="142"
              textAnchor="middle"
              fill={`url(#ls-wordmark-grad-${isLight ? 'light' : 'dark'})`}
              fontFamily="Barlow Condensed, Oswald, sans-serif"
              fontWeight="700"
              fontSize="184"
              letterSpacing="4"
            >
              LEARNSHIT.XYZ
            </text>
          </svg>
        </div>
      </ScrollReveal>

      {/* Right-Side Detail Drawer */}
      <CseDetailDrawer
        key={drawerArtifact?.item.id ?? 'closed'}
        artifact={drawerArtifact?.item ?? null}
        activeIndex={drawerArtifact?.index ?? 0}
        total={CSE_ARTIFACTS.length}
        isLight={isLight}
        onClose={() => setDrawerArtifact(null)}
        onLaunchPreset={handleLaunchPreset}
      />

      <style>{`
        .ls-lux-card {
          transition: transform 0.36s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.36s ease, border-color 0.28s ease;
        }
        .ls-lux-card:hover {
          transform: translateY(-5px);
        }
        .ls-lux-card:hover .ls-arrow-nudge {
          transform: translateX(4px);
        }
        .ls-arrow-nudge {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ls-runtime-chip {
          transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background 0.2s ease;
        }
        .ls-runtime-chip:hover {
          transform: translateY(-3px);
          border-color: rgba(var(--accent-rgb), 0.55) !important;
        }
        .ls-pill-btn {
          transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
        }
        .ls-pill-btn:hover {
          transform: translateY(-2px);
        }
        .cse-catalog-row:hover {
          transform: translateX(8px);
          background: ${isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(61, 123, 255, 0.08)'} !important;
          box-shadow: ${isLight ? '0 8px 24px rgba(15, 23, 42, 0.05)' : 'none'};
        }
        .cse-catalog-row:hover .cse-catalog-thumb {
          transform: scale(1.16) rotate(-8deg);
        }
      `}</style>
    </div>
  );
};
