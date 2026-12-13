// There are n gas stations along a circular route. You are given two integer arrays gas and cost where:

// gas[i] is the amount of gas at the ith station.
// cost[i] is the amount of gas needed to travel from the ith station to the (i + 1)th station. (The last station is connected to the first station)
// You have a car that can store an unlimited amount of gas, but you begin the journey with an empty tank at one of the gas stations.

// Return the starting gas station's index such that you can travel around the circuit once in the clockwise direction. If it's impossible, then return -1.

// It's guaranteed that at most one solution exists.

class Solution {
  /**
   * @param {number[]} gas
   * @param {number[]} cost
   * @return {number}
   */
  canCompleteCircuit(gas: number[], cost: number[]): number {
    // Remove edge cases
    if (gas.length === 0 || cost.length === 0 || gas.length !== cost.length) {
      return -1;
    }

    // If total cost is higher than total amount of gas, then it is impossible to complete the circuit.
    const sumGas = gas.reduce((a, b) => a + b, 0);
    const sumCost = cost.reduce((a, b) => a + b, 0);
    if (sumGas < sumCost) {
      return -1;
    }

    // If amount of gas at station "i" is less than cost to travel to "i+1", then we can't start at this station.
    // So if diff is nevative, then don't even try from this station.
    const diff = gas.map((g, i) => g - cost[i]!);
    let i = 0;
    while (i < diff.length) {
      if (diff[i]! < 0) {
        i++;
        continue;
      }

      // Start at station "i" with empty meter.
      // Fill the car with gas at "i".
      // Pay the cost to travel to "i+1".
      // If meter is negative, then we didn't make it, try starting from another station.
      // If meter is zero or positive, then keep filling and traveling until we're back at "i"
      // If "j" is "i" again, then we made the circuit, return "i".
      let meter = 0;
      let j = i;
      while (meter >= 0) {
        meter += gas[j]!;
        meter -= cost[j]!;
        j = j < diff.length - 1 ? j + 1 : 0;
        if (j === i) {
          return i;
        }
      }

      // If we're here, then meter went negative - we ran out of gas.
      // It's pointless to try any stations between original "i" and current "j", so skip to "j".
      i = j;
    }

    return -1;
  }
}

console.log(new Solution().canCompleteCircuit([1, 2, 3, 4], [2, 2, 4, 1]));
