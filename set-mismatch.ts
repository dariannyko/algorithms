function findErrorNums(nums: number[]): number[] {
  let obj = {};

  let res = [];
  for (let i = 0; i < nums.length; i++) {
    let num = nums[i];

    if (obj[num]) res[0] = num;
    obj[num] = true;
  }

  for (let i = 0; i < nums.length; i++) {
    let num = i + 1;

    if (!obj[num]) {
      res[1] = num;
      return res;
    }
  }
}

findErrorNums([1, 2, 2, 4]); // [2,3]
