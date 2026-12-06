function countSpecialIntegers(nums: number[]): number {
  const n = nums.length;
  let r = 0;
  const freq = new Array(100).fill(0);
  for (const c of nums) {
    freq[c - 1]++;
  }
  for (let i = 0; i < n; i++) {
    const c = nums[i];
    if (freq[c - 1] !== 3) continue;
    freq[c - 1] = -1;
    for (let distance = 1; i + distance * 2 < n; distance++) {
      if (nums[i + distance] === c && nums[i + distance * 2] === c) {
        r++;
        break;
      }
    }
  }
  return r;
}

// function minDistinctFreqPair(nums: number[]): number[] {
//     let r = []
//     let m = {}
//     let m2 = {}
//     for (let n of nums) {
//         m[n] = (m[n] || 0) + 1
//     }
//     for (let n of nums) {
//         let freq = m[n]
//         if (m2[freq] === undefined) {
//             m2[freq] = n
//         } else {
//             if (n < m2[freq]) {
//                 m2[freq] = n
//             }
//         }
//     }
//     if (Object.keys(m2).length === 1) {
//         return [-1, -1]
//     }
//     for (let v of Object.values(m2)) {
//         r.push(v)
//     }
//     r.sort((a, b) => a - b)
//     return r.slice(0, 2)
// };
