// You are given an array of integers stones where stones[i] is the weight of the ith stone.

// We are playing a game with the stones. On each turn, we choose any two stones and smash them together. Suppose the stones have weights x and y with x <= y. The result of this smash is:

// If x == y, both stones are destroyed, and
// If x != y, the stone of weight x is destroyed, and the stone of weight y has new weight y - x.
// At the end of the game, there is at most one stone left.

// Return the smallest possible weight of the left stone. If there are no stones left, return 0.

class Solution {
  /**
   * @param {number[]} stones
   * @return {number}
   */
  lastStoneWeightII(stones: number[]): number {
    const sum = stones.reduce((a, b) => a + b, 0);
    const idealPile = Math.floor(sum / 2);
    const dp = Array.from({ length: stones.length + 1 }, () =>
      Array(idealPile + 1).fill(0),
    );
    const i = dp.length - 1;
    for (let rem = 0; rem <= idealPile; rem++) {
      dp[i]![rem]! = rem;
    }
    for (let index = dp.length - 2; index >= 0; index--) {
      for (let rem = 0; rem <= idealPile; rem++) {
        const skip = dp[index + 1]![rem]!;
        const take =
          rem - stones[index]! >= 0
            ? dp[index + 1]![rem - stones[index]!]!
            : Infinity;
        dp[index]![rem]! = Math.min(Math.abs(skip), Math.abs(take));
      }
    }
    const actualPile1 = idealPile - dp[0]![idealPile]!;
    const actualPile2 = sum - actualPile1;
    return Math.abs(actualPile1 - actualPile2);
  }

  lastStoneWeightIIMemo(stones: number[]): number {
    const cache = new Map<string, number>();

    const find = (index: number, rem: number): number => {
      if (index >= stones.length) {
        return Math.abs(rem);
      }

      const key = `${index}-${rem}`;
      if (cache.has(key)) {
        return cache.get(key)!;
      }

      const skip = find(index + 1, rem);
      const take = find(index + 1, rem - stones[index]!);

      const value = Math.min(Math.abs(skip), Math.abs(take));
      cache.set(key, value);

      return value;
    };

    const sum = stones.reduce((a, b) => a + b, 0);
    const idealPile = Math.floor(sum / 2);
    const actualPile1 = idealPile - find(0, idealPile);
    const actualPile2 = sum - actualPile1;
    return Math.abs(actualPile1 - actualPile2);
  }
}

const r3 = new Solution().lastStoneWeightII([
  89, 23, 100, 93, 82, 98, 91, 85, 33, 95, 72, 98, 63, 46, 17, 91, 92, 72, 77,
  79, 99, 96, 55, 72, 24, 98, 79, 93, 88, 92,
]);
console.log(r3);

const r2 = new Solution().lastStoneWeightII([7, 1]);
console.log(r2);

const r1 = new Solution().lastStoneWeightII([2, 4, 1, 5, 6, 3]);
console.log(r1);
