function maxDigitRange(nums: number[]): number {
  let maxRange = -1;
  let sum = 0;

  for (const num of nums) {
    let minDigit = 9;
    let maxDigit = 0;

    for (let value = num; value > 0; value = Math.floor(value / 10)) {
      const digit = value % 10;
      if (digit < minDigit) minDigit = digit;
      if (digit > maxDigit) maxDigit = digit;
    }

    const range = maxDigit - minDigit;
    if (range > maxRange) {
      maxRange = range;
      sum = num;
    } else if (range === maxRange) {
      sum += num;
    }
  }

  return sum;
}
