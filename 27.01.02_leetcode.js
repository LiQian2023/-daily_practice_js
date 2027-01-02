// 2027.01.02力扣网刷题
// 1796. 字符串中第二大的数字——中级工程师、哈希表、字符串、第48场双周赛——简单
// 给你一个混合字符串 s ，请你返回 s 中 第二大 的数字，如果不存在第二大的数字，请你返回 - 1 。
// 混合字符串 由小写英文字母和数字组成。
// 示例 1：
// 输入：s = "dfa12321afd"
// 输出：2
// 解释：出现在 s 中的数字包括[1, 2, 3] 。第二大的数字是 2 。
// 示例 2：
// 输入：s = "abc1111"
// 输出： - 1
// 解释：出现在 s 中的数字只包含[1] 。没有第二大的数字。
// 提示：
// 1 <= s.length <= 500
// s 只包含小写英文字母和（或）数字。

/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function (s) {
    const hash = new Array(10).fill(0);
    for (const c of s) {
        if (c >= "0" && c <= "9") {
            hash[c - "0"] = 1;
        }
    }
    let ans = -1,
        n = 0;
    for (let i = 9; i >= 0; i--) {
        if (hash[i]) {
            n += 1;
            if (n === 2) {
                ans = i;
                break;
            }
        }
    }
    return ans;
};
