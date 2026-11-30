// Given a string s of lowercase English letters, return the string left after removing every occurrence of the vowels a, e, i, o, and u. Keep the remaining letters in their original order.

class Solution {
  removeVowels(s: string): string {
    return [...s]
      .filter(
        (char) =>
          char !== "a" &&
          char !== "e" &&
          char !== "i" &&
          char !== "o" &&
          char !== "u",
      )
      .join("");
  }
}

const s = new Solution().removeVowels("hello");
console.log(s);
