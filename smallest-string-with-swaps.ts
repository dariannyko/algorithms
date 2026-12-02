function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  let n = s.length;
  let parents = Array.from({ length: n }, (_, i) => i);
  let find = (a) => {
    if (parents[a] !== a) {
      parents[a] = find(parents[a]);
    }
    return parents[a];
  };
  let union = (a, b) => {
    let pa = find(a);
    let pb = find(b);
    parents[pa] = pb;
  };
  for (let pair of pairs) {
    union(pair[0], pair[1]);
  }

  let root = new Map();
  for (let i = 0; i < n; i++) {
    let rt = find(i);
    if (!root.has(rt)) root.set(rt, []);
    root.get(rt).push(i);
  }
  let res = Array.from({ length: n }, (_, i) => "");
  for (let key of root.keys()) {
    let values = [...root.get(key)];
    values.sort((a, b) => s[a].localeCompare(s[b]));
    for (let i = 0; i < values.length; i++) {
      res[root.get(key)[i]] = s[values[i]];
    }
  }
  return res.join("");
}
