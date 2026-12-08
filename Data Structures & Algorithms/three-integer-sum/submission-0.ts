class Solution {
    threeSum(nums: number[]): number[][] {
        const res: number[][] = [];
        nums.sort((a, b) => a - b);   // sort numerically

        for (let i = 0; i < nums.length - 2; i++) {
            // if the smallest number is positive, no triplet can sum to 0
            if (nums[i] > 0) break;

            // skip duplicate first numbers
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let l = i + 1;
            let r = nums.length - 1;

            while (l < r) {
                const sum = nums[i] + nums[l] + nums[r];

                if (sum > 0) {
                    r--;
                } else if (sum < 0) {
                    l++;
                } else {
                    res.push([nums[i], nums[l], nums[r]]);
                    l++;
                    r--;
                    // skip duplicate second numbers
                    while (l < r && nums[l] === nums[l - 1]) l++;
                }
            }
        }

        return res;
    }
}