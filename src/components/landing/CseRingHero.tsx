import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, Code2, Layers } from 'lucide-react';
import { CSE_ARTIFACTS, renderArtifactSvg, type CseArtifact } from './CseRingData';
import { navigate } from '../../utils/router';
import type { SupportedLanguage } from '../../engine/TraceTypes';

export interface CseRingHeroProps {
  isLight: boolean;
  onSelectArtifactDrawer: (item: CseArtifact, index: number) => void;
  onLaunchPreset?: (presetId: string, lang: SupportedLanguage) => void;
}

const STEP_DEG = 24;
const SCROLL_SPAN_STEPS = 3;
const COUNT = CSE_ARTIFACTS.length;

function normalizeIndex(n: number): number {
  return ((n % COUNT) + COUNT) % COUNT;
}

const OUTER_RING_TEXT =
  'LEARNSHIT.XYZ  ·  IN-BROWSER CODE VISUALIZER  ·  PYTHON · JAVASCRIPT · C++ · JAVA · GO · RUST  ·  ';
const INNER_SCALE_TEXT =
  'O(1)     O(log n)     O(n)     O(n log n)     O(n²)     O(2ⁿ)     0x00     0x10     0x20     0x40     ';

export const CseRingHero: React.FC<CseRingHeroProps> = ({
  isLight,
  onSelectArtifactDrawer,
}) => {
  const [manualSteps, setManualSteps] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [displayAngle, setDisplayAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(() =>
    typeof window !== 'undefined' && typeof window.innerWidth === 'number' ? window.innerWidth : 1280,
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    lastX: number;
    lastT: number;
    vel: number;
    startAngle: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    lastX: 0,
    lastT: 0,
    vel: 0,
    startAngle: 0,
    moved: false,
  });

  const animRef = useRef<{ current: number; target: number; raf: number | null }>({
    current: 0,
    target: 0,
    raf: null,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const syncMotion = () => {
      if (mq) setReducedMotion(mq.matches);
    };

    const updateSize = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      } else if (typeof window.innerWidth === 'number') {
        setStageWidth(window.innerWidth);
      }
    };
    window.addEventListener('resize', updateSize, { passive: true });
    mq?.addEventListener?.('change', syncMotion);
    return () => {
      window.removeEventListener('resize', updateSize);
      mq?.removeEventListener?.('change', syncMotion);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return;

    let raf = 0;
    const measureScroll = () => {
      raf = 0;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / travel;
      const clamped = Math.min(1, Math.max(0, raw));
      scrollProgressRef.current = clamped;
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measureScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    measureScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const anim = animRef.current;
    const scrollSteps = reducedMotion ? 0 : scrollProgress * SCROLL_SPAN_STEPS;
    const targetDeg = -(manualSteps + scrollSteps) * STEP_DEG;
    anim.target = targetDeg;

    if (reducedMotion) {
      anim.current = targetDeg;
      return;
    }

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!dragRef.current.active) {
        const diff = anim.target - anim.current;
        if (Math.abs(diff) < 0.025) {
          anim.current = anim.target;
          setDisplayAngle(anim.target);
          anim.raf = null;
          return;
        }
        anim.current += diff * (1 - Math.exp(-9.5 * dt));
        setDisplayAngle(anim.current);
      }
      anim.raf = requestAnimationFrame(tick);
    };

    if (anim.raf === null) {
      anim.raf = requestAnimationFrame(tick);
    }

    return () => {
      if (anim.raf !== null) {
        cancelAnimationFrame(anim.raf);
        anim.raf = null;
      }
    };
  }, [manualSteps, scrollProgress, reducedMotion]);

  const effectiveAngle = reducedMotion ? -manualSteps * STEP_DEG : displayAngle;
  const activeIdx = normalizeIndex(Math.round(-effectiveAngle / STEP_DEG));
  const activeArtifact = CSE_ARTIFACTS[activeIdx];

  const stepBy = useCallback((delta: number) => {
    setManualSteps((s) => s + delta);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    const now = performance.now();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      lastT: now,
      vel: 0,
      startAngle: animRef.current.current,
      moved: false,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dxTotal = e.clientX - dragRef.current.startX;
    const dxStep = e.clientX - dragRef.current.lastX;
    const dtMs = Math.max(8, now - dragRef.current.lastT);
    dragRef.current.vel = (dxStep / dtMs) * 16;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastT = now;

    if (Math.abs(dxTotal) > 6) dragRef.current.moved = true;
    const nextAngle = dragRef.current.startAngle + dxTotal * 0.055;
    animRef.current.current = nextAngle;
    setDisplayAngle(nextAngle);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const projectedAngle = animRef.current.current + dragRef.current.vel * 0.35;
    const scrollSteps = reducedMotion ? 0 : scrollProgressRef.current * SCROLL_SPAN_STEPS;
    const totalSnapped = Math.round(-projectedAngle / STEP_DEG);
    setManualSteps(Math.round(totalSnapped - scrollSteps));
  };

  const isMobile = stageWidth < 760;
  // Spacious curved bezel tracks with taller hero dial stage
  const ringRadius = isMobile
    ? Math.max(400, Math.min(500, stageWidth * 1.05))
    : Math.max(660, Math.min(880, stageWidth * 0.6));
  const arcTopY = isMobile ? 26 : 32;
  const centerY = arcTopY + ringRadius;
  const ringDia = ringRadius * 2;
  // Concentric curved lines at offsets 14, 42, 72 -> text centered at midpoints 28 and 57
  const rOuterPath = ringRadius - 28;
  const rInnerPath = ringRadius - 57;

  const inkCol = isLight ? '#0F172A' : '#F4F5F7';
  const muteCol = isLight ? '#475569' : '#9AA3B2';
  const accentLabelInk = !isLight
    ? activeArtifact.accent
    : activeArtifact.id === 'recursion-tree'
      ? '#3A4556'
      : activeArtifact.id === 'hash-table'
        ? '#0284C7'
        : activeArtifact.accent === '#3d7bff'
          ? '#1D4ED8'
          : activeArtifact.accent;

  return (
    <section
      ref={runwayRef}
      aria-label="LearnShit Interactive Code Visualizer & Kernel Dial Hero"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      style={{
        position: 'relative',
        height: reducedMotion ? 'auto' : isMobile ? '160vh' : '200vh',
        outline: 'none',
      }}
    >
      <style>{`
        .ls-hero-cta-primary {
          transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.26s ease, background 0.2s ease;
        }
        .ls-hero-cta-primary:hover {
          transform: translateY(-2px);
          background: var(--accent-hover) !important;
          box-shadow: 0 14px 34px rgba(var(--accent-rgb), 0.42), inset 0 1px 0 rgba(255,255,255,0.28) !important;
        }
        .ls-hero-cta-secondary {
          transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.26s ease;
        }
        .ls-hero-cta-secondary:hover {
          transform: translateY(-2px);
          border-color: rgba(61, 123, 255, 0.65) !important;
          box-shadow: 0 10px 26px rgba(61, 123, 255, 0.16) !important;
        }
        .ls-dial-puck {
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.24s ease, box-shadow 0.24s ease;
        }
        .ls-dial-puck:hover {
          transform: scale(1.04);
        }
        @media (max-width: 860px) {
          .ls-hero-editorial-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
            align-items: start !important;
          }
        }
      `}</style>

      {/* Sticky 100vh Frame */}
      <div
        style={{
          position: reducedMotion ? 'relative' : 'sticky',
          top: 0,
          height: reducedMotion ? 'auto' : '100vh',
          paddingTop: isMobile ? 74 : 68,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: isLight
            ? `radial-gradient(circle at 18% 18%, rgba(var(--accent-rgb), 0.08) 0%, transparent 42%), radial-gradient(circle at 84% 24%, rgba(90, 80, 60, 0.06) 0%, transparent 46%), radial-gradient(ellipse 85% 44% at 50% 80%, ${activeArtifact.accent}18 0%, #F4F5F7 70%)`
            : `radial-gradient(ellipse 82% 46% at 50% 82%, rgba(44, 96, 198, 0.18) 0%, #090b10 62%, #050608 100%)`,
          transition: 'background 0.55s ease',
        }}
      >
        {/* Subtle Architectural Studio Grid (Upper Area Only) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(${isLight ? 'rgba(16,18,22,0.08)' : 'rgba(255,255,255,0.06)'} 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 52%, transparent 78%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 52%, transparent 78%)',
            pointerEvents: 'none',
          }}
        />

        {/* ── 1. Compact Architectural 2-Column Editorial Header ─────────────── */}
        <div
          style={{
            position: 'relative',
            zIndex: 12,
            maxWidth: 1320,
            width: '100%',
            margin: '0 auto',
            padding: isMobile ? '28px 20px 12px' : 'clamp(54px, 7.2vh, 78px) 24px 12px',
          }}
        >
          <div
            className="ls-hero-editorial-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.18fr) minmax(0, 0.82fr)',
              gap: 'clamp(20px, 4vw, 56px)',
              alignItems: 'end',
            }}
          >
            {/* Left Column: Clean Index + Sharp Editorial Headline */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 10,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                }}
              >
                <span style={{ width: 18, height: 1.5, background: 'var(--accent)', display: 'inline-block' }} />
                <span>LEARNSHIT · 6 LANGUAGES · ZERO SETUP</span>
              </div>

              <h1
                style={{
                  margin: 0,
                  fontFamily: "'Barlow Condensed', 'Oswald', sans-serif",
                  fontSize: 'clamp(40px, 4.4vw, 62px)',
                  fontWeight: 700,
                  lineHeight: 0.92,
                  letterSpacing: '0.012em',
                  textTransform: 'uppercase',
                  color: inkCol,
                }}
              >
                STOP GUESSING WHAT YOUR CODE{' '}
                <span
                  style={{
                    fontFamily: "'Newsreader', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                    textTransform: 'none',
                    letterSpacing: '-0.024em',
                    color: 'var(--accent)',
                  }}
                >
                  actually does.
                </span>
              </h1>
            </div>

            {/* Right Column: Concise Copy + Distinct Workspace Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(14.5px, 1.02vw, 16.5px)',
                  lineHeight: 1.56,
                  color: muteCol,
                  maxWidth: '46ch',
                }}
              >
                Step through Python, JavaScript, C++, Java, Go, or Rust in your browser—watching pointers, call stacks, and data structures mutate live.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  id="hero-open-visualizer"
                  className="ls-hero-cta-primary"
                  onClick={() => navigate('/visualizer')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 22px',
                    borderRadius: 999,
                    border: 'none',
                    background: 'var(--accent)',
                    color: '#FFFFFF',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: isLight
                      ? '0 8px 22px rgba(var(--accent-rgb), 0.28)'
                      : '0 10px 28px rgba(var(--accent-rgb), 0.36)',
                  }}
                >
                  <Code2 size={15} />
                  <span>Open Visualizer</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  type="button"
                  id="hero-open-playgrounds"
                  className="ls-hero-cta-secondary"
                  onClick={() => navigate('/playgrounds')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 20px',
                    borderRadius: 12,
                    border: `1px solid ${isLight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.18)'}`,
                    background: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(16px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(16px) saturate(160%)',
                    boxShadow: isLight
                      ? '0 6px 20px rgba(15,23,42,0.06), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(15,23,42,0.08)'
                      : 'none',
                    color: inkCol,
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Layers size={14} style={{ color: isLight ? '#1D4ED8' : '#3d7bff' }} />
                  <span>26 Playgrounds</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. Sculpted Rotating Optical Dial Stage ─────────────────────── */}
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            position: 'relative',
            flex: '0 0 auto',
            height: isMobile ? 310 : 'clamp(340px, 43vh, 392px)',
            width: '100%',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            touchAction: 'pan-y',
            overflow: 'visible',
          }}
        >
          {/* Ambient Rim Halo Behind Lens Crest */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: arcTopY - 26,
              transform: 'translateX(-50%)',
              width: 'min(92vw, 960px)',
              height: 150,
              borderRadius: '50%',
              background: isLight
                ? `radial-gradient(ellipse at center, ${activeArtifact.accent}1a 0%, transparent 70%)`
                : `radial-gradient(ellipse at center, ${activeArtifact.accent}30 0%, rgba(45,100,205,0.14) 50%, transparent 74%)`,
              filter: 'blur(26px)',
              transition: 'background 0.45s ease',
              pointerEvents: 'none',
            }}
          />

          {/* 12-o'clock Alignment Index Marker Above Crest */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: arcTopY - 26,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 18,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.16em',
                color: accentLabelInk,
                textTransform: 'uppercase',
              }}
            >
              {activeArtifact.shortName} · {activeArtifact.yearOrBadge}
            </span>
            <div
              style={{
                width: 2,
                height: 12,
                borderRadius: 2,
                background: activeArtifact.accent,
                boxShadow: `0 0 10px ${activeArtifact.accent}`,
              }}
            />
          </div>

          {/* Rotating Dial Barrel: Frosted Pearl Glass (Light) / Anodized Obsidian (Dark) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: centerY,
              width: ringDia,
              height: ringDia,
              marginLeft: -ringRadius,
              marginTop: -ringRadius,
              borderRadius: '50%',
              backgroundColor: isLight ? 'rgba(241, 245, 252, 0.88)' : '#0A0B0F',
              backgroundImage: isLight
                ? [
                  'repeating-radial-gradient(circle at 50% 50%, rgba(15,23,42,0.018) 0px, rgba(15,23,42,0.018) 1px, transparent 1px, transparent 3px)',
                  'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(247,246,243,0.9) 68%, rgba(232,238,248,0.92) 86%, rgba(220,228,242,0.96) 100%)',
                ].join(',')
                : [
                  'repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.024) 0px, rgba(255,255,255,0.024) 1px, transparent 1px, transparent 3px)',
                  'radial-gradient(circle at 50% 50%, #090A0E 0%, #0E1016 74%, #1A1E27 89%, #0D0F14 100%)',
                ].join(','),
              backdropFilter: isLight ? 'blur(20px) saturate(150%)' : undefined,
              WebkitBackdropFilter: isLight ? 'blur(20px) saturate(150%)' : undefined,
              border: isLight ? '1.8px solid rgba(15, 23, 42, 0.16)' : '1.5px solid rgba(190, 212, 248, 0.24)',
              boxShadow: isLight
                ? `0 -20px 60px rgba(15, 23, 42, 0.08), 0 -4px 32px ${activeArtifact.accent}1f, inset 0 2px 24px rgba(255,255,255,0.95)`
                : `0 -28px 96px rgba(0, 0, 0, 0.94), 0 -4px 40px ${activeArtifact.accent}24, inset 0 2px 24px rgba(255,255,255,0.1)`,
              transform: `rotate(${effectiveAngle}deg)`,
              pointerEvents: 'none',
            }}
          >
            {/* Outer Precision Bezel SVG Inscriptions — Generous Track Spacing + Centered Text */}
            <svg
              viewBox={`0 0 ${ringDia} ${ringDia}`}
              width={ringDia}
              height={ringDia}
              style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
            >
              <defs>
                <path
                  id="ls-ring-outer-text-path"
                  d={`M ${ringRadius}, ${ringRadius - rOuterPath} a ${rOuterPath},${rOuterPath} 0 1,1 -0.01,0`}
                />
                <path
                  id="ls-ring-inner-text-path"
                  d={`M ${ringRadius}, ${ringRadius - rInnerPath} a ${rInnerPath},${rInnerPath} 0 1,1 -0.01,0`}
                />
              </defs>

              <circle
                cx={ringRadius}
                cy={ringRadius}
                r={ringRadius - 14}
                fill="none"
                stroke={isLight ? 'rgba(15,23,42,0.15)' : 'rgba(255,255,255,0.16)'}
                strokeWidth="1"
              />
              <circle
                cx={ringRadius}
                cy={ringRadius}
                r={ringRadius - 42}
                fill="none"
                stroke={isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.12)'}
                strokeWidth="1"
              />
              <circle
                cx={ringRadius}
                cy={ringRadius}
                r={ringRadius - 72}
                fill="none"
                stroke={isLight ? `${activeArtifact.accent}66` : `${activeArtifact.accent}48`}
                strokeWidth="1"
              />

              <text
                fill={isLight ? 'rgba(15, 23, 42, 0.68)' : 'rgba(232, 238, 248, 0.44)'}
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="0.22em"
                dominantBaseline="central"
                fontFamily="IBM Plex Mono, monospace"
              >
                <textPath href="#ls-ring-outer-text-path" startOffset="0%">
                  {OUTER_RING_TEXT.repeat(8)}
                </textPath>
              </text>

              <text
                fill={isLight ? 'rgba(37, 99, 235, 0.85)' : 'rgba(130, 174, 240, 0.74)'}
                fontSize="9"
                fontWeight="600"
                letterSpacing="0.14em"
                dominantBaseline="central"
                fontFamily="IBM Plex Mono, monospace"
              >
                <textPath href="#ls-ring-inner-text-path" startOffset="0%">
                  {INNER_SCALE_TEXT.repeat(8)}
                </textPath>
              </text>
            </svg>

            {/* 144 Knurled Machined Ticks Along Outer Perimeter */}
            {Array.from({ length: 144 }).map((_, i) => {
              const deg = (i / 144) * 360;
              const isMajor = i % 4 === 0;
              const isCardinal = i % 12 === 0;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 0,
                    width: isCardinal ? 1.8 : isMajor ? 1.4 : 1,
                    height: isCardinal ? 10 : isMajor ? 7 : 4,
                    marginLeft: -0.7,
                    background: isLight
                      ? isCardinal
                        ? 'var(--accent)'
                        : isMajor
                          ? 'rgba(15, 23, 42, 0.46)'
                          : 'rgba(15, 23, 42, 0.16)'
                      : isCardinal
                        ? 'var(--accent)'
                        : isMajor
                          ? 'rgba(235, 242, 255, 0.42)'
                          : 'rgba(255, 255, 255, 0.14)',
                    transformOrigin: `50% ${ringRadius}px`,
                    transform: `rotate(${deg}deg)`,
                  }}
                />
              );
            })}
          </div>

          {/* ── Tactile Optical Instruments Positioned Along the Ring Arc ── */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {CSE_ARTIFACTS.map((item, idx) => {
              const rawFloatSteps = -effectiveAngle / STEP_DEG;
              let relStep = ((idx - rawFloatSteps) % COUNT + COUNT) % COUNT;
              if (relStep > COUNT / 2) relStep -= COUNT;

              const thetaRad = (relStep * STEP_DEG * Math.PI) / 180;
              const trackRadius = ringRadius - (isMobile ? 116 : 148);
              const itemX = Math.sin(thetaRad) * trackRadius;
              const itemY = centerY - Math.cos(thetaRad) * trackRadius;
              const distFromCenter = Math.abs(relStep);
              const isActive = idx === activeIdx;

              // Display centerpiece and side shoulders cleanly inside the taller curved ring
              if (distFromCenter > 1.48) return null;

              const scale = Math.max(0.76, 1 - distFromCenter * 0.16);
              const opacity = Math.max(0, 1 - Math.max(0, distFromCenter - 0.92) * 1.75);

              return (
                <div
                  key={item.id}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: itemY,
                    transform: `translate(-50%, -50%) translateX(${itemX}px) rotate(${relStep * STEP_DEG * 0.72}deg) scale(${scale})`,
                    opacity,
                    zIndex: isActive ? 14 : 9 - Math.round(distFromCenter),
                    pointerEvents: 'auto',
                  }}
                >
                  <button
                    type="button"
                    className="ls-dial-puck"
                    title={isActive ? `Click to inspect ${item.name} or launch tracer` : `Rotate dial to ${item.name}`}
                    onClick={() => {
                      if (dragRef.current.moved) return;
                      if (isActive) {
                        onSelectArtifactDrawer(item, idx);
                      } else {
                        stepBy(Math.round(relStep));
                      }
                    }}
                    aria-label={isActive ? `Inspect ${item.name} schematic` : `Rotate dial to ${item.name}`}
                    style={{
                      width: isMobile ? 76 : 96,
                      height: isMobile ? 76 : 96,
                      borderRadius: '50%',
                      border: `2px solid ${
                        isActive ? item.accent : isLight ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.2)'
                      }`,
                      background: isLight
                        ? 'rgba(255, 255, 255, 0.84)'
                        : 'radial-gradient(circle at 35% 28%, #262B38 0%, #12151D 58%, #090B0F 100%)',
                      backdropFilter: isLight ? 'blur(14px) saturate(150%)' : undefined,
                      WebkitBackdropFilter: isLight ? 'blur(14px) saturate(150%)' : undefined,
                      boxShadow: isLight
                        ? isActive
                          ? `0 14px 32px rgba(15,23,42,0.12), 0 0 24px ${item.accent}2e, inset 0 1px 1px rgba(255,255,255,0.98)`
                          : '0 8px 20px rgba(15,23,42,0.08), inset 0 1px 1px rgba(255,255,255,0.92), 0 0 0 1px rgba(15,23,42,0.08)'
                        : isActive
                          ? `0 22px 52px rgba(0,0,0,0.8), 0 0 36px ${item.accent}42, inset 0 1px 1px rgba(255,255,255,0.24)`
                          : '0 12px 28px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      padding: 8,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Subtle Anti-Reflective Lens Glass Glint */}
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 4,
                        borderRadius: '50%',
                        background: isLight
                          ? 'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.14) 42%, transparent 62%)'
                          : 'linear-gradient(135deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.02) 38%, transparent 56%)',
                        border: `1px solid ${isLight ? 'rgba(16,18,22,0.08)' : 'rgba(255,255,255,0.08)'}`,
                        pointerEvents: 'none',
                      }}
                    />
                    {renderArtifactSvg(item.id, item.accent, false, isLight)}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Desktop Right-Edge Minimal Vertical Index Strip */}
          {!isMobile && (
            <div
              aria-label="Select featured structure"
              style={{
                position: 'absolute',
                right: 28,
                top: '46%',
                transform: 'translateY(-50%)',
                zIndex: 20,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {CSE_ARTIFACTS.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  aria-label={`Rotate to ${it.name}`}
                  onClick={() => {
                    let diff = i - activeIdx;
                    if (diff > COUNT / 2) diff -= COUNT;
                    if (diff < -COUNT / 2) diff += COUNT;
                    stepBy(diff);
                  }}
                  style={{
                    width: 6,
                    height: i === activeIdx ? 22 : 6,
                    borderRadius: 999,
                    border:
                      i === activeIdx
                        ? 'none'
                        : `1px solid ${isLight ? 'rgba(16,18,22,0.32)' : 'rgba(255,255,255,0.34)'}`,
                    background: i === activeIdx ? activeArtifact.accent : 'transparent',
                    cursor: 'pointer',
                    transition: 'height 0.24s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease',
                  }}
                />
              ))}
            </div>
          )}

          {/* Quiet Scroll/Drag Whisper Embedded on Dial */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 16,
              transform: 'translateX(-50%)',
              zIndex: 22,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9.5,
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: isLight ? 'rgba(16, 18, 22, 0.6)' : 'rgba(232, 238, 248, 0.56)',
              }}
            >
              {scrollProgress < 0.94 ? '← → SCROLL OR DRAG TO TURN THE RING' : 'CONTINUE DOWN TO LIVE SCANNER'}
            </span>
            <div
              style={{
                width: 54,
                height: 2,
                borderRadius: 999,
                background: isLight ? 'rgba(16,18,22,0.18)' : 'rgba(255,255,255,0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 999,
                  background: activeArtifact.accent,
                  transformOrigin: 'left center',
                  transform: `scaleX(${Math.max(0.08, scrollProgress)})`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
