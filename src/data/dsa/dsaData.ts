export type DsaKind = 'data-structure' | 'algorithm';

export type DsaCategory =
  | 'Linear'
  | 'Hashing'
  | 'Trees & Heaps'
  | 'Advanced Structures'
  | 'Sorting'
  | 'Searching'
  | 'Graphs'
  | 'Paradigms';

export interface ComplexityEntry {
  best: string;
  average: string;
  worst: string;
}

export interface DsaOperation {
  name: string;
  time: string;
  space: string;
}

export interface DsaTopic {
  id: string;
  monogram: string;
  name: string;
  kind: DsaKind;
  category: DsaCategory;
  insight: string;
  timeComplexity: ComplexityEntry;
  spaceComplexity: string;
  operations: DsaOperation[];
}

export const DSA_TOPICS: DsaTopic[] = [
  {
    id: 'dynamic-array',
    monogram: 'DA',
    name: 'Dynamic Array',
    kind: 'data-structure',
    category: 'Linear',
    insight:
      'Contiguous storage delivers O(1) indexed access by offset arithmetic, while geometric doubling keeps appends O(1) amortized at the cost of O(n) mid-array shifts.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(1) append · O(n) scan',
      worst: 'O(n)',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Access (by index)', time: 'O(1)', space: 'O(1)' },
      { name: 'Search (unsorted / sorted)', time: 'O(n) / O(log n)', space: 'O(1)' },
      { name: 'Insertion (append)', time: 'O(1) amortized', space: 'O(1) · O(n) resize' },
      { name: 'Insertion (at index i)', time: 'O(n)', space: 'O(1)' },
      { name: 'Deletion (pop back)', time: 'O(1)', space: 'O(1)' },
      { name: 'Deletion (at index i)', time: 'O(n)', space: 'O(1)' },
    ],
  },
  {
    id: 'singly-linked-list',
    monogram: 'SL',
    name: 'Singly Linked List',
    kind: 'data-structure',
    category: 'Linear',
    insight: 'Each node points forward. Removing the tail requires walking from the head to find its predecessor.',
    timeComplexity: { best: 'O(1)', average: 'O(n) search', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Access by index', time: 'O(n)', space: 'O(1)' },
      { name: 'Search by value', time: 'O(n)', space: 'O(1)' },
      { name: 'Insert after known node', time: 'O(1)', space: 'O(1)' },
      { name: 'Append with tail pointer', time: 'O(1)', space: 'O(1)' },
      { name: 'Delete head', time: 'O(1)', space: 'O(1)' },
      { name: 'Delete tail with tail pointer', time: 'O(n)', space: 'O(1)' },
    ],
  },
  {
    id: 'doubly-linked-list',
    monogram: 'DL',
    name: 'Doubly Linked List',
    kind: 'data-structure',
    category: 'Linear',
    insight: 'Each node links to both neighbors. With a tail pointer, removing the last node takes constant time.',
    timeComplexity: { best: 'O(1)', average: 'O(n) search', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Access by index', time: 'O(n)', space: 'O(1)' },
      { name: 'Search by value', time: 'O(n)', space: 'O(1)' },
      { name: 'Insert after known node', time: 'O(1)', space: 'O(1)' },
      { name: 'Append with tail pointer', time: 'O(1)', space: 'O(1)' },
      { name: 'Delete head', time: 'O(1)', space: 'O(1)' },
      { name: 'Delete tail with tail pointer', time: 'O(1)', space: 'O(1)' },
    ],
  },
  {
    id: 'stack',
    monogram: 'ST',
    name: 'Stack (LIFO)',
    kind: 'data-structure',
    category: 'Linear',
    insight:
      'Restricting mutations strictly to the top pointer guarantees deterministic O(1) push, pop, and peek with zero auxiliary space beyond stored elements.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(1) push/pop',
      worst: 'O(n) search',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Access (peek top)', time: 'O(1)', space: 'O(1)' },
      { name: 'Search (by value)', time: 'O(n)', space: 'O(1)' },
      { name: 'Insertion (push)', time: 'O(1)', space: 'O(1)' },
      { name: 'Deletion (pop)', time: 'O(1)', space: 'O(1)' },
    ],
  },
  {
    id: 'queue',
    monogram: 'QU',
    name: 'Queue (FIFO)',
    kind: 'data-structure',
    category: 'Linear',
    insight: 'A linked queue with head and tail pointers adds at the back and removes from the front.',
    timeComplexity: { best: 'O(1)', average: 'O(1) enqueue/dequeue', worst: 'O(n) search' },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Peek front', time: 'O(1)', space: 'O(1)' },
      { name: 'Enqueue at back', time: 'O(1)', space: 'O(1)' },
      { name: 'Dequeue from front', time: 'O(1)', space: 'O(1)' },
      { name: 'Search by value', time: 'O(n)', space: 'O(1)' },
    ],
  },
  {
    id: 'deque',
    monogram: 'DQ',
    name: 'Deque',
    kind: 'data-structure',
    category: 'Linear',
    insight: 'A doubly linked deque with head and tail pointers supports insertion and removal at either end.',
    timeComplexity: { best: 'O(1)', average: 'O(1) end operations', worst: 'O(n) search' },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Peek front or back', time: 'O(1)', space: 'O(1)' },
      { name: 'Push front or back', time: 'O(1)', space: 'O(1)' },
      { name: 'Pop front or back', time: 'O(1)', space: 'O(1)' },
      { name: 'Search by value', time: 'O(n)', space: 'O(1)' },
    ],
  },
  {
    id: 'hash-table',
    monogram: 'HT',
    name: 'Hash Table / Hash Map',
    kind: 'data-structure',
    category: 'Hashing',
    insight:
      'Mapping keys directly to bucket offsets sustains expected O(1) insert, search, and delete under balanced load factors, degrading to O(n) only on severe hash collisions.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(n) collision',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Search / Lookup (get)', time: 'O(1) avg · O(n) worst', space: 'O(1)' },
      { name: 'Insertion (set / put)', time: 'O(1) avg · O(n) worst', space: 'O(1)' },
      { name: 'Deletion (remove)', time: 'O(1) avg · O(n) worst', space: 'O(1)' },
      { name: 'Rehash / Table Resize', time: 'O(n)', space: 'O(n)' },
    ],
  },
  {
    id: 'bst',
    monogram: 'BS',
    name: 'Binary Search Tree (BST)',
    kind: 'data-structure',
    category: 'Trees & Heaps',
    insight:
      'Every comparison discards half the tree only while height h stays logarithmic; unrotated monotonic inserts skew the chain to O(n) time and a linear recursion stack.',
    timeComplexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(n) skewed',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Search', time: 'O(log n) avg · O(n) worst', space: 'O(1) iter · O(h) rec' },
      { name: 'Insertion', time: 'O(log n) avg · O(n) worst', space: 'O(1) iter · O(h) rec' },
      { name: 'Deletion', time: 'O(log n) avg · O(n) worst', space: 'O(h)' },
      { name: 'Inorder Traversal', time: 'O(n)', space: 'O(h)' },
    ],
  },
  {
    id: 'balanced-bst',
    monogram: 'AV',
    name: 'Balanced BST (AVL / Red-Black)',
    kind: 'data-structure',
    category: 'Trees & Heaps',
    insight:
      'Constant-time tree rotations strictly bound height at h = O(log n), locking worst-case search, insertion, and deletion to logarithmic time.',
    timeComplexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Search', time: 'O(log n)', space: 'O(1) iter' },
      { name: 'Insertion (w/ rotations)', time: 'O(log n)', space: 'O(log n) · O(1) iter' },
      { name: 'Deletion (w/ rotations)', time: 'O(log n)', space: 'O(log n) · O(1) iter' },
      { name: 'Find Min / Max', time: 'O(log n)', space: 'O(1)' },
    ],
  },
  {
    id: 'binary-heap',
    monogram: 'HP',
    name: 'Binary Heap (Priority Queue)',
    kind: 'data-structure',
    category: 'Trees & Heaps',
    insight:
      'Complete-tree array indexing exposes the extremum at index 0 in O(1), while sift-up and sift-down maintain heap order in O(log n) with zero pointer space.',
    timeComplexity: {
      best: 'O(1) peek',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Access (peek min / max)', time: 'O(1)', space: 'O(1)' },
      { name: 'Search (arbitrary key)', time: 'O(n)', space: 'O(1)' },
      { name: 'Insertion (push)', time: 'O(log n)', space: 'O(1)' },
      { name: 'Deletion (extract min / max)', time: 'O(log n)', space: 'O(1)' },
      { name: 'Build Heap (heapify)', time: 'O(n)', space: 'O(1) in-place' },
    ],
  },
  {
    id: 'trie',
    monogram: 'TR',
    name: 'Trie (Prefix Tree)',
    kind: 'data-structure',
    category: 'Trees & Heaps',
    insight:
      'Lookup, insert, and prefix queries scale strictly with word length L rather than corpus size N, exchanging per-edge alphabet pointer space for deterministic O(L) traversal.',
    timeComplexity: {
      best: 'O(L)',
      average: 'O(L)',
      worst: 'O(L)',
    },
    spaceComplexity: 'O(N · L · Σ)',
    operations: [
      { name: 'Search Exact Word', time: 'O(L)', space: 'O(1)' },
      { name: 'Prefix Search (startsWith)', time: 'O(L)', space: 'O(1)' },
      { name: 'Insertion (word length L)', time: 'O(L)', space: 'O(L · Σ)' },
      { name: 'Deletion', time: 'O(L)', space: 'O(L) stack' },
    ],
  },
  {
    id: 'dsu-union-find',
    monogram: 'UF',
    name: 'Disjoint Set Union (Union-Find)',
    kind: 'data-structure',
    category: 'Advanced Structures',
    insight:
      'Combining union by rank with path compression flattens parent chains so Find and Union run in near-constant O(α(n)) amortized time across linear-size arrays.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(α(n))',
      worst: 'O(α(n))',
    },
    spaceComplexity: 'O(n)',
    operations: [
      { name: 'Search / Find Root', time: 'O(α(n)) amortized', space: 'O(α(n))' },
      { name: 'Insertion / Union Sets', time: 'O(α(n)) amortized', space: 'O(1)' },
      { name: 'Connected Query', time: 'O(α(n))', space: 'O(1)' },
      { name: 'Initialize n Sets', time: 'O(n)', space: 'O(n)' },
    ],
  },
  {
    id: 'segment-fenwick-tree',
    monogram: 'SG',
    name: 'Segment Tree & Fenwick Tree',
    kind: 'data-structure',
    category: 'Advanced Structures',
    insight:
      'Decomposing any [L, R] range into O(log n) dyadic intervals allows both point updates and range aggregates in logarithmic time inside linear storage.',
    timeComplexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(4n) Seg · O(n) BIT',
    operations: [
      { name: 'Build Structure', time: 'O(n)', space: 'O(n) / O(4n)' },
      { name: 'Search / Range Query [L, R]', time: 'O(log n)', space: 'O(log n) Seg · O(1) BIT' },
      { name: 'Point Update', time: 'O(log n)', space: 'O(log n) Seg · O(1) BIT' },
      { name: 'Lazy Range Update', time: 'O(log n)', space: 'O(n) lazy array' },
    ],
  },
  {
    id: 'merge-sort',
    monogram: 'MS',
    name: 'Merge Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight:
      'Balanced recursive splitting guarantees strict O(n log n) worst-case sorting, needing linear scratch space for contiguous arrays or logarithmic stack space for linked lists.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(n) array · O(log n) list',
    operations: [
      { name: 'Full Sort (Array)', time: 'O(n log n)', space: 'O(n)' },
      { name: 'Full Sort (Linked List)', time: 'O(n log n)', space: 'O(log n) stack' },
      { name: 'Merge Two Halves', time: 'O(n)', space: 'O(n)' },
    ],
  },
  {
    id: 'quick-sort',
    monogram: 'QS',
    name: 'Quick Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight:
      'In-place pivot partitioning sorts in expected O(n log n) time and expected logarithmic stack space with high cache efficiency, spiking to O(n²) only under consistently adversarial pivots.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(log n) avg · O(n) worst',
    operations: [
      { name: 'Partition (Lomuto / Hoare)', time: 'O(n)', space: 'O(1)' },
      { name: 'Balanced Sort', time: 'O(n log n)', space: 'O(log n) stack' },
      { name: 'Worst-Case Pivot Sort', time: 'O(n²)', space: 'O(n) stack' },
    ],
  },
  {
    id: 'insertion-sort',
    monogram: 'IS',
    name: 'Insertion Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight: 'Each key slides left through the sorted prefix until it reaches its position.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    operations: [
      { name: 'Insert one key (worst case)', time: 'O(n)', space: 'O(1)' },
      { name: 'Sort an ordered array', time: 'O(n)', space: 'O(1)' },
      { name: 'Sort a reverse-ordered array', time: 'O(n²)', space: 'O(1)' },
    ],
  },
  {
    id: 'selection-sort',
    monogram: 'SS',
    name: 'Selection Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight: 'Each pass scans the remaining suffix for its minimum and places it at the next sorted position.',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    operations: [
      { name: 'Find minimum in remaining suffix', time: 'O(m) for m items', space: 'O(1)' },
      { name: 'Swap into position', time: 'O(1)', space: 'O(1)' },
      { name: 'Sort any input order', time: 'O(n²)', space: 'O(1)' },
    ],
  },
  {
    id: 'bubble-sort',
    monogram: 'BS',
    name: 'Bubble Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight: 'Adjacent out-of-order pairs swap places. An entire pass without a swap ends the sort early.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    operations: [
      { name: 'Compare adjacent pair', time: 'O(1)', space: 'O(1)' },
      { name: 'Scan one full pass', time: 'O(n)', space: 'O(1)' },
      { name: 'Sort with early exit', time: 'O(n) best · O(n²) worst', space: 'O(1)' },
    ],
  },
  {
    id: 'counting-sort',
    monogram: 'CS',
    name: 'Counting Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight: 'For n items with k possible integer keys, prefix sums give each key its position in a stable output array.',
    timeComplexity: { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)' },
    spaceComplexity: 'O(n + k)',
    operations: [
      { name: 'Count keys (including initialization)', time: 'O(n + k)', space: 'O(k)' },
      { name: 'Compute prefix sums', time: 'O(k)', space: 'O(1)' },
      { name: 'Place items in output', time: 'O(n)', space: 'O(n)' },
    ],
  },
  {
    id: 'radix-sort',
    monogram: 'RS',
    name: 'Radix Sort',
    kind: 'algorithm',
    category: 'Sorting',
    insight: 'A stable counting pass sorts n items by one base-b digit. Processing all d digits from least to most significant completes the sort.',
    timeComplexity: { best: 'O(d · (n + b))', average: 'O(d · (n + b))', worst: 'O(d · (n + b))' },
    spaceComplexity: 'O(n + b)',
    operations: [
      { name: 'Stable counting pass for one digit', time: 'O(n + b)', space: 'O(n + b)' },
      { name: 'Sort all d digits', time: 'O(d · (n + b))', space: 'O(n + b)' },
    ],
  },
  {
    id: 'binary-search',
    monogram: 'BN',
    name: 'Binary Search',
    kind: 'algorithm',
    category: 'Searching',
    insight:
      'Halving a monotonic domain drops search time from O(n) to O(log n) using constant iterative space and three pointer variables.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(1) iter · O(log n) rec',
    operations: [
      { name: 'Exact Target Search', time: 'O(log n)', space: 'O(1)' },
      { name: 'Lower / Upper Bound', time: 'O(log n)', space: 'O(1)' },
      { name: 'Search on Monotonic Answer', time: 'O(log R · check)', space: 'O(1)' },
    ],
  },
  {
    id: 'bfs',
    monogram: 'BF',
    name: 'Breadth-First Search (BFS)',
    kind: 'algorithm',
    category: 'Graphs',
    insight: 'A queue visits vertices by distance from the start. With adjacency lists, a full traversal scans each vertex and edge.',
    timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' },
    spaceComplexity: 'O(V)',
    operations: [
      { name: 'Enqueue or dequeue one vertex', time: 'O(1)', space: 'O(1)' },
      { name: 'Traverse graph', time: 'O(V + E)', space: 'O(V)' },
      { name: 'Find unweighted shortest paths', time: 'O(V + E)', space: 'O(V)' },
    ],
  },
  {
    id: 'dfs',
    monogram: 'DF',
    name: 'Depth-First Search (DFS)',
    kind: 'algorithm',
    category: 'Graphs',
    insight: 'A stack or recursive call follows one branch before backtracking. A full traversal uses adjacency lists and a visited set.',
    timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' },
    spaceComplexity: 'O(V)',
    operations: [
      { name: 'Visit a vertex and scan neighbors', time: 'O(1 + degree)', space: 'O(1)' },
      { name: 'Traverse graph', time: 'O(V + E)', space: 'O(V)' },
      { name: 'Topological sort of a DAG', time: 'O(V + E)', space: 'O(V)' },
    ],
  },
  {
    id: 'dijkstra',
    monogram: 'DJ',
    name: 'Dijkstra',
    kind: 'algorithm',
    category: 'Graphs',
    insight: 'For nonnegative edge weights, an indexed binary min-heap selects the nearest unsettled vertex. Space excludes the input adjacency lists.',
    timeComplexity: { best: 'O(V) isolated source', average: 'O((V + E) log V) bound', worst: 'O((V + E) log V)' },
    spaceComplexity: 'O(V)',
    operations: [
      { name: 'Decrease a heap key', time: 'O(log V)', space: 'O(1)' },
      { name: 'Extract nearest vertex', time: 'O(log V)', space: 'O(1)' },
      { name: 'Single-source shortest paths', time: 'O((V + E) log V)', space: 'O(V)' },
    ],
  },
  {
    id: 'bellman-ford',
    monogram: 'BF',
    name: 'Bellman-Ford',
    kind: 'algorithm',
    category: 'Graphs',
    insight: 'Repeated passes relax every edge. Stop when a pass makes no changes. One extra pass detects a reachable negative cycle.',
    timeComplexity: { best: 'O(V + E)', average: 'O(V · E + V) bound', worst: 'O(V · E + V)' },
    spaceComplexity: 'O(V)',
    operations: [
      { name: 'Relax one edge', time: 'O(1)', space: 'O(1)' },
      { name: 'Scan all edges', time: 'O(E)', space: 'O(1)' },
      { name: 'Single-source shortest paths', time: 'O(V · E + V)', space: 'O(V)' },
    ],
  },
  {
    id: 'floyd-warshall',
    monogram: 'FW',
    name: 'Floyd-Warshall',
    kind: 'algorithm',
    category: 'Graphs',
    insight: 'For each possible intermediate vertex, update every pair of distances in a V by V matrix.',
    timeComplexity: { best: 'O(V³)', average: 'O(V³)', worst: 'O(V³)' },
    spaceComplexity: 'O(V²)',
    operations: [
      { name: 'Update one pair', time: 'O(1)', space: 'O(1)' },
      { name: 'Compute all-pairs distances', time: 'O(V³)', space: 'O(V²) matrix' },
      { name: 'Lookup computed distance', time: 'O(1)', space: 'O(1)' },
    ],
  },
  {
    id: 'dynamic-programming',
    monogram: 'DP',
    name: 'Dynamic Programming (DP)',
    kind: 'algorithm',
    category: 'Paradigms',
    insight:
      'Caching overlapping subproblems trades memory for saved states for polynomial time proportional to State count × Transition cost, often compressing further to a rolling row or a few variables.',
    timeComplexity: {
      best: 'O(States · Transitions)',
      average: 'O(States · Transitions)',
      worst: 'O(States · Transitions)',
    },
    spaceComplexity: 'O(States) · O(1) rolling',
    operations: [
      { name: 'Top-Down Memoization', time: 'O(States · Trans)', space: 'O(States + Depth)' },
      { name: 'Bottom-Up Tabulation', time: 'O(States · Trans)', space: 'O(States)' },
      { name: 'Space-Compressed DP', time: 'O(States · Trans)', space: 'O(1) or O(Row)' },
    ],
  },
  {
    id: 'backtracking-bitmask',
    monogram: 'BT',
    name: 'Backtracking & Bit Manipulation',
    kind: 'algorithm',
    category: 'Paradigms',
    insight:
      'State-space search branches exponentially across O(2ⁿ) or O(n!) outcomes while mutating a linear-depth call stack; register bit operations settle in O(1) time and constant space.',
    timeComplexity: {
      best: 'O(1) bit op',
      average: 'O(2ⁿ) subsets · O(n!) perms',
      worst: 'O(n!)',
    },
    spaceComplexity: 'O(n) stack · O(1) bit ops',
    operations: [
      { name: 'Subset Enumeration', time: 'O(n · 2ⁿ)', space: 'O(n) stack' },
      { name: 'Permutation Search', time: 'O(n · n!)', space: 'O(n) stack' },
      { name: 'Bit Check / Set / Clear / Toggle', time: 'O(1)', space: 'O(1)' },
    ],
  },
];
