// You are given an array of binary strings strs and two integers m and n.

// Return the size of the largest subset of strs such that there are at most m 0's and n 1's in the subset.

// A set x is a subset of a set y if all elements of x are also elements of y.

class Solution {
  /**
   * @param {string[]} strs
   * @param {number} m
   * @param {number} n
   * @return {number}
   */
  count(strs: string[], index: number): [number, number] {
    let zeros = 0;
    let ones = 0;
    for (const char of strs[index]!) {
      if (char === "0") {
        zeros++;
      } else if (char === "1") {
        ones++;
      }
    }
    return [zeros, ones];
  }

  findMaxForm(strs: string[], m: number, n: number): number {
    const ZEROS = m;
    const ONES = n;
    const dp: number[][][] = Array.from({ length: strs.length + 1 }, () =>
      Array.from({ length: ZEROS + 1 }, () =>
        Array.from({ length: ONES + 1 }, () => 0),
      ),
    );
    for (let i = strs.length - 1; i >= 0; i--) {
      const [zeros, ones] = this.count(strs, i);
      for (let iz = 0; iz <= ZEROS; iz++) {
        for (let io = 0; io <= ONES; io++) {
          const skip = dp[i + 1]![iz]![io]!;

          const newZerosRem = iz - zeros;
          const newOnesRem = io - ones;

          const take =
            newZerosRem >= 0 && newOnesRem >= 0
              ? 1 + dp[i + 1]![newZerosRem]![newOnesRem]!
              : 0;

          dp[i]![iz]![io] = Math.max(skip, take);
        }
      }
    }
    return dp[0]![ZEROS]![ONES]!;
  }

  findMaxFormMemo(strs: string[], m: number, n: number): number {
    const cache = new Map<string, number>();

    const find = (index: number, zerosRem: number, onesRem: number): number => {
      if (index >= strs.length) {
        return 0;
      }

      const key = `${index}-${zerosRem}-${onesRem}`;
      if (cache.has(key)) {
        return cache.get(key)!;
      }

      const skip = find(index + 1, zerosRem, onesRem);

      const [zeros, ones] = this.count(strs, index);
      const newZerosRem = zerosRem - zeros;
      const newOnesRem = onesRem - ones;
      const take =
        newZerosRem >= 0 && newOnesRem >= 0
          ? 1 + find(index + 1, newZerosRem, newOnesRem)
          : 0;

      const value = Math.max(skip, take);
      cache.set(key, value);

      return value;
    };

    return find(0, m, n);
  }
}

// const r4 = new Solution().findMaxForm(
//   [
//     "010",
//     "1010",
//     "001",
//     "100",
//     "0101",
//     "101",
//     "1100",
//     "0011",
//     "000",
//     "001",
//     "010",
//     "011",
//     "110",
//     "111",
//     "10101",
//     "10110",
//     "01110",
//     "10011",
//     "11111",
//     "00",
//     "01",
//     "10",
//     "11",
//     "0",
//     "1",
//     "1000",
//     "1001",
//     "1011",
//   ],
//   25,
//   35,
// );
// console.log(r4);

// const r3 = new Solution().findMaxForm(["10", "0001", "111001", "1", "0"], 4, 3);
// console.log(r3);

const r2 = new Solution().findMaxForm(["10", "0", "1"], 1, 1);
console.log(r2);

const r1 = new Solution().findMaxForm(["10", "0001", "111001", "1", "0"], 5, 3);
console.log(r1);
