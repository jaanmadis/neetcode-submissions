// You are given a string s which contains only three types of characters: '(', ')' and '*'.

// Return true if s is valid, otherwise return false.

// A string is valid if it follows all of the following rules:

// Every left parenthesis '(' must have a corresponding right parenthesis ')'.
// Every right parenthesis ')' must have a corresponding left parenthesis '('.
// Left parenthesis '(' must go before the corresponding right parenthesis ')'.
// A '*' could be treated as a right parenthesis ')' character or a left parenthesis '(' character, or as an empty string "".

class Solution {
  /**
   * @param {string} s
   * @return {boolean}
   */
  checkValidString(s: string): boolean {
    // Maintain minimum possible open brackets and maximum possible open brackets
    // At wildcard
    // for minimum assume that the wildcard closes a bracket
    // for minimum assume that the wildcard opens a bracket
    // Don't allow minimum to become negative
    // If maximum becomes negative, then it is impossible to balance the brackets.
    // If minimum ends up as zero and maximum positive, then we're valid.
    let openMin = 0;
    let openMax = 0;
    for (const char of s) {
      if (char === "(") {
        openMin++;
        openMax++;
      } else if (char === ")") {
        openMin = Math.max(0, openMin - 1);
        openMax--;
      } else if (char === "*") {
        openMin = Math.max(0, openMin - 1);
        openMax++;
      }
      if (openMax < 0) {
        return false;
      }
    }
    return openMin === 0;
  }
}

console.log(new Solution().checkValidString("))*)))"));
console.log(
  new Solution().checkValidString(
    "(((()))())))*))())()(**(((())(()(*()((((())))*())(())*(*(()(*)))()*())**((()(()))())(*(*))*))())",
  ),
);
console.log(new Solution().checkValidString("((**)"));
console.log(new Solution().checkValidString(""));
console.log(new Solution().checkValidString(")"));
console.log(new Solution().checkValidString("("));
console.log(new Solution().checkValidString("()"));
console.log(new Solution().checkValidString("(())"));
console.log(new Solution().checkValidString("(()))"));
console.log(new Solution().checkValidString("(((()))"));
