// You are given a string s, find the longest palindromic subsequence's length in s.

// A subsequence is a sequence that can be derived from another sequence by deleting some or no elements without changing the order of the remaining elements.

class Solution {
  /**
   * @param {string} s
   * @return {number}
   */
  longestPalindromeSubseq(s: string): number {
    const dp = Array.from({ length: s.length }, () => Array(s.length).fill(0));

    for (let i = 0; i < s.length; i++) {
      dp[i]![i] = 1;
    }

    for (let left = s.length - 1; left >= 0; left--) {
      for (let right = left + 1; right < s.length; right++) {
        if (s[left] === s[right]) {
          dp[left][right] = 2 + (dp[left + 1][right - 1] ?? 0);
        } else {
          dp[left][right] = Math.max(dp[left + 1][right], dp[left][right - 1]);
        }
      }
    }

    return dp[0]![s.length - 1]!;
  }

  longestPalindromeSubseqMemo(s: string): number {
    let best = 0;
    let cache = new Map<string, number>();

    const expand = (left: number, right: number): number => {
      if (left < 0 || right >= s.length) {
        return 0;
      }

      let key = `${left}-${right}`;
      if (cache.has(key)) {
        return cache.get(key)!;
      }

      let result = 0;
      if (s[left] === s[right]) {
        result = (left === right ? 1 : 2) + expand(left - 1, right + 1);
      } else {
        result = Math.max(expand(left - 1, right), expand(left, right + 1));
      }

      best = Math.max(best, result);

      cache.set(key, result);
      return result;
    };

    for (let i = 0; i < s.length; i++) {
      expand(i, i);
      expand(i, i + 1);
    }

    return best;
  }
}

const r1 = new Solution().longestPalindromeSubseq("bbbab");
console.log(r1);
