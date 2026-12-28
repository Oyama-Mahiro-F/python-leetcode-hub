"""
Day 1 实战对照：从你之前写的 C 代码过渡到地道 Python + Hot 100 第一题

运行方式（在终端执行）：
    python python_leetcode/week01_syntax/day01_basics_demo.py
"""


# =============================================================================
# 1. LC 27. 移除元素（对照你之前的 27_RemoveElement/Fast_and_Slow_Pointers.c）
# =============================================================================
class SolutionLC27:
    # 【写法 A：与你 C 代码 1:1 对应的直译版】
    # 对比要点：
    # 1. 不需要传 numsSize，直接用 len(nums)
    # 2. 函数参数和返回值带有类型注解 list[int] / int（力扣 Python3 默认模板）
    # 3. 没有大括号 {}，靠 4 空格缩进划分代码块
    # 4. 没有 left++，必须写 left += 1
    def removeElement_c_style(self, nums: list[int], val: int) -> int:
        left = 0
        for right in range(len(nums)):  # 等价于 for (int right = 0; right < numsSize; right++)
            if nums[right] != val:
                nums[left] = nums[right]
                left += 1
        return left

    # 【写法 B：更地道的 Pythonic 版】
    # 当你只需要元素的值、不需要 right 下标时，直接遍历元素本身更简洁！
    def removeElement(self, nums: list[int], val: int) -> int:
        left = 0
        for x in nums:  # 直接拿元素值 x，省去 nums[right]
            if x != val:
                nums[left] = x
                left += 1
        return left


# =============================================================================
# 2. LC 26. 删除有序数组中的重复项（对照 26_RemoveDuplicates/remove_duplicates_sorted.c）
# =============================================================================
class SolutionLC26:
    def removeDuplicates(self, nums: list[int]) -> int:
        # 对比 C 的 if (numsSize == 0) return 0;
        # 在 Python 中空列表 [] 的布尔值为 False，惯用 `if not nums:` 判空
        if not nums:
            return 0

        k = 1
        # range(1, len(nums)) 等价于 for (int i = 1; i < numsSize; i++)
        for i in range(1, len(nums)):
            if nums[i] != nums[i - 1]:
                nums[k] = nums[i]
                k += 1
        return k


# =============================================================================
# 3. 🔥 Hot 100 - LC 283. 移动零（与 LC 27 一脉相承的快慢指针！）
# 题目：给定数组 nums，原地将所有 0 移动到末尾，同时保持非零元素的相对顺序。
# =============================================================================
class SolutionLC283:
    def moveZeroes(self, nums: list[int]) -> None:
        """
        注意返回类型是 None：要求原地修改 nums，不要 return 新列表。
        """
        left = 0  # 慢指针：指向下一个非零元素应该放的位置
        for right in range(len(nums)):
            if nums[right] != 0:
                # Python 专属语法糖：元组解包交换，不需要 temp 变量！
                nums[left], nums[right] = nums[right], nums[left]
                left += 1


# =============================================================================
# 本地自动测试（对应你之前在 C 里手写 test.c 的流程，Python 简洁很多）
# =============================================================================
if __name__ == "__main__":
    # 测试 LC 27
    s27 = SolutionLC27()
    arr1 = [3, 2, 2, 3]
    k1 = s27.removeElement(arr1, 3)
    assert k1 == 2 and arr1[:k1] == [2, 2], f"LC27 失败: {k1}, {arr1}"

    arr1_b = [0, 1, 2, 2, 3, 0, 4, 2]
    k1_b = s27.removeElement_c_style(arr1_b, 2)
    assert k1_b == 5 and arr1_b[:k1_b] == [0, 1, 3, 0, 4]

    # 测试 LC 26
    s26 = SolutionLC26()
    arr2 = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
    k2 = s26.removeDuplicates(arr2)
    assert k2 == 5 and arr2[:k2] == [0, 1, 2, 3, 4], f"LC26 失败: {k2}, {arr2}"
    assert s26.removeDuplicates([]) == 0  # 空数组边界测试

    # 测试 Hot 100 LC 283
    s283 = SolutionLC283()
    arr3 = [0, 1, 0, 3, 12]
    s283.moveZeroes(arr3)
    assert arr3 == [1, 3, 12, 0, 0], f"LC283 失败: {arr3}"

    arr3_edge = [0]
    s283.moveZeroes(arr3_edge)
    assert arr3_edge == [0]

    print("Day 1 对照示例全部测试通过！")
