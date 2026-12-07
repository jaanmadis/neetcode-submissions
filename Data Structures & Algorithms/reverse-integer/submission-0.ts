// You are given a signed 32-bit integer x.

// Return x after reversing each of its digits. After reversing, if x goes outside the signed 32-bit integer range [-2^31, 2^31 - 1], then return 0 instead.

// Solve the problem without using integers that are outside the signed 32-bit integer range.

class Solution {
  /**
   * @param {number} x
   * @return {number}
   */
  reverse(x: number): number {
    const EDGENUMS = 214748364;
    const MAXLAST = 7;
    const MINLAST = 8;
    let num = Math.abs(x);
    let sign = Math.sign(x);
    let result = 0;
    while (num !== 0) {
      let digit = num % 10;
      if (
        result > EDGENUMS ||
        (result === EDGENUMS && sign === 1 && digit > MAXLAST) ||
        (result === EDGENUMS && sign === -1 && digit > MINLAST)
      ) {
        return 0;
      }
      result = result * 10 + digit;
      num = Math.trunc(num / 10);
    }
    return sign * result;
  }
}

console.log(new Solution().reverse(1234));
console.log(new Solution().reverse(-123));

console.log(new Solution().reverse(6463847412));
console.log(new Solution().reverse(7463847412));
console.log(new Solution().reverse(8463847412));
console.log(new Solution().reverse(9463847412));

console.log(new Solution().reverse(-6463847412));
console.log(new Solution().reverse(-7463847412));
console.log(new Solution().reverse(-8463847412));
console.log(new Solution().reverse(-9463847412));
