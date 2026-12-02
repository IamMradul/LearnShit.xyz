import React from 'react';
import type { SupportedLanguage } from '../../engine/TraceTypes';

export interface CseAccessory {
  label: string;
  sub: string;
  dx: number;
  dy: number;
  rot: number;
}

export interface CseArtifact {
  id: string;
  name: string;
  shortName: string;
  type: string;
  yearOrBadge: string;
  accent: string;
  presetId: string;
  defaultLang: SupportedLanguage;
  column: 0 | 1 | 2;
  tagline: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  codePreview: string;
  accessories: CseAccessory[];
}

export interface CatalogExtraRow {
  id: string;
  name: string;
  meta: string;
  route: string;
  badge: string;
  badgeTone: 'accent' | 'amber' | 'blue';
  column: 0 | 1 | 2;
}

export const CSE_ARTIFACTS: CseArtifact[] = [
  {
    id: 'binary-search-tree',
    name: 'Binary Search Tree',
    shortName: 'BST Search',
    type: 'Balanced Hierarchy',
    yearOrBadge: 'O(log n) avg',
    accent: '#A8B4C4',
    presetId: 'bst-search',
    defaultLang: 'python',
    column: 0,
    tagline: 'Ordered pointer branching with live left/right subtree pruning.',
    description:
      'Trace pointer comparisons node-by-node as keys descend left or right subtrees. Inspect recursive and iterative stack frames alongside live node highlights.',
    specs: [
      { label: 'Average Search', value: 'O(log n)' },
      { label: 'Worst Case', value: 'O(n) skewed' },
      { label: 'Space Aux', value: 'O(1) iterative' },
      { label: 'Invariant', value: 'L < root < R' },
    ],
    codePreview: `while curr:\n    if curr.val == target:\n        return curr\n    curr = curr.left if target < curr.val else curr.right`,
    accessories: [
      { label: 'ptr -> left', sub: '0x7FA2', dx: -106, dy: 28, rot: -10 },
      { label: 'O(log n)', sub: 'HEIGHT h', dx: 104, dy: 24, rot: 9 },
      { label: 'INORDER', sub: 'SORTED', dx: 102, dy: -36, rot: 11 },
    ],
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort Pivot',
    shortName: 'Quick Sort',
    type: 'Divide & Conquer',
    yearOrBadge: 'O(n log n)',
    accent: '#3d7bff',
    presetId: 'quick-sort',
    defaultLang: 'javascript',
    column: 0,
    tagline: 'In-place Lomuto partitioning with live pivot & swap telemetry.',
    description:
      'Watch pivot selection, boundary swaps, and recursive partition windows shrink across contiguous memory arrays without extra heap allocation.',
    specs: [
      { label: 'Average Time', value: 'O(n log n)' },
      { label: 'Stack Space', value: 'O(log n)' },
      { label: 'Stability', value: 'Unstable' },
      { label: 'Strategy', value: 'In-place partition' },
    ],
    codePreview: `function partition(arr, lo, hi) {\n  const pivot = arr[hi];\n  let i = lo - 1;\n  for (let j = lo; j < hi; j++) {\n    if (arr[j] <= pivot) swap(arr, ++i, j);\n  }\n  return i + 1;\n}`,
    accessories: [
      { label: 'pivot[hi]', sub: 'BOUNDARY', dx: -108, dy: 24, rot: -8 },
      { label: 'swap(i, j)', sub: 'IN-PLACE', dx: 106, dy: 26, rot: 10 },
      { label: 'L <= p < R', sub: 'INVARIANT', dx: -104, dy: -36, rot: -10 },
    ],
  },
  {
    id: 'graph-bfs',
    name: 'Graph BFS Frontier',
    shortName: 'Graph BFS',
    type: 'Shortest-Path Wave',
    yearOrBadge: 'O(V + E)',
    accent: '#38A169',
    presetId: 'graph-bfs-traversal',
    defaultLang: 'python',
    column: 1,
    tagline: 'Level-order adjacency expansion with FIFO queue & visited set.',
    description:
      'Observe breadth-first wavefronts radiating layer by layer across vertices and edges while tracking the FIFO queue and visited set at every step.',
    specs: [
      { label: 'Time', value: 'O(V + E)' },
      { label: 'Space', value: 'O(V) queue' },
      { label: 'Guarantee', value: 'Min hops' },
      { label: 'Structure', value: 'Adjacency list' },
    ],
    codePreview: `queue = deque([start])\nseen = {start}\nwhile queue:\n    u = queue.popleft()\n    for v in graph[u]:\n        if v not in seen:\n            seen.add(v); queue.append(v)`,
    accessories: [
      { label: 'FIFO Q', sub: 'popleft()', dx: -106, dy: 24, rot: -9 },
      { label: 'seen{}', sub: 'O(1) SET', dx: 104, dy: 26, rot: 8 },
      { label: 'dist + 1', sub: 'HOP LAYER', dx: 102, dy: -36, rot: 11 },
    ],
  },
  {
    id: 'recursion-tree',
    name: 'Recursion Call Tree',
    shortName: 'Call Stack',
    type: 'Execution DAG',
    yearOrBadge: 'O(2ⁿ) -> O(n)',
    accent: '#E5A93C',
    presetId: 'fibonacci-recursion',
    defaultLang: 'python',
    column: 1,
    tagline: 'Every stack frame push, return value, and overlapping branch.',
    description:
      'Reveal invisible recursion trees as live node hierarchies—spot redundant subproblems instantly and see how stack frames unwind back to base cases.',
    specs: [
      { label: 'Naive Time', value: 'O(2ⁿ)' },
      { label: 'Call Depth', value: 'O(n) frames' },
      { label: 'Base Case', value: 'n <= 1' },
      { label: 'View Mode', value: 'Call Tree' },
    ],
    codePreview: `def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)`,
    accessories: [
      { label: 'PUSH fp', sub: 'STACK +1', dx: -106, dy: 24, rot: -10 },
      { label: 'RET val', sub: 'UNWIND', dx: 104, dy: 24, rot: 9 },
      { label: 'fib(n-1)', sub: 'SUBTREE', dx: -102, dy: -36, rot: -9 },
    ],
  },
  {
    id: 'dp-matrix',
    name: '2D Grid & DP Table',
    shortName: 'Matrix DP',
    type: 'State Transition',
    yearOrBadge: 'O(R · C)',
    accent: '#9F7AEA',
    presetId: 'grid-matrix-traversal',
    defaultLang: 'python',
    column: 2,
    tagline: 'Coordinate cells, boundary guards, and directional state sweeps.',
    description:
      'Inspect 2D matrices, dynamic programming tables, and directional grid walks with active row/column cursors and live mutation heat trails.',
    specs: [
      { label: 'Time', value: 'O(R · C)' },
      { label: 'Space', value: 'O(R · C)' },
      { label: 'Cursor', value: '(r, c) cell' },
      { label: 'Renderer', value: '2D Grid Canvas' },
    ],
    codePreview: `for r in range(rows):\n    for c in range(cols):\n        dp[r][c] = grid[r][c] + min(up, left)`,
    accessories: [
      { label: 'dp[r][c]', sub: 'CELL STATE', dx: -106, dy: 24, rot: -9 },
      { label: 'dr, dc', sub: '4-DIR', dx: 104, dy: 26, rot: 10 },
      { label: 'MEMO', sub: 'TABULATED', dx: 102, dy: -36, rot: 10 },
    ],
  },
  {
    id: 'hash-table',
    name: 'Hash Map Buckets',
    shortName: 'Hash Map',
    type: 'Key-Value Index',
    yearOrBadge: 'O(1) avg',
    accent: '#38BDF8',
    presetId: 'hash-table-frequency',
    defaultLang: 'python',
    column: 2,
    tagline: 'Deterministic bucket hashing, frequency counts, and O(1) lookups.',
    description:
      'Visualize key-to-bucket mapping, collision chaining, and live dictionary mutations side-by-side with variable frame inspectors.',
    specs: [
      { label: 'Lookup', value: 'O(1) amortized' },
      { label: 'Worst Case', value: 'O(n) collision' },
      { label: 'Load Factor', value: 'α = n / m' },
      { label: 'Use Case', value: 'Frequency / Cache' },
    ],
    codePreview: `counts = {}\nfor key in stream:\n    counts[key] = counts.get(key, 0) + 1`,
    accessories: [
      { label: 'hash(k)', sub: 'MOD m', dx: -106, dy: 24, rot: -10 },
      { label: 'O(1)', sub: 'LOOKUP', dx: 104, dy: 24, rot: 9 },
      { label: 'α < 0.75', sub: 'REHASH', dx: -102, dy: -36, rot: -9 },
    ],
  },
];

export const CATALOG_EXTRA_ROWS: CatalogExtraRow[] = [
  {
    id: 'extra-ide',
    name: 'Live Code Visualizer IDE',
    meta: 'Python, JS, C++, Java, Go, Rust · Step-by-step AST trace',
    route: '/visualizer',
    badge: '/visualizer',
    badgeTone: 'accent',
    column: 0,
  },
  {
    id: 'extra-linked-list',
    name: 'Pointer & Linked List Tracer',
    meta: 'Floyd cycle detection, slow/fast cursors & head mutations',
    route: '/visualizer',
    badge: 'O(n) · O(1)',
    badgeTone: 'blue',
    column: 0,
  },
  {
    id: 'extra-studios',
    name: '26 Interactive Algorithm Studios',
    meta: 'Inline pop-out visualizer, custom inputs & checkpoint quizzes',
    route: '/playgrounds',
    badge: '/playgrounds',
    badgeTone: 'blue',
    column: 1,
  },
  {
    id: 'extra-sorting-lab',
    name: 'Sorting & Heap Sandbox',
    meta: 'Compare Bubble, Merge, Quick, Heap & Radix live',
    route: '/playgrounds',
    badge: 'Interactive',
    badgeTone: 'amber',
    column: 1,
  },
  {
    id: 'extra-cheatsheet',
    name: 'Big-O & Complexity Cheatsheet',
    meta: 'Interactive time/space matrix across 20+ structures',
    route: '/cheatsheet',
    badge: '/cheatsheet',
    badgeTone: 'accent',
    column: 2,
  },
  {
    id: 'extra-sheets',
    name: 'Curated DSA Interview Sheets',
    meta: 'Striver A2Z, NeetCode, TLE & CSES master roadmaps',
    route: '/resources?tab=sheets',
    badge: '/resources',
    badgeTone: 'amber',
    column: 2,
  },
  {
    id: 'extra-books',
    name: 'CS Textbook 3D Vault',
    meta: 'CLRS, DDIA, CS:APP, OSTEP & SICP interactive shelf',
    route: '/books',
    badge: '/books',
    badgeTone: 'blue',
    column: 2,
  },
];

export function renderArtifactSvg(id: string, accent: string, detailed = false, isLight = false): React.ReactNode {
  const strokeMain = isLight ? '#0F172A' : '#f2f4f8';
  const strokeMute = isLight ? 'rgba(15,23,42,0.34)' : 'rgba(242,244,248,0.34)';
  const hairline = isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.12)';
  const neutralFill = isLight ? '#FFFFFF' : '#151821';
  const neutralText = isLight ? '#0F172A' : '#ffffff';
  const activeStroke = isLight ? '#0F172A' : '#ffffff';
  const activeText = accent === '#E5A93C' || accent === '#38BDF8' ? '#101216' : '#ffffff';
  const size = detailed ? 196 : 118;
  const uid = `ls-svg-${id}-${detailed ? 'd' : 's'}-${isLight ? 'l' : 'd'}`;

  const PrecisionFrame = () => (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity={isLight ? '0.18' : '0.28'} />
          <stop offset="65%" stopColor={accent} stopOpacity={isLight ? '0.04' : '0.06'} />
          <stop offset="100%" stopColor={isLight ? '#ffffff' : '#090a0d'} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isLight ? 'rgba(16,18,22,0.28)' : 'rgba(255,255,255,0.45)'} />
          <stop offset="50%" stopColor={accent} stopOpacity={isLight ? '0.6' : '0.45'} />
          <stop offset="100%" stopColor={isLight ? 'rgba(16,18,22,0.1)' : 'rgba(255,255,255,0.12)'} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill={`url(#${uid}-glow)`} />
      <circle cx="60" cy="60" r="55" fill="none" stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      <circle cx="60" cy="60" r="49" fill="none" stroke={hairline} strokeWidth="0.7" strokeDasharray="2 3" />
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={60 + Math.cos(rad) * 51}
            y1={60 + Math.sin(rad) * 51}
            x2={60 + Math.cos(rad) * 55}
            y2={60 + Math.sin(rad) * 55}
            stroke={accent}
            strokeWidth="1.2"
          />
        );
      })}
    </>
  );

  switch (id) {
    case 'binary-search-tree':
      return (
        <svg viewBox="0 0 120 120" width={detailed ? size : undefined} height={detailed ? size : undefined} style={{ width: detailed ? size : '100%', height: detailed ? size : '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }} aria-hidden="true">
          <PrecisionFrame />
          <line x1="60" y1="30" x2="36" y2="58" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="60" y1="30" x2="84" y2="58" stroke={strokeMute} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="36" y1="58" x2="24" y2="86" stroke={strokeMute} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="36" y1="58" x2="48" y2="86" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="84" y1="58" x2="96" y2="86" stroke={strokeMute} strokeWidth="1.6" strokeLinecap="round" />
          {[
            { x: 60, y: 30, v: '50', hi: true },
            { x: 36, y: 58, v: '25', hi: true },
            { x: 84, y: 58, v: '75', hi: false },
            { x: 24, y: 86, v: '12', hi: false },
            { x: 48, y: 86, v: '37', hi: true },
            { x: 96, y: 86, v: '90', hi: false },
          ].map((n) => (
            <g key={n.v}>
              {n.hi && <circle cx={n.x} cy={n.y} r="13.5" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />}
              <circle
                cx={n.x}
                cy={n.y}
                r="10.2"
                fill={n.hi ? accent : neutralFill}
                stroke={n.hi ? activeStroke : strokeMain}
                strokeWidth={n.hi ? '1.5' : '1.15'}
              />
              <text
                x={n.x}
                y={n.y + 3.2}
                textAnchor="middle"
                fill={n.hi ? activeText : neutralText}
                fontSize="8.2"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {n.v}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'quick-sort':
      return (
        <svg viewBox="0 0 120 120" width={detailed ? size : undefined} height={detailed ? size : undefined} style={{ width: detailed ? size : '100%', height: detailed ? size : '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }} aria-hidden="true">
          <PrecisionFrame />
          {[
            { x: 20, h: 26, c: isLight ? 'rgba(16,18,22,0.14)' : 'rgba(242,244,248,0.22)', s: strokeMute },
            { x: 33, h: 46, c: '#E5A93C', s: isLight ? '#9a6b10' : '#fff0c2' },
            { x: 46, h: 20, c: isLight ? 'rgba(16,18,22,0.14)' : 'rgba(242,244,248,0.22)', s: strokeMute },
            { x: 59, h: 56, c: accent, s: isLight ? '#1d4ed8' : '#b7d0ff' },
            { x: 72, h: 36, c: isLight ? 'rgba(16,18,22,0.14)' : 'rgba(242,244,248,0.22)', s: strokeMute },
            { x: 85, h: 66, c: accent, s: isLight ? '#2A3340' : '#E2E7EE' },
          ].map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={90 - b.h}
              width="10"
              height={b.h}
              rx="2.5"
              fill={b.c}
              stroke={b.s}
              strokeWidth="0.95"
            />
          ))}
          <path d="M 38 35 Q 60 15 88 23" fill="none" stroke={strokeMain} strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="38" cy="35" r="2.5" fill="#E5A93C" />
          <circle cx="90" cy="23" r="3" fill={accent} />
        </svg>
      );

    case 'graph-bfs':
      return (
        <svg viewBox="0 0 120 120" width={detailed ? size : undefined} height={detailed ? size : undefined} style={{ width: detailed ? size : '100%', height: detailed ? size : '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }} aria-hidden="true">
          <PrecisionFrame />
          <circle cx="60" cy="60" r="36" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.6" />
          <circle cx="60" cy="60" r="22" fill="none" stroke={accent} strokeWidth="0.8" strokeDasharray="2 3" opacity="0.4" />
          <line x1="30" y1="60" x2="54" y2="34" stroke={accent} strokeWidth="2.1" />
          <line x1="30" y1="60" x2="54" y2="86" stroke={accent} strokeWidth="2.1" />
          <line x1="54" y1="34" x2="88" y2="44" stroke={strokeMute} strokeWidth="1.5" />
          <line x1="54" y1="86" x2="88" y2="76" stroke={strokeMute} strokeWidth="1.5" />
          <line x1="54" y1="34" x2="54" y2="86" stroke={strokeMute} strokeWidth="1.3" />
          <line x1="88" y1="44" x2="88" y2="76" stroke={strokeMute} strokeWidth="1.3" />
          {[
            { x: 30, y: 60, l: 'S', active: true },
            { x: 54, y: 34, l: 'A', active: true },
            { x: 54, y: 86, l: 'B', active: true },
            { x: 88, y: 44, l: 'C', active: false },
            { x: 88, y: 76, l: 'D', active: false },
          ].map((n) => (
            <g key={n.l}>
              {n.active && <circle cx={n.x} cy={n.y} r="12.5" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />}
              <circle
                cx={n.x}
                cy={n.y}
                r="9.4"
                fill={n.active ? accent : neutralFill}
                stroke={n.active ? activeStroke : strokeMain}
                strokeWidth="1.3"
              />
              <text
                x={n.x}
                y={n.y + 3.2}
                textAnchor="middle"
                fill={n.active ? activeText : neutralText}
                fontSize="8.2"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {n.l}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'recursion-tree':
      return (
        <svg viewBox="0 0 120 120" width={detailed ? size : undefined} height={detailed ? size : undefined} style={{ width: detailed ? size : '100%', height: detailed ? size : '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }} aria-hidden="true">
          <PrecisionFrame />
          <line x1="60" y1="28" x2="38" y2="56" stroke={accent} strokeWidth="2.1" />
          <line x1="60" y1="28" x2="82" y2="56" stroke={strokeMute} strokeWidth="1.5" />
          <line x1="38" y1="56" x2="26" y2="84" stroke={accent} strokeWidth="1.9" />
          <line x1="38" y1="56" x2="50" y2="84" stroke={strokeMute} strokeWidth="1.4" />
          <line x1="82" y1="56" x2="72" y2="84" stroke={strokeMute} strokeWidth="1.4" />
          <line x1="82" y1="56" x2="94" y2="84" stroke={strokeMute} strokeWidth="1.4" />
          {[
            { x: 60, y: 28, w: 30, t: 'f(4)', hi: true },
            { x: 38, y: 56, w: 28, t: 'f(3)', hi: true },
            { x: 82, y: 56, w: 28, t: 'f(2)', hi: false },
            { x: 26, y: 84, w: 22, t: 'f(2)', hi: true },
            { x: 50, y: 84, w: 22, t: 'f(1)', hi: false },
            { x: 72, y: 84, w: 22, t: 'f(1)', hi: false },
            { x: 94, y: 84, w: 22, t: 'f(0)', hi: false },
          ].map((b, i) => (
            <g key={i}>
              <rect
                x={b.x - b.w / 2}
                y={b.y - 9}
                width={b.w}
                height="18"
                rx="5"
                fill={b.hi ? accent : neutralFill}
                stroke={b.hi ? activeStroke : strokeMain}
                strokeWidth="1.2"
              />
              <text
                x={b.x}
                y={b.y + 3}
                textAnchor="middle"
                fill={b.hi ? '#101216' : neutralText}
                fontSize="7.4"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {b.t}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'dp-matrix':
      return (
        <svg viewBox="0 0 120 120" width={detailed ? size : undefined} height={detailed ? size : undefined} style={{ width: detailed ? size : '100%', height: detailed ? size : '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }} aria-hidden="true">
          <PrecisionFrame />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const active = (r === 1 && c === 1) || (r === 2 && c === 2);
              const path = (r === 0 && c === 0) || (r === 0 && c === 1) || (r === 1 && c === 1) || (r === 1 && c === 2) || (r === 2 && c === 2);
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={27 + c * 23}
                    y={27 + r * 23}
                    width="20"
                    height="20"
                    rx="4"
                    fill={active ? accent : path ? (isLight ? 'rgba(159,122,234,0.2)' : 'rgba(159,122,234,0.28)') : neutralFill}
                    stroke={active ? activeStroke : path ? accent : strokeMute}
                    strokeWidth={active ? '1.4' : '1.1'}
                  />
                  <text
                    x={37 + c * 23}
                    y={40 + r * 23}
                    textAnchor="middle"
                    fill={active ? activeText : neutralText}
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {r * 3 + c + 1}
                  </text>
                </g>
              );
            }),
          )}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 120" width={detailed ? size : undefined} height={detailed ? size : undefined} style={{ width: detailed ? size : '100%', height: detailed ? size : '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }} aria-hidden="true">
          <PrecisionFrame />
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(22, ${28 + row * 24})`}>
              <rect x="0" y="0" width="22" height="16" rx="3" fill={neutralFill} stroke={strokeMain} strokeWidth="1.2" />
              <text x="11" y="11" textAnchor="middle" fill={isLight ? '#0284C7' : accent} fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
                [{row}]
              </text>
              <line x1="22" y1="8" x2="36" y2="8" stroke={isLight ? '#0284C7' : accent} strokeWidth="1.6" />
              <rect
                x="36"
                y="0"
                width="38"
                height="16"
                rx="3"
                fill={row === 1 ? accent : isLight ? 'rgba(56,189,248,0.16)' : 'rgba(56,189,248,0.18)'}
                stroke={isLight ? '#0284C7' : accent}
                strokeWidth="1.2"
              />
              <text x="55" y="11" textAnchor="middle" fill={row === 1 ? '#101216' : neutralText} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
                {row === 0 ? 'k:14' : row === 1 ? 'k:42' : 'k:09'}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}
