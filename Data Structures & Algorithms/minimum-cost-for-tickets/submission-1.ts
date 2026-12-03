// You have planned some train traveling one year in advance. The days of the year in which you will travel are given as an integer array days. Each day is an integer from 1 to 365.

// Train tickets are sold in three different ways:

// a 1-day pass is sold for costs[0] dollars,

// a 7-day pass is sold for costs[1] dollars, and

// a 30-day pass is sold for costs[2] dollars.
// The passes allow that many days of consecutive travel.

// For example, if we get a *7-day pass on day 2, then we can travel for 7 days: 2, 3, 4, 5, 6, 7, and 8.

// Return the minimum number of dollars you need to travel every day in the given list of days.

class Solution {
  /**
   * @param {number[]} days
   * @param {number[]} costs
   * @return {number}
   */

  getNextIndex(days: number[], curr: number, delta: number): number {
    const lookFor = days[curr]! + delta;
    let i = curr + 1;
    while (i < days.length) {
      if (days[i]! >= lookFor) {
        return i;
      }
      i++;
    }
    return Infinity;
  }

  mincostTickets2(days: number[], costs: number[]): number {
    return 1;
    // if (index >= days.length) {
    //   return 0;
    // }
    // if (cache.has(index)) {
    //   return cache.get(index)!;
    // }
    // const choose1 = costs[0]! + find(index + 1);
    // const choose7 = costs[1]! + find(this.getNextIndex(days, index, 7));
    // const choose30 = costs[2]! + find(this.getNextIndex(days, index, 30));
    // const value = Math.min(choose1, choose7, choose30);
    // cache.set(index, value);
    // return value;
  }

  mincostTickets(days: number[], costs: number[]): number {
    const cache = new Map<number, number>();

    const find = (index: number): number => {
      if (index >= days.length) {
        return 0;
      }

      if (cache.has(index)) {
        return cache.get(index)!;
      }

      const choose1 = costs[0]! + find(index + 1);
      const choose7 = costs[1]! + find(this.getNextIndex(days, index, 7));
      const choose30 = costs[2]! + find(this.getNextIndex(days, index, 30));

      const value = Math.min(choose1, choose7, choose30);
      cache.set(index, value);

      return value;
    };

    return find(0);
  }
}

const r2 = new Solution().mincostTickets(
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 30, 31],
  [2, 7, 15],
);
console.log(r2);

const r1 = new Solution().mincostTickets([1, 4, 6, 7, 8, 20], [2, 7, 15]);
console.log(r1);
