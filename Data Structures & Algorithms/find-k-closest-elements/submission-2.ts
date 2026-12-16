// You are given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array. The result should also be sorted in ascending order.

// An integer a is closer to x than an integer b if:

// |a - x| < |b - x|, or
// |a - x| == |b - x| and a < b

type minHeapValue = {
  dist: number;
  index: number;
};

class Solution {
  /**
   * @param {number[]} arr
   * @param {number} k
   * @param {number} x
   * @return {number[]}
   */
  findClosestElements(arr: number[], k: number, x: number): number[] {
    let minWindowStart = 0;
    let maxWindowStart = arr.length - k;
    while (minWindowStart < maxWindowStart) {
      const midWindowStart = Math.floor((minWindowStart + maxWindowStart) / 2);
      const midWindowStartVal = arr[midWindowStart]!;
      const midWindowAfterVal = arr[midWindowStart + k]!;
      if (x - midWindowStartVal > midWindowAfterVal - x) {
        minWindowStart = midWindowStart + 1;
      } else {
        maxWindowStart = midWindowStart;
      }
    }
    return arr.slice(minWindowStart, minWindowStart + k);
  }

  findClosestElements2(arr: number[], k: number, x: number): number[] {
    const minHeap: minHeapValue[] = [];
    for (let i = 0; i < arr.length; i++) {
      const curr = Math.abs(arr[i]! - x);
      minHeap.push({ dist: curr, index: i });
    }
    minHeap.sort((a, b) => {
      const distDiff = b.dist - a.dist;
      return distDiff !== 0 ? distDiff : b.index - a.index;
    });
    const result: number[] = [];
    while (result.length < k) {
      const val = minHeap.pop()!;
      result.push(arr[val.index]!);
    }
    return result.sort((a, b) => a - b);
  }
}

console.log(
  new Solution().findClosestElements([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 2, 4),
);
console.log(new Solution().findClosestElements([2, 4, 5, 8], 2, 6));
console.log(new Solution().findClosestElements([2, 3, 4], 3, 1));
console.log(
  new Solution().findClosestElements(
    [-50, -40, -30, -20, -10, 0, 10, 20],
    4,
    -15,
  ),
);
