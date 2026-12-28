"""
Day 1 动手练习（全部精选自 LeetCode Hot 100！）

完成下面 3 道题后，直接在终端运行：
    python python_leetcode/week01_syntax/day01_hot100_practice.py
看到全部 PASS 后，再去力扣网页提交一遍！
"""


class Solution:
    # -------------------------------------------------------------------------
    # 练习 1：🔥 Hot 100 - LC 283. 移动零（不看 demo，自己独立敲一遍！）
    # 提示：快慢指针 + Python 元组交换 nums[left], nums[right] = ...
    # -------------------------------------------------------------------------
    def moveZeroes(self, nums: list[int]) -> None:
        # TODO: 删除 pass 并写下你的代码
        pass

    # -------------------------------------------------------------------------
    # 练习 2：🔥 Hot 100 - LC 136. 只出现一次的数字
    # 题目：非空整数数组 nums，除某个元素只出现一次外，其余每个元素均出现两次。找出那个元素。
    # 要求：线性时间复杂度 O(n)，常量额外空间 O(1)。
    # 提示：和 C 一样，用异或运算符 ^（a ^ a == 0, a ^ 0 == a），配合 `for x in nums:`
    # -------------------------------------------------------------------------
    def singleNumber(self, nums: list[int]) -> int:
        # TODO: 删除 pass 并写下你的代码
        pass

    # -------------------------------------------------------------------------
    # 练习 3：🔥 Hot 100 - LC 169. 多数元素
    # 题目：给定大小为 n 的数组 nums，返回其中的多数元素（出现次数 > n // 2 的元素）。
    # 提示：摩尔投票法（维护 candidate 和 votes），练 if / elif / else 和 += / -=
    # -------------------------------------------------------------------------
    def majorityElement(self, nums: list[int]) -> int:
        # TODO: 删除 pass 并写下你的代码
        pass


# =============================================================================
# 自动评测脚本（写完一题运行一次，自动提示进度）
# =============================================================================
if __name__ == "__main__":
    sol = Solution()

    # 1. 测试 LC 283
    cases_283 = [
        ([0, 1, 0, 3, 12], [1, 3, 12, 0, 0]),
        ([0], [0]),
        ([1, 2, 3], [1, 2, 3]),
        ([0, 0, 1], [1, 0, 0]),
    ]
    ok_283 = True
    for nums, expected in cases_283:
        arr = nums[:]  # 复制一份用于测试
        sol.moveZeroes(arr)
        if arr != expected:
            print(f"[FAIL] LC 283: 输入={nums}, 你的输出={arr}, 期望={expected}")
            ok_283 = False
            break
    if ok_283:
        print("[PASS] LC 283. 移动零")

    # 2. 测试 LC 136
    cases_136 = [
        ([2, 2, 1], 1),
        ([4, 1, 2, 1, 2], 4),
        ([1], 1),
    ]
    ok_136 = True
    for nums, expected in cases_136:
        got = sol.singleNumber(nums)
        if got != expected:
            print(f"[FAIL] LC 136: 输入={nums}, 你的输出={got}, 期望={expected}")
            ok_136 = False
            break
    if ok_136:
        print("[PASS] LC 136. 只出现一次的数字")

    # 3. 测试 LC 169
    cases_169 = [
        ([3, 2, 3], 3),
        ([2, 2, 1, 1, 1, 2, 2], 2),
        ([1], 1),
    ]
    ok_169 = True
    for nums, expected in cases_169:
        got = sol.majorityElement(nums)
        if got != expected:
            print(f"[FAIL] LC 169: 输入={nums}, 你的输出={got}, 期望={expected}")
            ok_169 = False
            break
    if ok_169:
        print("[PASS] LC 169. 多数元素")
