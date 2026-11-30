// 2026.11.30力扣网刷题
// 4125. 找出镜像例外——中级工程师、第530场周赛——简单
// 给你一个整数数组 nums。
// 如果将 nums 中某个整数的各位数字反转（忽略反转后的前导零）后，得到的整数不在 nums 中，那么该整数是一个 镜像例外。
// 返回镜像例外的 值。如果不存在镜像例外，则返回 - 1。
// 题目保证，在 nums 中至多有一个值是镜像异常的，即使该值出现多次。
// 示例 1：
// 输入： nums = [19, 18, 18, 18, 91]
// 输出： 18
// 解释：
// nums 中不同的整数有 18、19 和 91。
// 19 反转后得到 91，91 在 nums 中。
// 91 反转后得到 19，19 在 nums 中。
// 18 反转后得到 81，81 不在 nums 中。
// 因此，18 是镜像例外。
// 示例 2：
// 输入： nums = [7]
// 输出： - 1
// 解释：
// 7 反转后仍为 7，7 在 nums 中。
// 因此，不存在镜像例外，返回 - 1。
// 提示：
// 1 <= nums.length <= 100
// 1 <= nums[i] <= 100
// 题目保证，按 不同的值 计，nums 中 至多 有一个镜像例外。

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
    const hash = new Map();
    for (const num of nums) {
        hash.set(num, (hash.get(num) || 0) + 1);
    }
    for (const num of nums) {
        let mi = 0;
        for (let a = num; a > 0; a = Math.floor(a / 10)) {
            mi = mi * 10 + (a % 10);
        }
        if (!hash.has(mi)) {
            return num;
        }
    }
    return -1;
};
