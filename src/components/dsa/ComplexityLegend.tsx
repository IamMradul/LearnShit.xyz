import './complexityLegend.css';

const tiers = [
  { id: 'excellent', label: 'Excellent', range: 'Below O(n)', meaning: 'O(1), O(log n), and O(√n) scale well.' },
  { id: 'good', label: 'Good', range: 'O(n)', meaning: 'One pass over the input.' },
  { id: 'limit', label: 'Max tolerable', range: 'Above O(n) through O(n log n)', meaning: 'A comparison sort or n logarithmic queries.' },
  { id: 'bad', label: 'Bad', range: 'Above O(n log n)', meaning: 'O(n²), O(n³), O(2ⁿ), and O(n!) usually need small inputs.' },
] as const;

type Tier = typeof tiers[number]['id'];

// Keys use the notation in the topic catalog. Bounds with independent,
// unconstrained factors (e.g. states × transitions) need problem constraints.
const tierByBound: Record<string, Tier> = {
  '1': 'excellent', 'logn': 'excellent', 'logV': 'excellent', '√n': 'excellent', 'α(n)': 'excellent',
  n: 'good', V: 'good', E: 'good', k: 'good', L: 'good', m: 'good', '1+degree': 'good',
  'V+E': 'good', 'n+k': 'good', 'n+b': 'good',
  'nlogn': 'limit', '(V+E)logV': 'limit',
  'n²': 'bad', 'n³': 'bad', 'V³': 'bad', 'V·E+V': 'bad', 'V·E': 'bad',
  '2ⁿ': 'bad', 'n!': 'bad', 'n·2ⁿ': 'bad', 'n·n!': 'bad',
};

export function TimeValue({ value }: { value: string }) {
  return <>{value.split(/(O\((?:[^()]|\([^()]*\))*\))/g).map((part, index) => {
    if (!part.startsWith('O(')) return part;
    const tier = tierByBound[part.slice(2, -1).replace(/\s/g, '')];
    const rating = tiers.find(entry => entry.id === tier);
    return <span key={index} data-cp-tier={tier} title={rating?.label ?? 'Depends on problem constraints'}>{part}</span>;
  })}</>;
}

const badges: Record<string, { label: string; reason: string }> = {
  'merge-sort': { label: 'Optimal', reason: 'Matches the worst-case lower bound for comparison sorting.' },
  dijkstra: { label: 'CP standard', reason: 'Single-source shortest paths with nonnegative weights.' },
  'bellman-ford': { label: 'CP standard', reason: 'Handles negative edges and detects reachable negative cycles.' },
};

export function ApproachBadge({ id }: { id: string }) {
  const badge = badges[id];
  return badge ? <span className="cp-badge" title={badge.reason}>{badge.label}</span> : null;
}

export function ComplexityLegend() {
  return (
    <section className="cp-legend" aria-label="Complexity legend">
      <p>For large contest inputs, <TimeValue value="O(n log n)" /> is a useful time ceiling.<br />Check the input limits, test cases, and time budget for each problem.</p>
      <div className="cp-tiers">
        {tiers.map(tier => (
          <div key={tier.id} data-cp-tier={tier.id}>
            <strong>{tier.label}</strong>
            <div className="cp-range">{tier.range}</div>
            <small>{tier.meaning}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
