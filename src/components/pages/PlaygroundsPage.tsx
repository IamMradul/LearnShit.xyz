import React, { useState, useRef, useEffect } from 'react';
import { GallerySection } from '../gallery/GallerySection';
import { Breadcrumbs } from '../seo/Breadcrumbs';
import { MainLayout } from '../layout/MainLayout';
import type { VisuAlgoItem } from '../gallery/visuAlgoData';
import { navigate } from '../../utils/router';
import { Sparkles, Terminal, BookOpen, Layers, Library, X, Maximize2 } from 'lucide-react';

export const PlaygroundsPage: React.FC = () => {
  const [inlineItem, setInlineItem] = useState<VisuAlgoItem | null>(null);
  const studioRef = useRef<HTMLDivElement>(null);

  const handleVisualizeInPlace = (item: VisuAlgoItem) => {
    setInlineItem(item);
  };

  useEffect(() => {
    if (!inlineItem) return;
    const timer = setTimeout(() => {
      studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
    return () => clearTimeout(timer);
  }, [inlineItem]);

  return (
    <main
      id="main-content"
      style={{
        paddingTop: 80,
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <div
        style={{
          maxWidth: 1540,
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Playgrounds', url: '/playgrounds' },
          ]}
        />

        <header style={{ marginBottom: 28 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 12px',
              borderRadius: 20,
              background: 'rgba(var(--accent-rgb), 0.12)',
              border: '1px solid rgba(var(--accent-rgb), 0.3)',
              color: 'var(--accent)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>Interactive Data Structure Lab</span>
          </div>

          <h1
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              letterSpacing: '0.02em',
              lineHeight: 1.15,
              margin: '0 0 12px 0',
              color: 'var(--text-primary)',
            }}
          >
            Interactive Algorithm Playgrounds &amp; Visualizations
          </h1>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
              maxWidth: 820,
              margin: 0,
            }}
          >
            Explore, customize, and simulate fundamental algorithms and data structures in real time.
            Click <strong>Visualize</strong> on any studio card below to pop open an interactive execution canvas right at the top of this page.
          </p>

          <nav
            aria-label="Related tools"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 20,
            }}
          >
            <a
              href="/visualizer"
              onClick={(e) => {
                e.preventDefault();
                navigate('/visualizer');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 8,
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Terminal size={14} aria-hidden="true" />
              <span>Launch Full Code Visualizer</span>
            </a>
            <a
              href="/cheatsheet"
              onClick={(e) => {
                e.preventDefault();
                navigate('/cheatsheet');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 8,
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>Cheatsheet</span>
            </a>
            <a
              href="/resources?tab=sheets"
              onClick={(e) => {
                e.preventDefault();
                navigate('/resources?tab=sheets');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 8,
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Layers size={14} aria-hidden="true" />
              <span>Curated Practice Sheets</span>
            </a>
            <a
              href="/books"
              onClick={(e) => {
                e.preventDefault();
                navigate('/books');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 8,
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Library size={14} aria-hidden="true" />
              <span>CS Book Vault</span>
            </a>
          </nav>
        </header>

        {/* Inline Pop-Out Visualizer Panel at Top of /playgrounds */}
        {inlineItem && (
          <section
            ref={studioRef}
            id="playground-inline-visualizer"
            aria-label={`Inline Visualizer for ${inlineItem.title}`}
            className="animate-slide-up"
            style={{
              marginBottom: 36,
              borderRadius: 16,
              border: '1px solid rgba(var(--accent-rgb), 0.42)',
              background: 'var(--bg-secondary)',
              boxShadow: '0 20px 56px rgba(0, 0, 0, 0.24), 0 0 0 1px rgba(var(--accent-rgb), 0.14)',
              overflow: 'hidden',
              scrollMarginTop: 76,
            }}
          >
            {/* Studio Header Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '10px 16px',
                background: 'var(--bg-tertiary)',
                borderBottom: '1px solid var(--border)',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#38A169',
                    boxShadow: '0 0 8px #38A169',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--text-primary)',
                  }}
                >
                  {inlineItem.title}
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: 'rgba(var(--accent-rgb), 0.14)',
                    color: 'var(--accent)',
                    border: '1px solid rgba(var(--accent-rgb), 0.3)',
                    fontWeight: 600,
                  }}
                >
                  {inlineItem.complexity}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => navigate('/visualizer')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '5px 11px',
                    borderRadius: 6,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                    fontSize: 11.5,
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Maximize2 size={12} />
                  <span>Full Screen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInlineItem(null)}
                  aria-label="Close inline visualizer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '5px 10px',
                    borderRadius: 6,
                    background: 'rgba(var(--accent-rgb), 0.14)',
                    border: '1px solid rgba(var(--accent-rgb), 0.35)',
                    color: 'var(--accent)',
                    fontSize: 11.5,
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <X size={13} />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Embedded Live Visualizer Stage */}
            <div style={{ height: 'clamp(520px, 72vh, 720px)', width: '100%', position: 'relative' }}>
              <MainLayout />
            </div>
          </section>
        )}

        {/* Gallery visualization cards */}
        <section aria-label="Algorithm Playground Modules" style={{ paddingBottom: 60 }}>
          <GallerySection onVisualizeInPlace={handleVisualizeInPlace} />
        </section>
      </div>
    </main>
  );
};
