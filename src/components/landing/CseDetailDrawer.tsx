import React, { useEffect } from 'react';
import { X, Play, Layers, Code2, ArrowRight } from 'lucide-react';
import { renderArtifactSvg, type CseArtifact } from './CseRingData';
import type { SupportedLanguage } from '../../engine/TraceTypes';
import { navigate } from '../../utils/router';

export interface CseDetailDrawerProps {
  artifact: CseArtifact | null;
  activeIndex: number;
  total: number;
  isLight: boolean;
  onClose: () => void;
  onLaunchPreset: (presetId: string, lang: SupportedLanguage) => void;
}

export const CseDetailDrawer: React.FC<CseDetailDrawerProps> = ({
  artifact,
  activeIndex,
  total,
  isLight,
  onClose,
  onLaunchPreset,
}) => {
  useEffect(() => {
    if (!artifact) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [artifact, onClose]);

  if (!artifact) return null;

  const panelBg = isLight ? 'rgba(248, 250, 253, 0.92)' : '#101216';
  const cardBg = isLight ? 'rgba(255, 255, 255, 0.72)' : '#161920';
  const inkCol = isLight ? '#0F172A' : '#eef0f3';
  const muteCol = isLight ? '#475569' : '#9ca3af';
  const borderCol = isLight ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.12)';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${artifact.name} details`}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 130,
        background: isLight ? 'rgba(16, 18, 22, 0.36)' : 'rgba(6, 7, 10, 0.72)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(94vw, 480px)',
          height: '100%',
          background: panelBg,
          backdropFilter: 'blur(24px) saturate(160%)',
          WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          color: inkCol,
          borderLeft: `1px solid ${borderCol}`,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          boxShadow: '-24px 0 64px rgba(0,0,0,0.45)',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 22px',
            borderBottom: `1px solid ${borderCol}`,
            position: 'sticky',
            top: 0,
            background: panelBg,
            zIndex: 5,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                color: artifact.accent,
              }}
            >
              0{activeIndex + 1} / 0{total}
            </span>
            <span style={{ color: muteCol, fontSize: 11 }}>·</span>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: muteCol,
              }}
            >
              {artifact.type}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close schematic drawer"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: `1px solid ${borderCol}`,
              background: cardBg,
              color: inkCol,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Visual Stage */}
        <div
          style={{
            margin: '20px 22px 0',
            padding: 24,
            borderRadius: 16,
            background: isLight
              ? 'radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EAEFF8 92%)'
              : 'radial-gradient(circle at 50% 45%, #1c202a 0%, #0d0f14 90%)',
            border: `1px solid ${artifact.accent}44`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          {renderArtifactSvg(artifact.id, artifact.accent, true, isLight)}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
            {artifact.accessories.map((acc) => (
              <span
                key={acc.label}
                style={{
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: isLight ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${artifact.accent}44`,
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 10.5,
                  color: inkCol,
                }}
              >
                {acc.label} · <span style={{ color: isLight ? '#B83923' : artifact.accent }}>{acc.sub}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 18, flex: 1 }}>
          <div>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Barlow Condensed', 'Oswald', sans-serif",
                fontSize: 34,
                fontWeight: 600,
                textTransform: 'uppercase',
                lineHeight: 0.96,
              }}
            >
              {artifact.name}
            </h2>
            <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: muteCol }}>
              {artifact.description}
            </p>
          </div>

          {/* Specs Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {artifact.specs.map((spec) => (
              <div
                key={spec.label}
                style={{
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: cardBg,
                  border: `1px solid ${borderCol}`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: muteCol,
                  }}
                >
                  {spec.label}
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 13,
                    fontWeight: 600,
                    color: inkCol,
                  }}
                >
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          {/* Code Snippet */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 6,
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10.5,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: muteCol,
              }}
            >
              <Code2 size={12} style={{ color: artifact.accent }} />
              <span>Reference Kernel ({artifact.defaultLang})</span>
            </div>
            <pre
              style={{
                margin: 0,
                padding: 14,
                borderRadius: 10,
                background: isLight ? '#FFFFFF' : '#090a0d',
                color: isLight ? '#181B22' : '#eef0f3',
                fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
                fontSize: 11.5,
                lineHeight: 1.55,
                overflowX: 'auto',
                border: `1px solid ${borderCol}`,
              }}
            >
              {artifact.codePreview}
            </pre>
          </div>
        </div>

        {/* Footer CTAs */}
        <div
          style={{
            padding: '16px 22px',
            borderTop: `1px solid ${borderCol}`,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            background: panelBg,
          }}
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              onLaunchPreset(artifact.presetId, artifact.defaultLang);
            }}
            style={{
              flex: 1,
              minWidth: 180,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '11px 16px',
              borderRadius: 999,
              border: 'none',
              background: 'var(--accent)',
              color: '#FFFFFF',
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Play size={13} fill="#FFFFFF" />
            <span>Trace in /visualizer</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/playgrounds');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '11px 16px',
              borderRadius: 999,
              border: `1px solid ${borderCol}`,
              background: cardBg,
              color: inkCol,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Layers size={14} style={{ color: isLight ? '#1D4ED8' : '#3d7bff' }} />
            <span>Playgrounds</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </aside>
    </div>
  );
};
