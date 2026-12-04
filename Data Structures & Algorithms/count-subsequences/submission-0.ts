// You are given two strings s and t, both consisting of english letters.

// Return the number of distinct subsequences of s which are equal to t.

class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {number}
   */
  numDistinct(s: string, t: string): number {
    const cache = new Map<string, number>();

    const find = (is: number, it: number): number => {
      if (it >= t.length) {
        return 1;
      }

      if (is >= s.length) {
        return 0;
      }

      const key = `${is}-${it}`;
      if (cache.has(key)) {
        return cache.get(key)!;
      }

      let result = 0;

      if (s.charAt(is) !== t.charAt(it)) {
        result = find(is + 1, it);
      } else if (s.charAt(is) === t.charAt(it)) {
        result = find(is + 1, it + 1);
        result += find(is + 1, it);
      }

      cache.set(key, result);

      return result;
    };

    return find(0, 0);
  }
}

const r2 = new Solution().numDistinct("xxyxy", "xy");
console.log(r2);

const r1 = new Solution().numDistinct("caaat", "cat");
console.log(r1);
