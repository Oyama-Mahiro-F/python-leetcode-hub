"""
Day 0：Python 零基础动手实验脚本（面向有 C 语言基础、完全没写过 Python 的同学）

直接运行本文件观察每一步输出，然后自己试着修改数字/代码重新运行！
运行命令：
    python python_leetcode/week01_syntax/day00_python_basics.py
"""


# =============================================================================
# 1. 变量、基本类型与 print 输出（对照 C：不需要写 int/double/printf 格式符）
# =============================================================================
def demo_1_variables():
    print("=== 1. 变量、基本类型与输出 ===")
    a = 10            # 相当于 C 的 int a = 10;（Python 自动推导类型，且整数永不溢出）
    pi = 3.14         # 相当于 C 的 double pi = 3.14;
    name = "Python"   # 字符串，单引号 'Python' 或双引号 "Python" 都可以
    ok = True         # 布尔值：注意首字母大写 True / False（C 是 true / false）
    empty = None      # 空值：相当于 C 的 NULL

    # f-string 格式化输出：比 C 的 printf("%d %.2f %s\n", ...) 简单得多
    print(f"a={a}, pi={pi:.2f}, name={name}, ok={ok}, empty={empty}")

    # 算术运算注意整除：
    print("普通除法 7 / 2 =", 7 / 2)          # 3.5（浮点数！）
    print("整除 7 // 2 =", 7 // 2)            # 3
    print("负数向下整除 -3 // 2 =", -3 // 2)  # -2（和 C 的 -1 不同！）
    print("负数向零取整 int(-3 / 2) =", int(-3 / 2))  # -1（和 C 一致）
    print("次方 2 ** 10 =", 2 ** 10)          # 1024（C 没有 ** 运算符）


# =============================================================================
# 2. 条件分支 if / elif / else（对照 C：没有小括号和大括号，靠冒号+4空格缩进）
# =============================================================================
def demo_2_conditions():
    print("\n=== 2. 条件分支 if / elif / else ===")
    score = 85

    # 注意：C 的 else if 在 Python 里缩写为 elif
    # C 的 && / || / ! 在 Python 里写成 and / or / not
    if score >= 90:
        grade = "A"
    elif 80 <= score < 90:  # Python 支持链式比较，等价于 score >= 80 and score < 90
        grade = "B"
    elif score >= 60:
        grade = "C"
    else:
        grade = "D"

    print(f"score={score} -> grade={grade}")

    # 三元表达式：C 的 (score >= 60 ? "及格" : "不及格")
    status = "及格" if score >= 60 else "不及格"
    print("状态:", status)


# =============================================================================
# 3. 循环 for 与 while（彻底搞懂 range！）
# =============================================================================
def demo_3_loops():
    print("\n=== 3. 循环 for / while / range ===")

    # range(5) 产生 0, 1, 2, 3, 4（左闭右开，不包含 5）
    # 等价于 C 的 for (int i = 0; i < 5; i++)
    print("range(5):", list(range(5)))

    # range(1, 5) 产生 1, 2, 3, 4
    # 等价于 C 的 for (int i = 1; i < 5; i++)
    print("range(1, 5):", list(range(1, 5)))

    # range(0, 10, 2) 步长为 2：产生 0, 2, 4, 6, 8
    print("range(0, 10, 2):", list(range(0, 10, 2)))

    # 倒序循环：等价于 C 的 for (int i = 4; i >= 0; i--)
    # 因为右边界不包含，所以终点要写 -1！
    print("倒序 range(4, -1, -1):", list(range(4, -1, -1)))

    # while 循环（注意：Python 没有 i++，必须写 i += 1）
    i = 0
    total = 0
    while i < 5:
        total += i
        i += 1
    print("while 求和 0+1+2+3+4 =", total)


# =============================================================================
# 4. 数组（在 Python 中叫列表 list）从零上手
# =============================================================================
def demo_4_lists():
    print("\n=== 4. 数组（list）基础操作 ===")

    # 1) 创建列表
    empty_arr = []          # 空数组
    nums = [10, 20, 30]     # 直接初始化
    zeros = [0] * 5         # 创建长度为 5、全为 0 的数组：[0, 0, 0, 0, 0]
    print("zeros:", zeros)

    # 2) 长度与读写（下标同样从 0 开始）
    print("长度 len(nums):", len(nums))
    print("首元素 nums[0]:", nums[0], "尾元素 nums[-1]:", nums[-1])
    nums[1] = 25            # 修改下标 1 的元素

    # 3) 末尾追加与弹出（O(1)，自动扩容，无需 malloc）
    nums.append(40)         # [10, 25, 30, 40]
    last = nums.pop()       # 弹出末尾 40 -> nums 变回 [10, 25, 30]
    print(f"append 后 pop 出 {last}，当前 nums={nums}")

    # 4) 三种最常用的遍历方式
    print("方式A（只拿值）:", end=" ")
    for x in nums:
        print(x, end=" ")
    print()

    print("方式B（用下标，最像 C）:", end=" ")
    for i in range(len(nums)):
        print(f"nums[{i}]={nums[i]}", end=" ")
    print()

    print("方式C（同时拿下标和值，刷题最爽）:", end=" ")
    for i, x in enumerate(nums):
        print(f"({i}:{x})", end=" ")
    print()

    # 5) 切片 [左:右]（左闭右开，不修改原数组）
    arr = [0, 1, 2, 3, 4, 5]
    print("arr[1:4] =", arr[1:4])   # [1, 2, 3]
    print("arr[::-1] =", arr[::-1]) # 反转：[5, 4, 3, 2, 1, 0]


# =============================================================================
# 5. 函数 def 与看懂力扣的 class Solution 模板
# =============================================================================
# 普通函数定义：def 函数名(参数):
def add(x: int, y: int) -> int:
    """
    `: int` 和 `-> int` 叫类型注解（Type Hints），
    只起提示和可读性作用，Python 运行时不强制检查，不写也能运行。
    """
    return x + y


# 多返回值函数（C 需要传指针出参，Python 直接逗号返回多个值）
def min_and_max(nums: list[int]) -> tuple[int, int]:
    lo = hi = nums[0]
    for x in nums:
        if x < lo:
            lo = x
        if x > hi:
            hi = x
    return lo, hi


# 力扣标准提交格式解剖：
# 力扣把你的函数包在一个名为 Solution 的类（class）里面
class Solution:
    # 写在 class 里面的函数叫“方法”，第一个参数固定写 self（类似 C++ 的 this）
    def twoSumSimple(self, nums: list[int], target: int) -> list[int]:
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                if nums[i] + nums[j] == target:
                    return [i, j]
        return []


def demo_5_functions():
    print("\n=== 5. 函数与力扣 Solution 类 ===")
    print("add(3, 5) =", add(3, 5))

    mn, mx = min_and_max([7, 2, 9, 4])  # 解包接收两个返回值
    print(f"min={mn}, max={mx}")

    # 调用 class Solution 里的方法：先创建对象 sol = Solution()，再用 sol.方法名(...)
    sol = Solution()
    print("Solution.twoSumSimple([2,7,11,15], 9) =", sol.twoSumSimple([2, 7, 11, 15], 9))


# =============================================================================
# 6. 哈希表（Python 的 dict 字典 & set 集合）零基础入门
# =============================================================================
def demo_6_hash_table():
    print("\n=== 6. 哈希表（dict 字典 & set 集合）===")

    # 1) dict 字典：键值对映射，增删查平均 O(1)
    freq = {}  # 空字典
    for x in [3, 2, 3, -100, 3]:
        # get(x, 0) 表示：如果 x 不在字典里，默认返回 0（防止 KeyError）
        freq[x] = freq.get(x, 0) + 1
    print("词频统计 dict:", freq)
    print("3 是否在 freq 中:", 3 in freq, "99 是否在:", 99 in freq)

    # 遍历字典键值对
    for k, v in freq.items():
        print(f"  数字 {k} 出现了 {v} 次")

    # 2) set 集合：自动去重 + O(1) 判存在
    seen = set()  # 注意：建空集合必须写 set()，{} 是空字典！
    for x in [1, 2, 2, 3]:
        seen.add(x)
    print("去重后的 set:", seen, "2 是否在 seen 中:", 2 in seen)


if __name__ == "__main__":
    demo_1_variables()
    demo_2_conditions()
    demo_3_loops()
    demo_4_lists()
    demo_5_functions()
    demo_6_hash_table()
    print("\nDay 0 全部基础语法示例运行完毕！")
