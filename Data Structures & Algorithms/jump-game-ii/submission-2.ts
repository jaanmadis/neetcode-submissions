// You are given an array of integers nums, where nums[i] represents the maximum length of a jump towards the right from index i. For example, if you are at nums[i], you can jump to any index i + j where:

// j <= nums[i]
// i + j < nums.length
// You are initially positioned at nums[0].

// Return the minimum number of jumps to reach the last position in the array (index nums.length - 1). You may assume there is always a valid answer.

type GraphEdge = {
  val: number;
  next: GraphNode;
};

type GraphNode = {
  val: number;
  edges: GraphEdge[];
};

type MinHeapValue = {
  node: GraphNode;
  min: number;
};

class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  jump(nums: number[]): number {
    let result = 0;
    let left = 0;
    let right = 0;
    while (right < nums.length - 1) {
      let far = 0;
      for (let i = left; i <= right; i++) {
        far = Math.max(far, i + nums[i]!);
      }
      left = right + 1;
      right = far;
      result++;
    }
    return result;
  }

  jumpDijkstra(nums: number[]): number {
    const nodes = new Map<number, GraphNode>();
    for (let i = 0; i < nums.length; i++) {
      nodes.set(i, { val: i, edges: [] });
    }
    for (let i = 0; i < nums.length; i++) {
      const node = nodes.get(i)!;
      const jump = nums[i]!;
      for (let j = i + 1; j <= Math.min(i + jump, nums.length - 1); j++) {
        node.edges.push({ val: 1, next: nodes.get(j)! });
      }
    }

    const minHeap: MinHeapValue[] = [{ node: nodes.get(0)!, min: 0 }];
    const results = new Map<GraphNode, number>();

    while (minHeap.length > 0) {
      const next = minHeap.pop()!;

      if (results.has(next.node)) {
        continue;
      }
      results.set(next.node, next.min);

      for (const edge of next.node.edges) {
        minHeap.push({ node: edge.next, min: edge.val + next.min });
      }

      minHeap.sort((a, b) => b.min - a.min);
    }

    return results.get(nodes.get(nums.length - 1)!)!;
  }
}

console.log(new Solution().jump([2, 4, 1, 1, 1, 1]));
