function minDistinctFreqPair(nums: number[]): number[] {
  let r = [];
  let m = {};
  let m2 = {};
  for (let n of nums) {
    m[n] = (m[n] || 0) + 1;
  }
  for (let n of nums) {
    let freq = m[n];
    if (m2[freq] === undefined) {
      m2[freq] = n;
    } else {
      if (n < m2[freq]) {
        m2[freq] = n;
      }
    }
  }
  if (Object.keys(m2).length === 1) {
    return [-1, -1];
  }
  for (let v of Object.values(m2)) {
    r.push(v);
  }
  r.sort((a, b) => a - b);
  return r.slice(0, 2);
}
