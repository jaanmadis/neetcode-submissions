// You are given a 2D integer array intervals, where intervals[i] = [left_i, right_i] represents the ith interval starting at left_i and ending at right_i (inclusive).

// You are also given an integer array of query points queries. The result of query[j] is the length of the shortest interval i such that left_i <= queries[j] <= right_i. If no such interval exists, the result of this query is -1.

// Return an array output where output[j] is the result of query[j].

// Note: The length of an interval is calculated as right_i - left_i + 1.

type HeapValue<T> = {
  val: number;
  data: T;
};

interface IHeap<T> {
  add(value: HeapValue<T>): void;
  peek(): HeapValue<T> | undefined;
  remove(): HeapValue<T> | undefined;
  size(): number;
}

class MinHeap<T> implements IHeap<T> {
  private nodes: HeapValue<T>[] = [];

  public add(value: HeapValue<T>): void {
    this.nodes.push(value);

    // Heapify up, promote new node to parent.
    let nodeIndex = this.nodes.length - 1;
    while (nodeIndex > 0) {
      // Get parent index.
      const parentIndex = Math.floor((nodeIndex - 1) / 2);
      // Is parent is smaller.
      if (this.nodes[nodeIndex]!.val < this.nodes[parentIndex]!.val) {
        // Flip parent and child.
        const temp = this.nodes[parentIndex]!;
        this.nodes[parentIndex] = this.nodes[nodeIndex]!;
        this.nodes[nodeIndex]! = temp!;
        // Run the same logic with node's new position in the heap.
        nodeIndex = parentIndex;
      } else {
        break;
      }
    }
  }

  public peek(): HeapValue<T> | undefined {
    return this.nodes[0];
  }

  public remove(): HeapValue<T> | undefined {
    if (this.nodes.length === 0) {
      return undefined;
    }

    // Pop the head.
    const result = this.nodes[0];

    // Put last value as new head.
    // Unless heap only had 1 element.
    const last = this.nodes.pop()!;
    if (this.nodes.length > 0) {
      this.nodes[0] = last;
    }

    // Heapify down, promote one child to parent.
    let nodeIndex = 0;
    while (nodeIndex < this.nodes.length) {
      // Get child indices.
      const leftChildIndex = nodeIndex * 2 + 1;
      const rightChildIndex = nodeIndex * 2 + 2;

      // There is no left child, stop.
      if (leftChildIndex >= this.nodes.length) {
        break;
      }

      // Assume left is smaller...
      let smallerChildIndex = leftChildIndex;

      // ...unless right is smaller.
      if (
        rightChildIndex < this.nodes.length &&
        this.nodes[rightChildIndex]!.val < this.nodes[leftChildIndex]!.val
      ) {
        smallerChildIndex = rightChildIndex;
      }

      // Parent is already smaller than child, stop.
      if (this.nodes[nodeIndex]!.val <= this.nodes[smallerChildIndex]!.val) {
        break;
      }

      // Flip parent and smaller child.
      const temp = this.nodes[nodeIndex]!;
      this.nodes[nodeIndex] = this.nodes[smallerChildIndex]!;
      this.nodes[smallerChildIndex] = temp;

      // Run the same logic with parent's new position in the heap.
      nodeIndex = smallerChildIndex;
    }
    return result;
  }

  public size(): number {
    return this.nodes.length;
  }
}

class Solution {
  /**
   * @param {number[][]} intervals
   * @param {number[]} queries
   * @return {number[]}
   */
  minInterval(intervals: number[][], queries: number[]): number[] {
    // Sort the intervals, sort the queries preserving original index
    // Construct minheap to organize the intervals that fit the current query.
    // Prepare result array.
    intervals.sort((a, b) => a[0]! - b[0]!);
    const sortedQueries = queries
      .map((query, index) => [query, index])
      .sort((a, b) => a[0]! - b[0]!);
    const intervalHeap = new MinHeap<number[]>();
    const result = Array(queries.length).fill(-1);

    // Walk the sorted queries and intervals once
    let i = 0;
    for (const query of sortedQueries) {
      // Remove early intervals that ended before query time.
      while (intervalHeap.peek()?.data[1]! < query[0]!) {
        intervalHeap.remove();
      }
      // Add intervals that query fits in.
      while (i < intervals.length) {
        const interval = intervals[i]!;
        if (interval[0]! <= query[0]! && query[0]! <= interval[1]!) {
          intervalHeap.add({
            val: interval[1]! - interval[0]! + 1,
            data: interval,
          });
        } else if (query[0]! < interval[0]!) {
          break;
        }
        i++;
      }

      // Write best result. Leave default -1 if there is no fit.
      const best = intervalHeap.peek();
      if (best) {
        result[query[1]!] = best.val;
      }
    }
    return result;
  }
}

const r2 = new Solution().minInterval(
  [
    [4, 5],
    [5, 8],
    [1, 9],
    [8, 10],
    [1, 6],
  ],
  [7, 9, 3, 9, 3],
);

const r1 = new Solution().minInterval(
  [
    [1, 3],
    [2, 3],
    [3, 7],
    [6, 6],
  ],
  [2, 3, 1, 7, 6, 8],
);
