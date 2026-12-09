// You are given a 2D array of integers triplets, where triplets[i] = [ai, bi, ci] represents the ith triplet. You are also given an array of integers target = [x, y, z] which is the triplet we want to obtain.

// To obtain target, you may apply the following operation on triplets zero or more times:

// Choose two different triplets triplets[i] and triplets[j] and update triplets[j] to become [max(ai, aj), max(bi, bj), max(ci, cj)].
// * E.g. if triplets[i] = [1, 3, 1] and triplets[j] = [2, 1, 2], triplets[j] will be updated to [max(1, 2), max(3, 1), max(1, 2)] = [2, 3, 2].

// Return true if it is possible to obtain target as an element of triplets, or false otherwise.

class Solution {
  /**
   * @param {number[][]} triplets
   * @param {number[]} target
   * @return {boolean}
   */
  mergeTriplets(triplets: number[][], target: number[]): boolean {
    // Remove useless triplets that would make one of the target values too large.
    // eg. target = [1,2,3] and triplet = [99,1,1] can't be used, since it'll make the first value 99.
    const filtered = triplets.filter(
      (triplet) =>
        triplet[0]! <= target[0]! &&
        triplet[1]! <= target[1]! &&
        triplet[2]! <= target[2]!,
    );

    // We can get the target triplet if we have any triplet that has the target value.
    // eg. target = [1,2,3] and triplets [>1<, 1, 1], [0, >2<, 0], [0, 1, >3<] can be used to get the target.

    let found0 = false;
    let found1 = false;
    let found2 = false;
    for (const triplet of filtered) {
      found0 = found0 || triplet[0]! === target[0]!;
      found1 = found1 || triplet[1]! === target[1]!;
      found2 = found2 || triplet[2]! === target[2]!;
      if (found0 && found1 && found2) {
        return true;
      }
    }
    return false;
  }
}

console.log(
  new Solution().mergeTriplets(
    [
      [99, 2, 3],
      [1, 99, 3],
      [1, 2, 99],
      [99, 99, 99],
      [1, 2, 3],
      [7, 1, 1],
    ],
    [7, 2, 3],
  ),
);
