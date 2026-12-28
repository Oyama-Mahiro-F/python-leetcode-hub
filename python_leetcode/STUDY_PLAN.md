# Python 刷力扣 12 周学习计划（开发岗 · Hot 100 全覆盖）

> **定位**：面向已有 C/C++ 基础、Python 零起点、目标开发岗、每天 3 小时、时间充足的学习者。  
> **题单覆盖**：完整涵盖 **LeetCode 热题 Hot 100 全部 100 题**（标注 `🔥`）+ **15 道开发岗高频补充题**（标注 `⭐`），无重复、无遗漏。  
> **每日 3 小时节奏**：`30 min 复盘旧题` + `1.5~2 h 学语法/攻坚新题`（单题 20 分钟无思路直接看题解）+ `30~60 min 对照高赞 Python3 题解改写与总结`。

---

## 总进度看板

| 阶段 | 周次 | 主题 | Hot 100 题数 | 状态 |
| :--- | :--- | :--- | :---: | :---: |
| 阶段一：语法与标准库 | Week 1 | Python 基础语法 + 核心容器 | 19 | ⬜ 进行中 |
| 阶段一：语法与标准库 | Week 2 | 刷题标准库神器 + ACM 模式 | 12 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 3 | 双指针、滑窗、子串、数组、矩阵 | 13 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 4 | 链表深度攻坚、栈与单调栈、LRU | 13 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 5 | 二叉树全通关 | 11 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 6 | 二分进阶、贪心、堆、技巧、手写排序 | 8 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 7 | 回溯搜索全通关 | 8 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 8 | 图论 + 前缀树 | 3 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 9 | 动态规划（上）：一维、背包、子序列 | 8 | ⬜ 未开始 |
| 阶段二：专题系统攻坚 | Week 10 | 多维动态规划 + 设计题收官 | 5 | ⬜ 未开始 |
| 阶段三：二刷与实战 | Week 11~12 | CodeTop 高频二刷 + 周赛 + 面试模拟 | 二刷 100 | ⬜ 未开始 |
| **合计** | **12 周** | **Hot 100 完整闭环** | **100 / 100** | |

---

## 阶段一：Python 零基础到刷题熟练（Week 1 ~ Week 2）

### Week 1：基础语法与核心容器（19 题 Hot 100）

> 每天最多花 40 分钟看语法，剩下时间全部用来敲代码和做题。

- **Day 1｜基础语法、循环、条件与 C/C++ 差异**
  - 知识点：变量动态类型、缩进、`if/elif/else`、`for/while`、`range`、`//` vs `int(a/b)`、`and/or/not`、无 `i++`（用 `i += 1`）、空容器判假 `if not nums:`
  - [ ] 过渡练习：用 Python 重写之前的 LC 27（移除元素）与 LC 26（删除有序数组中的重复项）
  - [ ] 🔥 [283. 移动零](https://leetcode.cn/problems/move-zeroes/) `Easy`（双指针，体会 `a, b = b, a` 交换）
  - [ ] 🔥 [136. 只出现一次的数字](https://leetcode.cn/problems/single-number/) `Easy`（位运算 `^` + `for x in nums`）
  - [ ] 🔥 [169. 多数元素](https://leetcode.cn/problems/majority-element/) `Easy`（摩尔投票）

- **Day 2｜列表 `list`、切片与二维数组**
  - 知识点：负下标、切片 `nums[l:r]` / `nums[::-1]`、`append/pop`、原地修改 `nums[:] = ...`、列表推导式、二维数组 `[[0]*n for _ in range(m)]`（避开浅拷贝坑）
  - [ ] 🔥 [189. 轮转数组](https://leetcode.cn/problems/rotate-array/) `Medium`（把之前的 C 解法改写为 Python 切片/翻转）
  - [ ] 🔥 [55. 跳跃游戏](https://leetcode.cn/problems/jump-game/) `Medium`（把之前的 C 解法改写为 Python）
  - [ ] 🔥 [118. 杨辉三角](https://leetcode.cn/problems/pascals-triangle/) `Easy`（二维列表构造绝佳练习）
  - [ ] 🔥 [121. 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/) `Easy`

- **Day 3｜字符串 `str`、元组 `tuple` 与栈入门**
  - 知识点：字符串不可变性、`''.join(list)`、`ord()`/`chr()`、`split`/`strip`、元组不可变可做字典 key、列表当栈使用
  - [ ] 🔥 [20. 有效的括号](https://leetcode.cn/problems/valid-parentheses/) `Easy`（字典映射 + 栈）
  - [ ] 🔥 [49. 字母异位词分组](https://leetcode.cn/problems/group-anagrams/) `Medium`（`''.join(sorted(s))` 或 26 元组作 key）

- **Day 4｜哈希双雄 `dict` 与 `set`**
  - 知识点：`dict` 增删查改、`get()`、`in` 复杂度对比（`list` O(n) vs `set/dict` O(1)）、`set` 去重与集合运算
  - [ ] 🔥 [1. 两数之和](https://leetcode.cn/problems/two-sum/) `Easy`（`enumerate` + `dict`）
  - [ ] 🔥 [128. 最长连续序列](https://leetcode.cn/problems/longest-consecutive-sequence/) `Medium`（`set` 查起点 `x - 1 not in s`）
  - [ ] 🔥 [160. 相交链表](https://leetcode.cn/problems/intersection-of-two-linked-lists/) `Easy`（先写 `set` 版，再写双指针 `O(1)` 空间版）

- **Day 5｜函数、作用域、排序与 `lambda`**
  - 知识点：对象引用传参、避坑默认可变参数 `def f(a=[])`、`sort(key=lambda x: ...)`、`nonlocal`
  - [ ] 🔥 [56. 合并区间](https://leetcode.cn/problems/merge-intervals/) `Medium`（`intervals.sort(key=lambda x: x[0])`）
  - [ ] 🔥 [75. 颜色分类](https://leetcode.cn/problems/sort-colors/) `Medium`（荷兰国旗三指针）
  - [ ] 🔥 [53. 最大子数组和](https://leetcode.cn/problems/maximum-subarray/) `Medium`（Kadane 算法）

- **Day 6｜轻量面向对象与链表基础**
  - 知识点：`class`、`__init__`、`self`、力扣 `ListNode` 判空 `while cur:`、虚拟头节点 `dummy = ListNode(0)`
  - [ ] 🔥 [155. 最小栈](https://leetcode.cn/problems/min-stack/) `Medium`（设计类题目入门）
  - [ ] 🔥 [206. 反转链表](https://leetcode.cn/problems/reverse-linked-list/) `Easy`（迭代 + 递归双版本）
  - [ ] 🔥 [21. 合并两个有序链表](https://leetcode.cn/problems/merge-two-sorted-lists/) `Easy`
  - [ ] 🔥 [141. 环形链表](https://leetcode.cn/problems/linked-list-cycle/) `Easy`（快慢指针）

- **Day 7｜Week 1 复习日**
  - [ ] 脱离题解盲写本周最卡壳的 5 道题，补全个人踩坑笔记

---

### Week 2：刷题标准库神器 + ACM 模式（12 题 Hot 100）

- **Day 8｜`collections` 三剑客：`deque`、`Counter`、`defaultdict`**
  - 知识点：`deque` + `popleft()`（`O(1)` 队列）、`Counter` 词频对比、`defaultdict(list/int)`、`enumerate`/`zip`
  - [ ] 🔥 [102. 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) `Medium`
  - [ ] 🔥 [438. 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) `Medium`
  - [ ] 🔥 [994. 腐烂的橘子](https://leetcode.cn/problems/rotting-oranges/) `Medium`（多源 BFS）

- **Day 9｜排序进阶与 `bisect` 二分模块**
  - 知识点：手写统一闭区间/开区间二分 + `bisect_left`/`bisect_right` 对照验证
  - [ ] 🔥 [35. 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) `Easy`
  - [ ] 🔥 [34. 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) `Medium`
  - [ ] 🔥 [74. 搜索二维矩阵](https://leetcode.cn/problems/search-a-2d-matrix/) `Medium`

- **Day 10｜堆与优先级队列 `heapq`**
  - 知识点：默认小顶堆、取负模拟大顶堆、`heapify`/`heappush`/`heappop`、堆存三元组防比较报错
  - [ ] 🔥 [215. 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) `Medium`（堆 + 快速选择）
  - [ ] 🔥 [347. 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) `Medium`（`Counter` + 堆 / 桶排序）

- **Day 11｜递归、记忆化 `@functools.cache` 与二叉树入门**
  - 知识点：`@cache` 记忆化搜索、`sys.setrecursionlimit(10**6)`、二叉树递归框架
  - [ ] 🔥 [70. 爬楼梯](https://leetcode.cn/problems/climbing-stairs/) `Easy`（先写 `@cache` 递归，再写递推）
  - [ ] 🔥 [104. 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/) `Easy`
  - [ ] 🔥 [226. 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/) `Easy`
  - [ ] 🔥 [94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/) `Easy`（递归 + 显式栈迭代）

- **Day 12｜国内笔试 ACM 模式输入输出专练**
  - [ ] 通关牛客「输入输出练习场」8~10 题，掌握 `sys.stdin.read().split()`、`sys.stdin.readline()`、矩阵与多组输入

- **Day 13~14｜阶段一验收**
  - [ ] 从 Week 1~2 抽 8 道题限时盲写，确保不再因 Python 语法卡顿

---

## 阶段二：开发岗算法专题攻坚（Week 3 ~ Week 10）

> 每周保持 **6 天推进 + 第 7 天全周复盘**。

### Week 3：双指针、滑动窗口、子串、数组与矩阵（13 题 Hot 100）
- **双指针**
  - [ ] 🔥 [11. 盛最多水的容器](https://leetcode.cn/problems/container-with-most-water/) `Medium`
  - [ ] 🔥 [15. 三数之和](https://leetcode.cn/problems/3sum/) `Medium`（开发面超高频！注意去重）
  - [ ] 🔥 [42. 接雨水](https://leetcode.cn/problems/trapping-rain-water/) `Hard`（双指针 + 单调栈双解法）
- **滑动窗口与子串**
  - [ ] 🔥 [3. 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) `Medium`（开发面 TOP 3）
  - [ ] 🔥 [560. 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/) `Medium`（前缀和 + 哈希表）
  - [ ] 🔥 [239. 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) `Hard`（`deque` 单调队列）
  - [ ] 🔥 [76. 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) `Hard`
- **普通数组与矩阵**
  - [ ] 🔥 [238. 除自身以外数组的乘积](https://leetcode.cn/problems/product-of-array-except-self/) `Medium`
  - [ ] 🔥 [41. 缺失的第一个正数](https://leetcode.cn/problems/first-missing-positive/) `Hard`（原地哈希）
  - [ ] 🔥 [73. 矩阵置零](https://leetcode.cn/problems/set-matrix-zeroes/) `Medium`
  - [ ] 🔥 [54. 螺旋矩阵](https://leetcode.cn/problems/spiral-matrix/) `Medium`（开发面边界模拟高频）
  - [ ] 🔥 [48. 旋转图像](https://leetcode.cn/problems/rotate-image/) `Medium`
  - [ ] 🔥 [240. 搜索二维矩阵 II](https://leetcode.cn/problems/search-a-2d-matrix-ii/) `Medium`（右上角排除法）

### Week 4：链表深度攻坚、栈与单调栈、LRU（13 题 Hot 100 + 2 补充）
- **链表（开发岗最爱考指针/引用细节）**
  - [ ] 🔥 [234. 回文链表](https://leetcode.cn/problems/palindrome-linked-list/) `Easy`
  - [ ] 🔥 [142. 环形链表 II](https://leetcode.cn/problems/linked-list-cycle-ii/) `Medium`
  - [ ] 🔥 [2. 两数相加](https://leetcode.cn/problems/add-two-numbers/) `Medium`
  - [ ] 🔥 [19. 删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/) `Medium`
  - [ ] 🔥 [24. 两两交换链表中的节点](https://leetcode.cn/problems/swap-nodes-in-pairs/) `Medium`
  - [ ] 🔥 [25. K 个一组翻转链表](https://leetcode.cn/problems/reverse-nodes-in-k-group/) `Hard`（字节/大厂开发超高频）
  - [ ] 🔥 [138. 随机链表的复制](https://leetcode.cn/problems/copy-list-with-random-pointer/) `Medium`
  - [ ] 🔥 [148. 排序链表](https://leetcode.cn/problems/sort-list/) `Medium`（链表归并排序）
  - [ ] 🔥 [23. 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) `Hard`（`heapq` 存 `(node.val, idx, node)`）
  - [ ] 🔥 [146. LRU 缓存](https://leetcode.cn/problems/lru-cache/) `Medium`（**开发面第 1 高频！务必手写双向链表 + 哈希表**）
- **栈与单调栈**
  - [ ] 🔥 [394. 字符串解码](https://leetcode.cn/problems/decode-string/) `Medium`
  - [ ] 🔥 [739. 每日温度](https://leetcode.cn/problems/daily-temperatures/) `Medium`（单调栈母题）
  - [ ] 🔥 [84. 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/) `Hard`
  - [ ] ⭐ [227. 基本计算器 II](https://leetcode.cn/problems/basic-calculator-ii/) `Medium`（开发面试高频模拟）
  - [ ] ⭐ [232. 用栈实现队列](https://leetcode.cn/problems/implement-queue-using-stacks/) `Easy`

### Week 5：二叉树全通关（11 题 Hot 100 + 2 补充）
- [ ] 🔥 [101. 对称二叉树](https://leetcode.cn/problems/symmetric-tree/) `Easy`
- [ ] 🔥 [543. 二叉树的直径](https://leetcode.cn/problems/diameter-of-binary-tree/) `Easy`（体会 `nonlocal ans`）
- [ ] 🔥 [108. 将有序数组转换为二叉搜索树](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/) `Easy`
- [ ] 🔥 [98. 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) `Medium`
- [ ] 🔥 [230. 二叉搜索树中第 K 小的元素](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/) `Medium`
- [ ] 🔥 [199. 二叉树的右视图](https://leetcode.cn/problems/binary-tree-right-side-view/) `Medium`
- [ ] 🔥 [114. 二叉树展开为链表](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/) `Medium`
- [ ] 🔥 [105. 从前序与中序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) `Medium`
- [ ] 🔥 [437. 路径总和 III](https://leetcode.cn/problems/path-sum-iii/) `Medium`（树上前缀和 + 回溯）
- [ ] 🔥 [236. 二叉树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/) `Medium`（开发面超高频）
- [ ] 🔥 [124. 二叉树中的最大路径和](https://leetcode.cn/problems/binary-tree-maximum-path-sum/) `Hard`
- [ ] ⭐ [103. 二叉树的锯齿形层序遍历](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/) `Medium`
- [ ] ⭐ [297. 二叉树的序列化与反序列化](https://leetcode.cn/problems/serialize-and-deserialize-binary-tree/) `Hard`

### Week 6：二分进阶、贪心、堆、技巧与手写排序（8 题 Hot 100 + 3 补充）
- **二分进阶**
  - [ ] 🔥 [33. 搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/) `Medium`（开发面高频）
  - [ ] 🔥 [153. 寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/) `Medium`
  - [ ] 🔥 [4. 寻找两个正序数组的中位数](https://leetcode.cn/problems/median-of-two-sorted-arrays/) `Hard`
  - [ ] ⭐ [875. 爱吃香蕉的珂珂](https://leetcode.cn/problems/koko-eating-bananas/) `Medium`（二分答案经典母题）
- **贪心、堆与技巧**
  - [ ] 🔥 [45. 跳跃游戏 II](https://leetcode.cn/problems/jump-game-ii/) `Medium`
  - [ ] 🔥 [763. 划分字母区间](https://leetcode.cn/problems/partition-labels/) `Medium`
  - [ ] 🔥 [295. 数据流的中位数](https://leetcode.cn/problems/find-median-from-data-stream/) `Hard`（对顶堆经典题）
  - [ ] 🔥 [31. 下一个排列](https://leetcode.cn/problems/next-permutation/) `Medium`
  - [ ] 🔥 [287. 寻找重复数](https://leetcode.cn/problems/find-the-duplicate-number/) `Medium`
- **开发岗手写排序**
  - [ ] ⭐ [912. 排序数组](https://leetcode.cn/problems/sort-an-array/) `Medium`（**手写随机化快排 + 归并排序**）
  - [ ] ⭐ [179. 最大数](https://leetcode.cn/problems/largest-number/) `Medium`（`functools.cmp_to_key`）

### Week 7：回溯搜索全通关（8 题 Hot 100 + 2 补充）
> 牢记回溯收集结果必须拷贝：`res.append(path[:])`！
- [ ] 🔥 [46. 全排列](https://leetcode.cn/problems/permutations/) `Medium`
- [ ] 🔥 [78. 子集](https://leetcode.cn/problems/subsets/) `Medium`
- [ ] 🔥 [17. 电话号码的字母组合](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/) `Medium`
- [ ] 🔥 [39. 组合总和](https://leetcode.cn/problems/combination-sum/) `Medium`
- [ ] 🔥 [22. 括号生成](https://leetcode.cn/problems/generate-parentheses/) `Medium`
- [ ] 🔥 [79. 单词搜索](https://leetcode.cn/problems/word-search/) `Medium`
- [ ] 🔥 [131. 分割回文串](https://leetcode.cn/problems/palindrome-partitioning/) `Medium`
- [ ] 🔥 [51. N 皇后](https://leetcode.cn/problems/n-queens/) `Hard`
- [ ] ⭐ [40. 组合总和 II](https://leetcode.cn/problems/combination-sum-ii/) `Medium`（同层去重模板）
- [ ] ⭐ [93. 复原 IP 地址](https://leetcode.cn/problems/restore-ip-addresses/) `Medium`（大厂开发高频回溯）

### Week 8：图论与前缀树（3 题 Hot 100 + 4 补充）
- [ ] 🔥 [200. 岛屿数量](https://leetcode.cn/problems/number-of-islands/) `Medium`（开发面高频）
- [ ] 🔥 [207. 课程表](https://leetcode.cn/problems/course-schedule/) `Medium`（Kahn 拓扑排序）
- [ ] 🔥 [208. 实现 Trie (前缀树)](https://leetcode.cn/problems/implement-trie-prefix-tree/) `Medium`
- [ ] ⭐ [695. 岛屿的最大面积](https://leetcode.cn/problems/max-area-of-island/) `Medium`
- [ ] ⭐ [210. 课程表 II](https://leetcode.cn/problems/course-schedule-ii/) `Medium`（拓扑排序输出序列）
- [ ] ⭐ [684. 冗余连接](https://leetcode.cn/problems/redundant-connection/) `Medium`（并查集模板入门）
- [ ] ⭐ [743. 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) `Medium`（`heapq` 堆优化 Dijkstra）

### Week 9：动态规划（上）：线性、背包、子序列（8 题 Hot 100 + 1 补充）
> 推荐流程：**先写「DFS + `@cache` 记忆化搜索」理解状态定义和转移方程，再改成递推数组**。
- [ ] 🔥 [198. 打家劫舍](https://leetcode.cn/problems/house-robber/) `Medium`
- [ ] 🔥 [279. 完全平方数](https://leetcode.cn/problems/perfect-squares/) `Medium`
- [ ] 🔥 [322. 零钱兑换](https://leetcode.cn/problems/coin-change/) `Medium`（完全背包高频）
- [ ] 🔥 [139. 单词拆分](https://leetcode.cn/problems/word-break/) `Medium`
- [ ] 🔥 [300. 最长递增子序列](https://leetcode.cn/problems/longest-increasing-subsequence/) `Medium`（`O(n^2)` DP + `O(n log n)` 贪心二分）
- [ ] 🔥 [152. 乘积最大子数组](https://leetcode.cn/problems/maximum-product-subarray/) `Medium`
- [ ] 🔥 [416. 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/) `Medium`（0-1 背包母题）
- [ ] 🔥 [32. 最长有效括号](https://leetcode.cn/problems/longest-valid-parentheses/) `Hard`（栈 / DP）
- [ ] ⭐ [213. 打家劫舍 II](https://leetcode.cn/problems/house-robber-ii/) `Medium`

### Week 10：多维动态规划 + 设计题收官（5 题 Hot 100 + 1 补充）
- [ ] 🔥 [62. 不同路径](https://leetcode.cn/problems/unique-paths/) `Medium`
- [ ] 🔥 [64. 最小路径和](https://leetcode.cn/problems/minimum-path-sum/) `Medium`
- [ ] 🔥 [5. 最长回文子串](https://leetcode.cn/problems/longest-palindromic-substring/) `Medium`（中心扩展法 + DP）
- [ ] 🔥 [1143. 最长公共子序列](https://leetcode.cn/problems/longest-common-subsequence/) `Medium`
- [ ] 🔥 [72. 编辑距离](https://leetcode.cn/problems/edit-distance/) `Medium`（大厂经典二维 DP）
- [ ] ⭐ [460. LFU 缓存](https://leetcode.cn/problems/lfu-cache/) `Hard`（选做进阶，巩固双向链表设计题）

---

## 阶段三：二刷冲刺与面试实战（Week 11 ~ Week 12+）

- **高频二刷（每天 2 小时）**：结合 **CodeTop** 按目标开发方向排序，二刷 Hot 100 中卡顿/高频题（关闭代码补全，Medium 限时 20 min，Hard 限时 35 min）。
- **面试标准演练（每天 1 小时）**：
  1. 先口述暴力思路 → 优化思路 → 时间/空间复杂度；
  2. 白板/无补全写出无语法错误的代码；
  3. 主动构造 3 类边界用例（空输入、单元素、极值/重复）手动模拟走查。
- **周赛保持手感**：每周日上午 10:30 参加力扣周赛，目标稳定 AC 前 3 题。
