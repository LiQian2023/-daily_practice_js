// 2026.12.31力扣网刷题
// 560. 和为 K 的子数组——数组、哈希表、前缀和——中等
// 给你一个整数数组 nums 和一个整数 k ，请你统计并返回 该数组中和为 k 的子数组的个数 。
// 子数组是数组中元素的连续非空序列。
// 示例 1：
// 输入：nums = [1, 1, 1], k = 2
// 输出：2
// 示例 2：
// 输入：nums = [1, 2, 3], k = 3
// 输出：2
// 提示：
// 1 <= nums.length <= 2 * 10^4
// - 1000 <= nums[i] <= 1000
// - 10^7 <= k <= 10^7

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function (nums, k) {
    const map = new Map(),
        prefixSum = [0];
    n = nums.length;
    map.set(0, 1);
    let ans = 0;
    for (let i = 0; i < n; i++) {
        prefixSum[i + 1] = prefixSum[i] + nums[i];
        if (map.has(prefixSum[i + 1] - k)) {
            ans += map.get(prefixSum[i + 1] - k);
        }
        map.set(prefixSum[i + 1], (map.get(prefixSum[i + 1]) || 0) + 1);
    }
    return ans;
};
