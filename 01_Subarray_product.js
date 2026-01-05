// Leet code Problem: 713 
// Subarray Product Less Than K
// https://leetcode.com/problems/subarray-product-less-than-k/description/
// Video link for explanation: https://www.facebook.com/reel/1291520726326051

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numSubarrayProductLessThanK = function(nums, k) {
    let p = 1, ans = 0;
    let i = 0, j = 0;

    while(j < nums.length) {
        p *= nums[j];
        while(p >= k) {
            p /= nums[i];
            i++;
        }
        ans += j - i + 1;
        j++;
    }

    if (ans < 0) ans = 0;
    return ans;
};