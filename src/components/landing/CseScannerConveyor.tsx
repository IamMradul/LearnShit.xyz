import React, { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { navigate } from '../../utils/router';

interface CseScannerConveyorProps {
  isLight: boolean;
}

interface ConveyorCardSpec {
  id: string;
  nav: [string, string, string];
  activeNavIdx: number;
  originalOps: number;
  distilledSteps: number;
  savedPct: number;
  url: string;
  codeHtml: string;
}

const PALETTE = ['#A8B4C4', '#8FA0B4', '#C0C9D6', '#7A8CA0', '#D5DCE6', '#E2E7EE', '#F0F3F7'];
const PALETTE_LIGHT = ['#2A3340', '#3A4556', '#4A5564', '#6E7E92', '#8FA0B4', '#A8B4C4', '#D5DCE6'];

const CONVEYOR_CARDS: ConveyorCardSpec[] = [
  {
    id: 'bst',
    nav: ['TREES', 'SEARCH', 'TRACE'],
    activeNavIdx: 1,
    originalOps: 70411,
    distilledSteps: 6140,
    savedPct: 91,
    url: 'learnshit.xyz/bst',
    codeHtml:
      '<h1>Binary Search Tree</h1>\n' +
      '<p>Ordered pointer branching across\n' +
      'subtrees with O(log n) average hops.</p>\n' +
      '<h2>Trace Steps</h2>\n' +
      '<ul>\n' +
      '  <li>node = 50 -> target 37 (go left)</li>\n' +
      '  <li>node = 25 -> target 37 (go right)</li>\n' +
      '  <li>node = 37 -> match at depth 2</li>\n' +
      '  <li>Aux space: O(1) iterative</li>\n' +
      '</ul>\n' +
      '<a href="/visualizer">Inspect BST</a>',
  },
  {
    id: 'sort',
    nav: ['SORTING', 'COMPLEXITY', 'SANDBOX'],
    activeNavIdx: 1,
    originalOps: 41208,
    distilledSteps: 4960,
    savedPct: 88,
    url: 'learnshit.xyz/quicksort',
    codeHtml:
      '<h1>Quick Sort — Partition</h1>\n' +
      '<p>In-place Lomuto partitioning splits\n' +
      'arrays around pivot[hi] recursively.</p>\n' +
      '<h2>Pivot — O(n log n) avg</h2>\n' +
      '<ul>\n' +
      '  <li>Pivot selected: arr[hi] = 32</li>\n' +
      '  <li>Swaps executed: 4 in-place</li>\n' +
      '  <li>Recursion depth: O(log n)</li>\n' +
      '  <li>Worst-case guard: median-of-3</li>\n' +
      '</ul>',
  },
  {
    id: 'graph',
    nav: ['GRAPHS', 'TRAVERSAL', 'QUEUE'],
    activeNavIdx: 0,
    originalOps: 98432,
    distilledSteps: 6300,
    savedPct: 94,
    url: 'learnshit.xyz/graphs/bfs',
    codeHtml:
      '<h1>Graph BFS Frontier</h1>\n' +
      '<p>Level-order wave expansion across\n' +
      'weighted and unweighted adjacency lists.</p>\n' +
      '<h2>Queue State</h2>\n' +
      '<ul>\n' +
      '  <li>popleft(): vertex A (dist = 0)</li>\n' +
      '  <li>enqueue: [B, C] · seen: {A, B, C}</li>\n' +
      '  <li>Guarantee: shortest hop path</li>\n' +
      '</ul>\n' +
      '<p>"Zero blind pointers."</p>',
  },
  {
    id: 'recursion',
    nav: ['STACK', 'CALL TREE', 'FRAMES'],
    activeNavIdx: 1,
    originalOps: 55870,
    distilledSteps: 8215,
    savedPct: 85,
    url: 'learnshit.xyz/recursion',
    codeHtml:
      '<article>\n' +
      '<h1>Recursion Call Tree</h1>\n' +
      '<p>Every stack frame push, local scope,\n' +
      'and return value traced as a DAG.</p>\n' +
      '<h2>Execution Frames</h2>\n' +
      '<ol>\n' +
      '  <li>push fib(4) -> fib(3) + fib(2)</li>\n' +
      '  <li>base case hit: fib(1) -> ret 1</li>\n' +
      '  <li>unwind call stack to root</li>\n' +
      '</ol>\n' +
      '</article>',
  },
  {
    id: 'dp',
    nav: ['ARRAYS', 'MEMO', 'GRID'],
    activeNavIdx: 1,
    originalOps: 63904,
    distilledSteps: 5512,
    savedPct: 91,
    url: 'learnshit.xyz/dp-matrix',
    codeHtml:
      '<h1>2D DP Transition Table</h1>\n' +
      '<p>Tabulated subproblem grid.</p>\n' +
      '<h2>Specification</h2>\n' +
      '<ul>\n' +
      '  <li>Recurrence: dp[r][c] = min(up, left)</li>\n' +
      '  <li>Time: O(R * C) · Space: O(C)</li>\n' +
      '  <li>Active cell: (2, 3) -> val 14</li>\n' +
      '</ul>\n' +
      '<a href="/playgrounds">Open Matrix Lab</a>',
  },
  {
    id: 'hash',
    nav: ['HASHING', 'BUCKETS', 'INDEX'],
    activeNavIdx: 1,
    originalOps: 47316,
    distilledSteps: 7602,
    savedPct: 84,
    url: 'learnshit.xyz/hash-map',
    codeHtml:
      '<h1>Hash Map &amp; Collisions</h1>\n' +
      '<p>Constant-time bucket indexing.</p>\n' +
      '<article><h2>hash(key) % cap</h2>\n' +
      '  <time>O(1) avg</time></article>\n' +
      '<article><h2>Load factor alpha &lt; 0.75</h2>\n' +
      '  <time>Rehash 2x</time></article>\n' +
      '<article><h2>Separate chaining</h2>\n' +
      '  <time>Linked node</time></article>',
  },
];

function hash32(a: number, b: number, c: number): number {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function posMod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function CardNav({ items, activeIdx, lightInk = false }: { items: [string, string, string]; activeIdx: number; lightInk?: boolean }) {
  const ink = lightInk ? '#121A2A' : '#FFFFFF';
  const pillBorder = lightInk ? 'rgba(18,26,42,0.35)' : 'rgba(255,255,255,0.6)';
  return (
    <div
      style={{
        position: 'absolute',
        left: '4.4cqw',
        right: '4.4cqw',
        top: '4cqw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: ink,
        zIndex: 3,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.3cqw' }}>
        <svg viewBox="0 0 54 42" style={{ width: '5.2cqw', height: '4.0cqw' }} fill="none" stroke={ink} strokeWidth="3.2" aria-hidden="true">
          <polygon points="4,38 20,7 36,38" />
          <polygon points="20,38 35,12 50,38" />
        </svg>
        <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '4.3cqw', letterSpacing: '-.03em' }}>
          LearnShit
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '3.2cqw', fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '1.32cqw', letterSpacing: '.14em', opacity: 0.88 }}>
        {items.map((label, idx) =>
          idx === activeIdx ? (
            <span
              key={label}
              style={{
                border: `1px solid ${pillBorder}`,
                borderRadius: '999px',
                padding: '.65cqw 1.5cqw',
                margin: '-.65cqw -1.5cqw',
              }}
            >
              {label}
            </span>
          ) : (
            <span key={label}>{label}</span>
          ),
        )}
      </div>
    </div>
  );
}

function renderCardVisual(card: ConveyorCardSpec) {
  switch (card.id) {
    case 'bst':
      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(110% 90% at 75% 25%, rgba(255,90,31,0.34) 0%, rgba(28,16,12,0.92) 55%, #0e1015 100%)',
            color: '#FFFFFF',
          }}
        >
          <CardNav items={card.nav} activeIdx={card.activeNavIdx} />
          {/* Tree Graphic */}
          <svg viewBox="0 0 400 180" style={{ position: 'absolute', left: '6cqw', right: '6cqw', top: '14cqw', width: '88cqw', height: '31cqw' }} aria-hidden="true">
            <line x1="200" y1="30" x2="120" y2="90" stroke="var(--accent)" strokeWidth="3" />
            <line x1="200" y1="30" x2="280" y2="90" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" />
            <line x1="120" y1="90" x2="75" y2="148" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" />
            <line x1="120" y1="90" x2="165" y2="148" stroke="var(--accent)" strokeWidth="3" />
            <line x1="280" y1="90" x2="325" y2="148" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" />
            {[
              { x: 200, y: 30, v: '50', hi: true },
              { x: 120, y: 90, v: '25', hi: true },
              { x: 280, y: 90, v: '75', hi: false },
              { x: 75, y: 148, v: '12', hi: false },
              { x: 165, y: 148, v: '37', hi: true },
              { x: 325, y: 148, v: '90', hi: false },
            ].map((n) => (
              <g key={n.v}>
                <circle cx={n.x} cy={n.y} r="19" fill={n.hi ? 'var(--accent)' : '#181c24'} stroke="#ffffff" strokeWidth="2" />
                <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  {n.v}
                </text>
              </g>
            ))}
          </svg>
          {/* Bottom Stats */}
          <div style={{ position: 'absolute', left: '4.4cqw', bottom: '4.6cqw', display: 'flex', alignItems: 'flex-end', gap: '4cqw' }}>
            <div>
              <div style={{ fontWeight: 300, fontSize: '8.4cqw', lineHeight: 0.9, letterSpacing: '-.04em' }}>log₂n</div>
              <div style={{ fontSize: '1.8cqw', opacity: 0.8, marginTop: '0.8cqw' }}>search depth</div>
            </div>
            <div style={{ width: 1, height: '10cqw', background: 'rgba(255,255,255,0.35)' }} />
            <div>
              <div style={{ fontWeight: 300, fontSize: '8.4cqw', lineHeight: 0.9, letterSpacing: '-.04em' }}>100%</div>
              <div style={{ fontSize: '1.8cqw', opacity: 0.8, marginTop: '0.8cqw' }}>local AST trace</div>
            </div>
          </div>
          <div style={{ position: 'absolute', right: '4.4cqw', bottom: '4.8cqw', width: '25cqw', fontSize: '2.1cqw', lineHeight: 1.35, opacity: 0.9 }}>
            Pointer comparisons traced step by step.
          </div>
        </div>
      );

    case 'sort':
      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(120% 90% at 20% 110%, #FF6A1F 0, #FF9A4A 35%, #F7C79A 62%, #EFD9C4 100%)',
            color: '#2A1406',
          }}
        >
          <CardNav items={card.nav} activeIdx={card.activeNavIdx} lightInk />
          <div style={{ position: 'absolute', left: '4.4cqw', top: '34%', fontWeight: 300, fontSize: '10.6cqw', letterSpacing: '-.05em', lineHeight: 0.95 }}>
            <span style={{ fontSize: '.42em', verticalAlign: 'super', marginRight: '0.4cqw' }}>O</span>n log n
          </div>
          <div style={{ position: 'absolute', left: '4.4cqw', top: '59%', fontFamily: "'IBM Plex Mono', monospace", fontSize: '1.55cqw', opacity: 0.78 }}>
            QUICK SORT · IN-PLACE PARTITION
          </div>
          <div style={{ position: 'absolute', right: '4.4cqw', top: '35%', width: '35cqw', fontSize: '1.85cqw' }}>
            {[
              ['Bubble', 'O(n²)'],
              ['Quick', 'O(n log n)'],
              ['Counting', 'O(n + k)'],
            ].map(([name, val]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', padding: '1.4cqw 0', borderTop: '1px solid rgba(42,20,6,.25)' }}>
                <span>{name}</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>{val}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              bottom: '4.4cqw',
              padding: '1.2cqw 2.6cqw',
              borderRadius: '999px',
              background: '#2A1406',
              color: '#F7E6D6',
              fontSize: '1.65cqw',
              fontWeight: 500,
            }}
          >
            Run live trace
          </div>
        </div>
      );

    case 'graph':
      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(100% 90% at 85% 20%, rgba(56,161,105,0.32) 0%, rgba(22,16,12,0.94) 58%, #101218 100%)',
            color: '#FFFFFF',
          }}
        >
          <CardNav items={card.nav} activeIdx={card.activeNavIdx} />
          {/* Subtle Right-Side Graph Network Graphic */}
          <svg viewBox="0 0 180 140" style={{ position: 'absolute', right: '4cqw', top: '16%', width: '32cqw', height: '24cqw', opacity: 0.72 }} aria-hidden="true">
            <line x1="30" y1="70" x2="82" y2="30" stroke="#38A169" strokeWidth="2.5" />
            <line x1="30" y1="70" x2="82" y2="110" stroke="#38A169" strokeWidth="2.5" />
            <line x1="82" y1="30" x2="144" y2="50" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
            <line x1="82" y1="110" x2="144" y2="95" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
            <line x1="82" y1="30" x2="82" y2="110" stroke="rgba(255,255,255,0.24)" strokeWidth="1.6" />
            {[
              { x: 30, y: 70, a: true },
              { x: 82, y: 30, a: true },
              { x: 82, y: 110, a: true },
              { x: 144, y: 50, a: false },
              { x: 144, y: 95, a: false },
            ].map((n, idx) => (
              <circle key={idx} cx={n.x} cy={n.y} r="10" fill={n.a ? '#38A169' : '#181c24'} stroke="#ffffff" strokeWidth="1.8" />
            ))}
          </svg>
          <div style={{ position: 'absolute', left: '4.4cqw', top: '18%', fontFamily: "'IBM Plex Mono', monospace", fontSize: '1.45cqw', opacity: 0.8 }}>
            GRAPH LAB · BFS &amp; DIJKSTRA
          </div>
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              top: '26%',
              width: '55cqw',
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: '4.5cqw',
              lineHeight: 1.07,
              letterSpacing: '-.02em',
            }}
          >
            How shortest‑path frontiers expand across weighted edges
          </div>
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              right: '4.4cqw',
              bottom: '5cqw',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '3cqw',
            }}
          >
            {[
              ['O(V+E)', 'BFS traversal'],
              ['3.4x', 'faster intuition'],
              ['0ms', 'server queue'],
            ].map(([big, sub]) => (
              <div key={sub} style={{ borderTop: '1px solid rgba(255,255,255,0.35)', paddingTop: '1.4cqw' }}>
                <div style={{ fontWeight: 300, fontSize: '5.5cqw', lineHeight: 1 }}>{big}</div>
                <div style={{ fontSize: '1.65cqw', opacity: 0.78, marginTop: '0.5cqw' }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'recursion':
      return (
        <div style={{ position: 'relative', width: '100%', height: '100%', background: '#1B1311', color: '#FFFFFF' }}>
          <CardNav items={card.nav} activeIdx={card.activeNavIdx} />
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              right: '4.4cqw',
              top: '21%',
              height: '46%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1.25fr',
              gap: '2cqw',
            }}
          >
            <div style={{ borderRadius: '1.4cqw', background: 'linear-gradient(145deg, #2b1d19, #150f0d)', border: '1px solid rgba(255,90,31,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2cqw' }}>
              <div style={{ textAlign: 'center', fontFamily: "'IBM Plex Mono', monospace" }}>
                <div style={{ fontSize: '3.2cqw', color: 'var(--accent)', fontWeight: 600 }}>fib(4)</div>
                <div style={{ fontSize: '1.4cqw', opacity: 0.7, marginTop: '0.6cqw' }}>PUSH FRAME</div>
              </div>
            </div>
            <div style={{ borderRadius: '1.4cqw', background: 'linear-gradient(145deg, #1b2232, #111520)', border: '1px solid rgba(61,123,255,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2cqw' }}>
              <div style={{ textAlign: 'center', fontFamily: "'IBM Plex Mono', monospace" }}>
                <div style={{ fontSize: '3.2cqw', color: '#7aa4ff', fontWeight: 600 }}>ret 3</div>
                <div style={{ fontSize: '1.4cqw', opacity: 0.7, marginTop: '0.6cqw' }}>UNWIND DAG</div>
              </div>
            </div>
            <div style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: '3.2cqw', lineHeight: 1.15, display: 'flex', alignItems: 'center' }}>
              <span>
                The LearnShit lens:{' '}
                <em style={{ opacity: 0.75 }}>see every stack frame push and unwind.</em>
              </span>
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              right: '4.4cqw',
              bottom: '4.4cqw',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              fontSize: '1.6cqw',
              opacity: 0.72,
            }}
          >
            <div>Call tree builder / Zero backend</div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Stack · Live</div>
          </div>
        </div>
      );

    case 'dp':
      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(110% 80% at 30% 25%, rgba(255,90,31,0.44) 0%, #140C08 70%)',
            color: '#FFFFFF',
          }}
        >
          <CardNav items={card.nav} activeIdx={card.activeNavIdx} />
          {/* Matrix Cells Preview */}
          <svg viewBox="0 0 200 100" style={{ position: 'absolute', right: '4.4cqw', top: '20%', width: '30cqw', height: '15cqw', opacity: 0.88 }} aria-hidden="true">
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3, 4].map((c) => {
                const hi = (r === 1 && c === 2) || (r === 2 && c === 4);
                const trail = (r === 0 && c <= 1) || (r === 1 && c >= 1 && c <= 2) || (r === 2 && c >= 2 && c <= 4);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 38 + 4}
                    y={r * 31 + 4}
                    width="32"
                    height="25"
                    rx="5"
                    fill={hi ? 'var(--accent)' : trail ? 'rgba(255,90,31,0.28)' : 'rgba(255,255,255,0.06)'}
                    stroke={hi ? '#ffffff' : 'rgba(255,255,255,0.16)'}
                    strokeWidth="1.2"
                  />
                );
              }),
            )}
          </svg>
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              bottom: '4.6cqw',
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: '7cqw',
              lineHeight: 0.98,
              letterSpacing: '-.025em',
            }}
          >
            <div>The tabulated</div>
            <em style={{ opacity: 0.88 }}>DP matrix.</em>
          </div>
          <div style={{ position: 'absolute', right: '4.4cqw', bottom: '4.8cqw', width: '30cqw', fontSize: '1.75cqw' }}>
            {[
              ['Table', 'dp[r][c]'],
              ['Complexity', 'O(R · C)'],
              ['Studio', '/playgrounds ↗'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '1.2cqw 0', borderTop: '1px solid rgba(255,255,255,0.28)' }}>
                <span style={{ opacity: 0.72 }}>{k}</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div style={{ position: 'relative', width: '100%', height: '100%', background: '#E9ECF1', color: '#121A2A' }}>
          <CardNav items={card.nav} activeIdx={card.activeNavIdx} lightInk />
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              top: '22%',
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: '5.2cqw',
              lineHeight: 1.02,
            }}
          >
            <div>Structures</div>
            <em style={{ color: '#46618E' }}>from buckets to tries</em>
          </div>
          <div
            style={{
              position: 'absolute',
              left: '4.4cqw',
              right: '4.4cqw',
              bottom: '4.4cqw',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr 1fr',
              gap: '2.2cqw',
            }}
          >
            {[
              { tag: 'HASH MAP', title: 'O(1) key-bucket probing', bg: 'linear-gradient(135deg, #23324d, #46618E)' },
              { tag: 'TRIE', title: 'Prefix trees step by step', bg: 'linear-gradient(135deg, #2d3c59, #5a74a0)' },
              { tag: 'HEAP', title: 'Sift-up priority queues', bg: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' },
            ].map((post) => (
              <div key={post.tag}>
                <div style={{ aspectRatio: '4 / 3', borderRadius: '1.2cqw', background: post.bg, marginBottom: '1cqw' }} />
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '1.3cqw', color: '#6A7891' }}>{post.tag}</div>
                <div style={{ fontSize: '1.75cqw', fontWeight: 500, lineHeight: 1.25, marginTop: '0.3cqw' }}>{post.title}</div>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export const CseScannerConveyor: React.FC<CseScannerConveyorProps> = ({ isLight }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const codeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const numRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const beltEl = beltRef.current;
    const canvas = canvasRef.current;
    const sectionEl = sectionRef.current;
    if (!beltEl || !canvas || !sectionEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = CONVEYOR_CARDS.length;

    let cw = 660;
    let ch = 420;
    let gap = 68;
    let Lx = window.innerWidth / 2;
    let W = window.innerWidth;
    let beltTop = 70;
    let dpr = Math.min(2, window.devicePixelRatio || 1);

    let off = 0;
    let vel = 0;
    let hoverTarget = 0;
    let hoverVal = 0;
    let isDragging = false;
    let dragLastX = 0;
    let dragLastT = 0;
    let activeCardIdx = -1;
    let shownCounter = 0;
    let visible = true;

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;
    }
    const sparks: Spark[] = [];

    const measure = () => {
      W = window.innerWidth;
      Lx = W / 2;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const firstCard = cardRefs.current[0];
      if (firstCard) {
        const rect = firstCard.getBoundingClientRect();
        cw = Math.max(200, rect.width);
        ch = Math.max(140, rect.height);
      }
      const isMobile = W <= 767;
      gap = isMobile ? W * 0.07 : W * 0.0475;
      beltTop = 70;
      const bw = beltEl.clientWidth || W;
      const bh = beltEl.clientHeight || ch + 140;
      canvas.width = Math.round(bw * dpr);
      canvas.height = Math.round(bh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    measure();
    off = W / 2 - 0.62 * cw;

    const onResize = () => measure();
    window.addEventListener('resize', onResize, { passive: true });

    const onEnter = () => {
      hoverTarget = 1;
    };
    const onLeave = () => {
      hoverTarget = 0;
    };
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragLastX = e.clientX;
      dragLastT = performance.now();
      beltEl.style.cursor = 'grabbing';
      beltEl.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const now = performance.now();
      const dx = e.clientX - dragLastX;
      const dtMs = Math.max(8, now - dragLastT);
      off += dx;
      const instVel = (dx / dtMs) * 1000;
      vel = instVel * 0.8 + vel * 0.2;
      dragLastX = e.clientX;
      dragLastT = now;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      beltEl.style.cursor = 'grab';
      try {
        beltEl.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        vel += -e.deltaX * 6;
      }
    };

    beltEl.addEventListener('pointerenter', onEnter);
    beltEl.addEventListener('pointerleave', onLeave);
    beltEl.addEventListener('pointerdown', onPointerDown);
    beltEl.addEventListener('pointermove', onPointerMove);
    beltEl.addEventListener('pointerup', onPointerUp);
    beltEl.addEventListener('pointercancel', onPointerUp);
    beltEl.addEventListener('wheel', onWheel, { passive: false });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    io.observe(sectionEl);

    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = now / 1000;

      if (visible) {
        const autoSpeed = prefersReduced ? 0 : -0.075 * W;
        hoverVal += (hoverTarget - hoverVal) * Math.min(1, dt * 4);
        const targetSpeed = autoSpeed * (1 - 0.65 * hoverVal);

        if (!isDragging) {
          vel += (targetSpeed - vel) * (1 - Math.exp(-2.2 * dt));
          off += vel * dt;
        }

        const span = cw + gap;
        const period = span * N;

        ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

        let crossingIdx = -1;
        let crossingProgress = 0;

        for (let i = 0; i < N; i++) {
          const x = posMod(off + i * span + span, period) - span;
          const cut = Math.max(0, Math.min(cw, Lx - x));
          const cardEl = cardRefs.current[i];
          const codeEl = codeRefs.current[i];

          if (cardEl) {
            cardEl.style.transform = `translate3d(${x}px, 0, 0)`;
            if (cut > 0) {
              cardEl.style.clipPath = `inset(0px 0px 0px ${cut}px round 0 1.6vw 1.6vw 0)`;
              const mask = `linear-gradient(90deg, transparent ${cut}px, #000 ${cut + 26}px)`;
              cardEl.style.maskImage = mask;
              cardEl.style.webkitMaskImage = mask;
            } else {
              cardEl.style.clipPath = '';
              cardEl.style.maskImage = '';
              cardEl.style.webkitMaskImage = '';
            }
          }

          if (codeEl) {
            codeEl.style.transform = `translate3d(${x}px, 0, 0)`;
            if (cut <= 0) {
              codeEl.style.visibility = 'hidden';
            } else {
              codeEl.style.visibility = 'visible';
              codeEl.style.clipPath = `inset(0px ${Math.max(0, cw - cut)}px 0px 0px)`;
            }
          }

          if (cut > 0 && cut < cw) {
            crossingIdx = i;
            crossingProgress = cut / cw;
          }

          // Canvas dissolve FX when crossing scanner line
          if (cut > 0 && x + cw > Lx) {
            const hazeW = Math.min(150, x + cw - Lx);
            if (hazeW > 0) {
              const grad = ctx.createLinearGradient(Lx, 0, Lx + 150, 0);
              grad.addColorStop(0, 'rgba(255,96,40,.42)');
              grad.addColorStop(1, 'rgba(255,96,40,0)');
              ctx.fillStyle = grad;
              ctx.fillRect(Lx, beltTop, hazeW, ch);
            }

            // Card-locked dithered 3px particle cloud
            const R = 0.3 * cw;
            const gxStart = Math.max(0, Math.floor((Lx - x) / 3));
            const gxEnd = Math.min(Math.floor(cw / 3), Math.ceil((Lx + R - x) / 3));
            const rows = Math.floor(ch / 3);
            const twinkleSlice = prefersReduced ? 0 : Math.floor(t * 9) + 97;

            for (let gx = gxStart; gx <= gxEnd; gx++) {
              const sx = x + gx * 3;
              const d = sx - Lx;
              if (d < 0 || d > R) continue;
              const p = Math.pow(1 - d / R, 1.7);

              for (let row = -5; row <= rows + 5; row++) {
                let threshold = p * 0.92;
                if (row < 0) {
                  threshold = p * 0.16 * (1 + row / 5);
                } else if (row > rows) {
                  threshold = p * 0.16 * (1 - (row - rows) / 5);
                }
                if (hash32(gx, row, i) >= threshold) continue;
                if (!prefersReduced && hash32(gx, row, twinkleSlice) < 0.22) continue;

                const h2 = hash32(row, gx, i + 31);
                const activePalette = isLightRef.current ? PALETTE_LIGHT : PALETTE;
                const colIdx = d < 10 ? 4 + Math.floor(h2 * 3) : Math.floor(h2 * h2 * 7);
                ctx.fillStyle = activePalette[Math.min(6, colIdx)];

                const sz = 1.1 + h2 * 1.7;
                const jx = prefersReduced ? 0 : (hash32(gx, row, 17) - 0.5) * 1.6;
                const jy = prefersReduced ? 0 : (hash32(row, gx, 53) - 0.5) * 1.6;
                ctx.fillRect(sx + jx, beltTop + row * 3 + jy, sz, sz);
              }
            }

            // Free sparks drifting over the code side
            if (!prefersReduced) {
              for (let s = 0; s < 3; s++) {
                if (Math.random() < 0.7) {
                  const maxLife = 0.3 + Math.random() * 0.8;
                  sparks.push({
                    x: Lx + Math.random() * 30,
                    y: beltTop - 10 + Math.random() * (ch + 20),
                    vx: -30 + Math.random() * 70 + vel * 0.6,
                    vy: (Math.random() - 0.5) * 50,
                    size: 0.8 + Math.random() * 1.8,
                    color: (isLightRef.current ? PALETTE_LIGHT : PALETTE)[
                      Math.floor(Math.random() * PALETTE.length)
                    ],
                    life: maxLife,
                    maxLife,
                  });
                }
              }
            }
          }
        }

        // Update & draw sparks
        for (let s = sparks.length - 1; s >= 0; s--) {
          const sp = sparks[s];
          sp.life -= dt;
          if (sp.life <= 0) {
            sparks.splice(s, 1);
            continue;
          }
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          ctx.globalAlpha = Math.min(1, sp.life * 2.2);
          ctx.fillStyle = sp.color;
          ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
        }
        ctx.globalAlpha = 1;

        // Update counter badge
        if (crossingIdx !== -1) {
          const cardData = CONVEYOR_CARDS[crossingIdx];
          const saved = cardData.originalOps - cardData.distilledSteps;
          const targetCount = Math.round(saved * crossingProgress);
          if (crossingIdx !== activeCardIdx) {
            activeCardIdx = crossingIdx;
            shownCounter = targetCount;
            if (pctRef.current) {
              pctRef.current.textContent = `${Math.round((saved / cardData.originalOps) * 100)}% clearer`;
            }
          } else {
            shownCounter += (targetCount - shownCounter) * Math.min(1, dt * 14);
          }
          if (numRef.current) {
            numRef.current.textContent = `\u2212${Math.round(shownCounter).toLocaleString('en-US')}`;
          }
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      beltEl.removeEventListener('pointerenter', onEnter);
      beltEl.removeEventListener('pointerleave', onLeave);
      beltEl.removeEventListener('pointerdown', onPointerDown);
      beltEl.removeEventListener('pointermove', onPointerMove);
      beltEl.removeEventListener('pointerup', onPointerUp);
      beltEl.removeEventListener('pointercancel', onPointerUp);
      beltEl.removeEventListener('wheel', onWheel);
    };
  }, []);

  const stageBg = isLight
    ? 'radial-gradient(ellipse 80% 50% at 50% 45%, rgba(255, 255, 255, 0.8) 0%, #F0EEE8 55%, #F4F5F7 100%)'
    : '#0d0f14';
  const inkCol = isLight ? '#0F172A' : '#eef0f3';
  const bodyCol = isLight ? '#334155' : '#a7adb9';
  const mutedCol = isLight ? '#64748B' : '#7f8694';
  const codeCol = isLight ? '#475569' : '#8d94a1';
  const commentCol = isLight ? '#94A3B8' : '#5e6573';

  return (
    <section
      ref={sectionRef}
      aria-label="Live Execution Trace Comparison"
      className="cse-distill-stage"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: stageBg,
        color: inkCol,
        borderTop: `1px solid ${isLight ? 'rgba(16,18,22,0.1)' : 'rgba(255,255,255,0.08)'}`,
        borderBottom: `1px solid ${isLight ? 'rgba(16,18,22,0.1)' : 'rgba(255,255,255,0.08)'}`,
        paddingBottom: 42,
      }}
    >
      <style>{`
        .cse-distill-stage {
          --cw: 46vw;
          --ch: 50vh;
          --gap: 4.75vw;
        }
        .cse-distill-hero {
          display: grid;
          grid-template-columns: 1fr 34vw;
          gap: 4vw;
          max-width: 1320px;
          margin: 0 auto;
          padding: 48px 24px 0;
          align-items: end;
        }
        .cse-distill-codes {
          mask-image: linear-gradient(90deg, transparent 0, #000 24vw);
          -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 24vw);
        }
        .cse-distill-btn {
          transition: transform 0.35s cubic-bezier(.2,.8,.2,1), background 0.2s ease;
        }
        .cse-distill-btn:hover {
          transform: translateY(-2px);
        }
        @media (max-width: 767px) {
          .cse-distill-stage {
            --cw: 84vw;
            --ch: 54vw;
            --gap: 7vw;
          }
          .cse-distill-hero {
            grid-template-columns: 1fr;
            gap: 14px;
            padding: 28px 20px 0;
          }
          .cse-distill-para {
            max-width: none !important;
          }
          .cse-distill-codes {
            mask-image: linear-gradient(90deg, transparent 0, #000 30vw);
            -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 30vw);
          }
        }
      `}</style>

      {/* Top Two-Column Editorial Header */}
      <div className="cse-distill-hero">
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}
          >
            <span style={{ width: 20, height: 1, background: 'var(--accent)' }} />
            <span>FROM CODE TO INTUITION</span>
          </div>
          <h2
            style={{
              margin: '14px 0 0',
              fontFamily: "'Newsreader', Georgia, serif",
              fontWeight: 400,
              fontSize: 'clamp(36px, 3.6vw, 64px)',
              lineHeight: 1.02,
              letterSpacing: '-.028em',
              color: inkCol,
            }}
          >
            Code for interviews.
            <br />
            <em>Visualized as you step.</em>
          </h2>
        </div>

        <div>
          <p
            className="cse-distill-para"
            style={{
              margin: 0,
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(15px, 1.12vw, 19px)',
              lineHeight: 1.58,
              color: bodyCol,
              maxWidth: '34vw',
            }}
          >
            Stop scattering print statements to figure out why a loop broke. Drag the belt below to see how LearnShit turns live algorithm visuals back into clean, line-by-line traced source.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 18 }}>
            <button
              type="button"
              className="cse-distill-btn"
              onClick={() => navigate('/books')}
              style={{
                height: 42,
                padding: '0 22px',
                borderRadius: 999,
                border: 'none',
                background: 'var(--accent)',
                color: '#FFFFFF',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: 13,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                boxShadow: '0 8px 22px rgba(255, 90, 31, 0.28)',
              }}
            >
              <BookOpen size={15} />
              <span>Explore CS Library</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Belt + Scanner Wrapper */}
      <div style={{ position: 'relative', marginTop: 22 }}>
        {/* Floating Counter Badge on Top of Scanner */}
        <div
          style={{
            position: 'relative',
            zIndex: 12,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: 11.5,
              color: mutedCol,
            }}
          >
            Manual dry-run steps saved
          </span>
          <div
            style={{
              height: 26,
              borderRadius: 999,
              overflow: 'hidden',
              display: 'inline-flex',
              alignItems: 'stretch',
              boxShadow: '0 0 18px rgba(255,90,31,.35)',
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 500,
              fontSize: 12.5,
            }}
          >
            <span
              ref={numRef}
              style={{
                background: 'var(--accent)',
                color: '#FFFFFF',
                padding: '0 11px 0 13px',
                minWidth: '8.2ch',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              −64,271
            </span>
            <span
              ref={pctRef}
              style={{
                background: '#FFE1D3',
                color: '#C43708',
                fontSize: 11,
                padding: '0 12px 0 10px',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              91% clearer
            </span>
          </div>
        </div>

        {/* Belt Stage */}
        <div
          ref={beltRef}
          aria-label="Drag horizontally to scrub algorithm cards across the live trace scanner"
          style={{
            position: 'relative',
            width: '100%',
            height: 'calc(var(--ch) + 140px)',
            marginTop: -46,
            cursor: 'grab',
            touchAction: 'pan-y',
            userSelect: 'none',
          }}
        >
          {/* 1. Plain Trace / AST Code Layer */}
          <div
            className="cse-distill-codes"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
            }}
          >
            {CONVEYOR_CARDS.map((card, i) => (
              <div
                key={`code-${card.id}`}
                ref={(el) => {
                  codeRefs.current[i] = el;
                }}
                style={{
                  position: 'absolute',
                  top: 70,
                  left: 0,
                  width: 'var(--cw)',
                  height: 'var(--ch)',
                  whiteSpace: 'pre',
                  overflow: 'hidden',
                  containerType: 'inline-size',
                  willChange: 'transform, clip-path',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontWeight: 400,
                    fontSize: '1.56cqw',
                    lineHeight: 1.39,
                    color: codeCol,
                  }}
                >
                  {card.codeHtml}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: '51%',
                    top: 0,
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontWeight: 400,
                    fontSize: '1.56cqw',
                    lineHeight: 1.39,
                    color: commentCol,
                  }}
                >
                  {`<!-- distilled: ${card.distilledSteps.toLocaleString('en-US')} steps -->\n<!-- raw ops: ${card.originalOps.toLocaleString('en-US')} ops -->\n<!-- ${card.url} -->`}
                </div>
              </div>
            ))}
          </div>

          {/* 2. Rich Visual Website / CSE Cards Layer */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {CONVEYOR_CARDS.map((card, i) => (
              <div
                key={`card-${card.id}`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                style={{
                  position: 'absolute',
                  top: 70,
                  left: 0,
                  width: 'var(--cw)',
                  height: 'var(--ch)',
                  borderRadius: '1.6vw',
                  overflow: 'hidden',
                  containerType: 'inline-size',
                  fontFamily: "'Inter', sans-serif",
                  willChange: 'transform, clip-path',
                  userSelect: 'none',
                  boxShadow: isLight
                    ? '0 22px 54px rgba(15,17,21,0.16), inset 0 1px 0 rgba(255,255,255,0.4)'
                    : '0 26px 64px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.14)',
                }}
              >
                {renderCardVisual(card)}
              </div>
            ))}
          </div>

          {/* 3. 2D Canvas Particle Dissolve & Sparks */}
          <canvas
            ref={canvasRef}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          />

          {/* Glowing Orange Vertical Scanner Line */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: 56,
              width: 0,
              height: 'calc(var(--ch) + 40px)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <i
              style={{
                position: 'absolute',
                left: -2,
                top: 0,
                bottom: 0,
                width: 4,
                borderRadius: 4,
                background: 'linear-gradient(180deg, #ff7a3c 0%, var(--accent) 12%, var(--accent) 88%, #ff7a3c 100%)',
                boxShadow: '0 0 10px 2px rgba(255,90,31,.85), 0 0 34px 10px rgba(255,90,31,.38)',
              }}
            />
            <b
              style={{
                position: 'absolute',
                left: 0,
                top: '4%',
                bottom: '4%',
                width: 42,
                background: 'linear-gradient(90deg, rgba(255,110,50,.55), transparent)',
                filter: 'blur(6px)',
              }}
            />
          </div>
        </div>

        {/* Subtle Interaction Hint */}
        <div
          style={{
            textAlign: 'center',
            marginTop: -22,
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            color: mutedCol,
            letterSpacing: '0.06em',
          }}
        >
          HOVER TO SLOW · DRAG RIGHT TO REBUILD VISUALS PIXEL BY PIXEL
        </div>
      </div>
    </section>
  );
};
