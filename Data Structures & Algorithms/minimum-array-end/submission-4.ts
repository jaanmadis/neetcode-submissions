// You are given two integers n and x.
// You have to construct an array of positive integers nums of size n where for every
// 0 <= i < n - 1, nums[i + 1] is greater than nums[i], and the result of the bitwise AND operation between all elements of nums is x.

// Return the minimum possible value of nums[n - 1].

class Solution {
  /**
   * @param {number} n
   * @param {number} x
   * @return {number}
   */

  minEnd(n: number, x: number): number {
  let result = BigInt(x);

  let iX = 1n;
  let iN = BigInt(n - 1);

  while (iN > 0n) {
    if ((iX & result) === 0n) {
      if ((iN & 1n) === 1n) {
        result = result | iX;
      }
      iN = iN >> 1n;
    }
    iX = iX << 1n;
  }

  return Number(result);
}
  minEndX(n: number, x: number): number {
    let result = x;

    let iX = 1;
    let iN = 1;

    while (iN < n) {
      if ((iX & x) === 0) {
        if ((iN & (n - 1)) === 1) {
          result = result | iX;
        }
        iN = iN << 1;
      }
      iX = iX << 1;
    }

    return result;
  }

  minEnd2(n: number, x: number): number {
    let num = BigInt(x);
    for (let i = 1; i < n; i++) {
      num = (num + 1n) | BigInt(x);
    }
    return Number(num);
  }

  minEnd3(n: number, x: number): number {
    const arr = [x];
    let i = x + 1;
    while (arr.length < n) {
      if ((i & x) === x) {
        arr.push(i);
      }
      i++;
    }
    return arr[arr.length - 1]!;
  }
}

console.log(new Solution().minEnd(3, 2));
console.log(new Solution().minEnd(5, 3));
console.log(new Solution().minEnd(67108863, 100000000));
console.log(new Solution().minEnd(72491516, 30095903));
console.log(new Solution().minEnd(1, 1));
