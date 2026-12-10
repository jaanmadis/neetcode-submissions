// You are given a stream of points consisting of x-y coordinates on a 2-D plane. Points can be added and queried as follows:

// Add - new points can be added to the stream into a data structure. Duplicate points are allowed and should be treated as separate points.
// Query - Given a single query point, count the number of ways to choose three additional points from the data structure such that the three points and the query point form a square. The square must have all sides parallel to the x-axis and y-axis, i.e. no diagonal squares are allowed. Recall that a square must have four equal sides.
// Implement the CountSquares class:

// CountSquares() Initializes the object.
// void add(int[] point) Adds a new point point = [x, y].
// int count(int[] point) Counts the number of ways to form valid squares with point point = [x, y] as described above.

// You should aim for a solution with O(1) time for each add() call, O(n) time for each count() call, and O(n) space,
// where n is the total number of points.

class CountSquares {
  private points = new Map<string, number>();

  constructor() {}

  /**
   * @param {number[]} point
   * @return {void}
   */
  add(point: number[]): void {
    const key = this.getKey(point);
    const count = this.points.get(key) ?? 0;
    this.points.set(key, count + 1);
  }

  /**
   * @param {number[]} point
   * @return {number}
   */
  count(point: number[]): number {
    let result = 0;
    const akey = this.getKey(point);
    const [ax, ay] = akey.split(":");
    const axn = Number(ax);
    const ayn = Number(ay);
    for (const [bkey, bval] of this.points) {
      const [bx, by] = bkey.split(":");
      const bxn = Number(bx);
      const byn = Number(by);
      if (
        Math.abs(axn - bxn) !== Math.abs(ayn - byn) ||
        bxn === axn ||
        byn === ayn
      ) {
        continue;
      }
      const ckey = `${ax}:${by}`;
      const dkey = `${bx}:${ay}`;
      const cval = this.points.get(ckey) ?? 0;
      const dval = this.points.get(dkey) ?? 0;
      result += bval * cval * dval;
    }
    return result;
  }

  private getKey(point: number[]): string {
    return `${point[0]}:${point[1]}`;
  }
}

let cs;

// cs = new CountSquares();
// cs.add([1, 1]);
// cs.add([1, 2]);
// cs.add([1, 1]);
// cs.add([1, 1]);
// cs.add([9, 9]);
// cs.add([1, 1]);
// cs.count([9, 9]);

// cs = new CountSquares();
// cs.add([1, 1]);
// cs.add([2, 2]);
// cs.add([1, 2]);

// cs.count([2, 1]);
// cs.count([3, 3]);

// cs.add([2, 2]);
// cs.count([2, 1]);

cs = new CountSquares();

cs.add([3, 10]);
cs.add([11, 2]);
cs.add([3, 2]);
cs.count([11, 10]);
cs.count([14, 8]);
cs.add([11, 2]);
cs.count([11, 10]);
