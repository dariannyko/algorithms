function maxProduct(nums: number[]): number {
  return nums
    .map(Math.abs)
    .sort((x, y) => y - x)
    .slice(0, 2)
    .reduce((p, x) => p * x, 100_000);
}
