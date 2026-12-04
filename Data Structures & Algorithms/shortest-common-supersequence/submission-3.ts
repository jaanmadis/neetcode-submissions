// You are given two strings str1 and str2, return the shortest string that has both str1 and str2 as subsequences. If there are multiple valid strings, return any of them.

// A string s is a subsequence of string t if deleting some number of characters from t (possibly 0) results in the string s.

class Solution {
  /**
   * @param {string} str1
   * @param {string} str2
   * @return {string}
   */
  shortestCommonSupersequence(str1: string, str2: string): string {
    const cache = new Map<string, string>();

    const find = (i1: number, i2: number): string => {
      if (i2 >= str2.length) {
        return str1.slice(i1);
      }
      if (i1 >= str1.length) {
        return str2.slice(i2);
      }

      const key = `${i1}-${i2}`;
      if (cache.has(key)) {
        return cache.get(key)!;
      }

      let result = "";
      if (str1[i1] === str2[i2]) {
        result = str1[i1] + find(i1 + 1, i2 + 1);
      } else {
        const skip1 = str1[i1] + find(i1 + 1, i2);
        const skip2 = str2[i2] + find(i1, i2 + 1);
        result = skip1.length <= skip2.length ? skip1 : skip2;
      }

      cache.set(key, result);
      return result;
    };

    return find(0, 0);
  }
}

const r3 = new Solution().shortestCommonSupersequence(
  "akjwnkjflkakllalsjakjslajd",
  "cbkjwnkjwkjwej",
);
console.log(r3);

const r2 = new Solution().shortestCommonSupersequence("aaaaaaaa", "aaaaaaaa");
console.log(r2);

const r1 = new Solution().shortestCommonSupersequence("abac", "cab");
console.log(r1);
