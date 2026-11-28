// There is a new alien language that uses the English alphabet, but the order of the letters is unknown.

// You are given a list of strings words from the alien language's dictionary. It is claimed that the strings in words are sorted lexicographically by the rules of this new language.

// If this claim is incorrect, and the given arrangement of strings in words cannot correspond to any order of letters, return "".

// Otherwise, return a string of the unique letters in the new alien language sorted in lexicographically increasing order by the new language's rules. If there are multiple solutions, return any of them.

// A string a is lexicographically smaller than a string b if either of the following is true:

// The first letter where they differ is smaller in a than in b.
// a is a prefix of b and a.length < b.length.

type GraphEdge = {
  to: GraphNode;
};

type GraphNode = {
  char: string;
  edges: GraphEdge[];
};

class Solution {
  /**
   * @param {string[]} words
   * @returns {string}
   */
  foreignDictionary(words: string[]): string {
    // Create a graph
    const nodes = new Map<string, GraphNode>();
    for (const word of words) {
      for (const char of word) {
        nodes.set(char, { char, edges: [] });
      }
    }

    const compareAndCheckForInvalidPrefixRule = (
      word1: string,
      word2: string,
    ): boolean => {
      let ptr = 0;
      while (
        word1.charAt(ptr) &&
        word2.charAt(ptr) &&
        word1.charAt(ptr) === word2.charAt(ptr)
      ) {
        ptr++;
      }

      // Same word
      if (ptr >= word1.length && ptr >= word2.length) {
        return true;
      }

      // word1 is prefix of word2, nothing can be learned here.
      if (ptr >= word1.length && ptr < word2.length) {
        return true;
      }

      // word2 is prefix of word1, this is not allowed.
      if (ptr < word1.length && ptr >= word2.length) {
        return false;
      }

      const a = nodes.get(word1.charAt(ptr))!;
      const b = nodes.get(word2.charAt(ptr))!;
      for (const edge of a.edges) {
        if (edge.to === b) {
          return true;
        }
      }
      a.edges.push({ to: b });
      return true;
    };

    // Build edges of the graph and also check if prefix rule is not violated.
    for (let i = 0; i < words.length; i++) {
      for (let j = i + 1; j < words.length; j++) {
        if (!compareAndCheckForInvalidPrefixRule(words[i]!, words[j]!)) {
          return "";
        }
      }
    }

    const visitedWithCycleDetection = new Map<GraphNode, number>();
    const topology: string[] = [];
    const topologicalSortWithCycleDetection = (node: GraphNode): boolean => {
      const status = visitedWithCycleDetection.get(node) ?? 0;

      // 1 "visiting" here means cycle, fail everything.
      if (status === 1) {
        return false;
      }

      // 2 "done" means we have seen this node, but not in cycle, so just return.
      if (status === 2) {
        return true;
      }

      // Set this to "1" visiting.
      visitedWithCycleDetection.set(node, 1);

      for (const edge of node.edges) {
        if (!topologicalSortWithCycleDetection(edge.to)) {
          return false;
        }
      }

      topology.push(node.char);

      // Now set this to "2" done, we don't need to add this and we had no cycles.
      visitedWithCycleDetection.set(node, 2);

      return true;
    };
    for (const node of nodes.values()) {
      if (!topologicalSortWithCycleDetection(node)) {
        return "";
      }
    }
    topology.reverse();

    nodes.forEach((node) => {
      console.log("-------------");
      console.log(node.char);
      console.log("tos");
      for (const edge of node.edges) {
        console.log(edge.to.char);
      }
    });

    console.log(topology);
    topology.forEach((t) => console.log(t));

    return topology.join("");
  }
}

new Solution().foreignDictionary(["z", "o"]);
new Solution().foreignDictionary([
  "abcdefgh",
  "bdefghij",
  "cghij",
  "dfghij",
  "efghij",
  "fghij",
  "ghij",
  "hij",
  "ij",
  "j",
  "abcdefghi",
  "bdefghijk",
  "cghijk",
  "dfghijk",
  "efghijk",
  "fghijk",
  "ghijk",
  "hijk",
  "ijk",
  "jk",
  "k",
]);
new Solution().foreignDictionary(["z", "z"]);
new Solution().foreignDictionary(["abc", "ab"]);
new Solution().foreignDictionary(["ab", "abc"]);
new Solution().foreignDictionary(["hrn", "hrf", "er", "enn", "rfnn"]);
