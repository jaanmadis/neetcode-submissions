// There are n airports, labeled from 0 to n - 1, which are connected by some flights. You are given an array flights where flights[i] = [from_i, to_i, price_i] represents a one-way flight from airport from_i to airport to_i with cost price_i. You may assume there are no duplicate flights and no flights from an airport to itself.

// You are also given three integers src, dst, and k where:

// src is the starting airport
// dst is the destination airport
// src != dst
// k is the maximum number of stops you can make (not including src and dst)
// Return the cheapest price from src to dst with at most k stops, or return -1 if it is impossible.

type GraphEdge = {
  to: GraphNode;
  val: number;
};

type GraphNode = {
  val: number;
  edges: GraphEdge[];
};

type MinHeapValue = {
  node: GraphNode;
  val: number;
  hops: number;
};

class Solution {
  /**
   * @param {number} n
   * @param {number[][]} flights
   * @param {number} src
   * @param {number} dst
   * @param {number} k
   * @return {number}
   */
  findCheapestPrice(
    n: number,
    flights: number[][],
    src: number,
    dst: number,
    k: number,
  ): number {
    const nodes = new Map<number, GraphNode>();
    for (let i = 0; i < n; i++) {
      nodes.set(i, { val: i, edges: [] });
    }
    for (const flight of flights) {
      const from = nodes.get(flight[0]!)!;
      const to = nodes.get(flight[1]!)!;
      const val = flight[2]!;
      from.edges.push({ to, val });
    }
    for (const node of nodes.values()) {
      console.log(`Node: ${node.val}`);
      node.edges.forEach((edge) => {
        console.log(`to: ${edge.to.val}, val: ${edge.val}`);
      });
    }
    const minHeap: MinHeapValue[] = [
      { node: nodes.get(src)!, val: 0, hops: 0 },
    ];
    const best = new Map<string, number>();
    while (minHeap.length > 0) {
      const curr = minHeap.pop()!;

      if (curr.node.val === dst) {
        return curr.val;
      }

      if (curr.hops === k + 1) {
        continue;
      }

      for (const edge of curr.node.edges) {
        const nextCost = edge.val + curr.val;
        const nextHops = curr.hops + 1;
        const key = `${edge.to.val}-${nextHops}`;

        if (nextCost < (best.get(key) ?? Infinity)) {
          best.set(key, nextCost);
          minHeap.push({
            node: edge.to,
            val: nextCost,
            hops: curr.hops + 1,
          });
        }
      }
      minHeap.sort((a, b) => b.val - a.val);
    }
    return -1;
  }
}

new Solution().findCheapestPrice(
  4,
  [
    [0, 1, 1],
    [0, 2, 5],
    [1, 2, 1],
    [2, 3, 1],
  ],
  0,
  3,
  1,
);

new Solution().findCheapestPrice(
  4,
  [
    [0, 1, 200],
    [1, 2, 100],
    [1, 3, 300],
    [2, 3, 100],
  ],
  0,
  3,
  1,
);
