// ============================================================================
// Python & LeetCode Hot 100 Personal Learning Hub - Structured Data
// 100% LeetCode CN Hot 100 (100 problems) + 15 High-Freq Dev Supplements
// ============================================================================

window.HUB_DATA = {
  weeks: [
    {
      week: 1,
      stage: "阶段一 · 语法与核心容器",
      title: "Python 基础语法与核心容器",
      summary: "从 C/C++ 平滑切换到 Python，掌握变量、缩进、list/str/dict/set、函数、lambda 与基础类定义。",
      days: [
        { day: "Day 1", topic: "基础语法、循环、条件与 C/C++ 差异", points: ["动态类型与 4 空格缩进", "无 i++ 用 i += 1", "// 向下取整 vs int(a/b) 向零取整", "if not nums 判空与元组交换 a, b = b, a"] },
        { day: "Day 2", topic: "列表 list、切片与二维数组", points: ["负下标与切片 nums[l:r] / nums[::-1]", "原地修改 nums[:] = ...", "列表推导式与二维数组 [[0]*n for _ in range(m)]"] },
        { day: "Day 3", topic: "字符串 str、元组 tuple 与栈入门", points: ["字符串不可变性，拼接用 ''.join(list)", "ord()/chr() 与 ASCII 转换", "用 list 当栈（append/pop）"] },
        { day: "Day 4", topic: "哈希双雄 dict 与 set", points: ["dict.get(k, 0) 与 in 的 O(1) 查找", "set 去重与集合运算 & | -", "enumerate 同时取下标与值"] },
        { day: "Day 5", topic: "函数、作用域、排序与 lambda", points: ["对象引用传参与避坑 def f(a=[])", "sort(key=lambda x: x[0])", "嵌套函数与 nonlocal"] },
        { day: "Day 6", topic: "轻量面向对象与链表基础", points: ["class / __init__ / self", "ListNode 判空 while cur:", "虚拟头节点 dummy = ListNode(0)"] },
        { day: "Day 7", topic: "Week 1 复习日", points: ["脱离题解盲写本周卡壳的 5 道题", "复盘语法踩坑笔记"] }
      ]
    },
    {
      week: 2,
      stage: "阶段一 · 标准库与 ACM",
      title: "刷题标准库神器 + ACM 模式",
      summary: "掌握 collections、bisect、heapq、@functools.cache 与国内大厂笔试 ACM 输入输出。",
      days: [
        { day: "Day 8", topic: "collections 三剑客：deque / Counter / defaultdict", points: ["deque.popleft() O(1) 替代 list.pop(0)", "Counter 词频统计与比较", "defaultdict(list/int) 建图分组免判空"] },
        { day: "Day 9", topic: "排序进阶与 bisect 二分模块", points: ["统一闭区间二分模板", "bisect_left / bisect_right 对照验证"] },
        { day: "Day 10", topic: "堆与优先级队列 heapq", points: ["默认小顶堆，大顶堆存 -x", "堆中放对象需加序号 (val, idx, node) 防报错"] },
        { day: "Day 11", topic: "递归、@functools.cache 与二叉树入门", points: ["@cache 记忆化搜索神器", "sys.setrecursionlimit(10**6)", "二叉树递归思维起步"] },
        { day: "Day 12", topic: "国内大厂笔试 ACM 模式 I/O", points: ["sys.stdin.read().split() 极速读入", "sys.stdin.readline() 逐行读入", "牛客 ACM 输入输出练习场通关"] },
        { day: "Day 13-14", topic: "阶段一验收复盘", points: ["抽 8 道 Week 1~2 题目限时盲写", "确保语法零卡顿，正式进入专题攻坚"] }
      ]
    },
    {
      week: 3,
      stage: "阶段二 · 专题攻坚",
      title: "双指针、滑动窗口、子串与矩阵",
      summary: "攻克开发岗面试出现率最高的一批数组、字符串、滑动窗口与二维矩阵模拟题。",
      days: []
    },
    {
      week: 4,
      stage: "阶段二 · 专题攻坚",
      title: "链表深度攻坚、单调栈与 LRU",
      summary: "彻底拿捏链表指针变换、单调栈母题，以及开发岗面试第 1 高频手写题 LRU 缓存。",
      days: []
    },
    {
      week: 5,
      stage: "阶段二 · 专题攻坚",
      title: "二叉树全通关",
      summary: "吃透递归自顶向下/自底向上、BST 性质、最近公共祖先与最大路径和等大厂经典题。",
      days: []
    },
    {
      week: 6,
      stage: "阶段二 · 专题攻坚",
      title: "二分进阶、贪心、堆与手写排序",
      summary: "掌握旋转数组二分、二分答案、对顶堆，并能白板手写随机化快排与归并排序。",
      days: []
    },
    {
      week: 7,
      stage: "阶段二 · 专题攻坚",
      title: "回溯搜索全通关",
      summary: "统一排列/组合/子集/切割/棋盘搜索模板，牢记同层去重与 res.append(path[:]) 拷贝。",
      days: []
    },
    {
      week: 8,
      stage: "阶段二 · 专题攻坚",
      title: "图论基础与前缀树",
      summary: "掌握网格图 BFS/DFS、Kahn 拓扑排序、并查集、堆优化 Dijkstra 与 Trie 前缀树。",
      days: []
    },
    {
      week: 9,
      stage: "阶段二 · 专题攻坚",
      title: "动态规划（上）：线性、背包与子序列",
      summary: "利用 Python @cache 先秒懂状态定义与转移，再平滑过渡到递推数组与空间压缩。",
      days: []
    },
    {
      week: 10,
      stage: "阶段二 · 专题攻坚",
      title: "多维动态规划 + 设计题收官",
      summary: "攻克二维路径、最长回文子串、LCS、编辑距离，并用 LFU 巩固双向链表设计能力。",
      days: []
    },
    {
      week: 11,
      stage: "阶段三 · 二刷与实战",
      title: "CodeTop 高频二刷 + 无补全手写",
      summary: "关闭代码补全，Medium 限时 20 分钟、Hard 限时 35 分钟，集中消灭错题本。",
      days: []
    },
    {
      week: 12,
      stage: "阶段三 · 二刷与实战",
      title: "面试口述演练 + 周赛冲刺",
      summary: "养成「口述思路复杂度 → 手写代码 → 自造 3 组边界用例走查」的面试标准动作，周赛稳过 3 题。",
      days: []
    }
  ],

  problems: [
    // ==================== WEEK 1 (19 Hot 100) ====================
    { id: 283, title: "移动零", slug: "move-zeroes", diff: "Easy", week: 1, day: "Day 1", cat: "双指针", hot100: true, tip: "快慢指针 + Python 元组解包交换 nums[l], nums[r] = nums[r], nums[l]" },
    { id: 136, title: "只出现一次的数字", slug: "single-number", diff: "Easy", week: 1, day: "Day 1", cat: "技巧", hot100: true, tip: "异或 ^ 结合 for x in nums，O(n) 时间 O(1) 空间" },
    { id: 169, title: "多数元素", slug: "majority-element", diff: "Easy", week: 1, day: "Day 1", cat: "技巧", hot100: true, tip: "Boyer-Moore 摩尔投票法，练 if/elif/else 与 +=/-=" },

    { id: 189, title: "轮转数组", slug: "rotate-array", diff: "Medium", week: 1, day: "Day 2", cat: "普通数组", hot100: true, tip: "三次翻转或切片原地赋值 nums[:] = nums[-k:] + nums[:-k]" },
    { id: 55, title: "跳跃游戏", slug: "jump-game", diff: "Medium", week: 1, day: "Day 2", cat: "贪心算法", hot100: true, tip: "维护最远可达下标 mx，用 enumerate(nums) 一遍扫描" },
    { id: 118, title: "杨辉三角", slug: "pascals-triangle", diff: "Easy", week: 1, day: "Day 2", cat: "动态规划", hot100: true, tip: "练二维 list 构造，避开 [[0]*n]*m 浅拷贝大坑" },
    { id: 121, title: "买卖股票的最佳时机", slug: "best-time-to-buy-and-sell-stock", diff: "Easy", week: 1, day: "Day 2", cat: "贪心算法", hot100: true, tip: "维护历史最低价 min_price = math.inf，单遍更新最大利润" },

    { id: 20, title: "有效的括号", slug: "valid-parentheses", diff: "Easy", week: 1, day: "Day 3", cat: "栈", hot100: true, tip: "dict 存右括号到左括号映射 + list 当栈" },
    { id: 49, title: "字母异位词分组", slug: "group-anagrams", diff: "Medium", week: 1, day: "Day 3", cat: "哈希", hot100: true, tip: "''.join(sorted(s)) 或 26 维 tuple 作字典 key" },

    { id: 1, title: "两数之和", slug: "two-sum", diff: "Easy", week: 1, day: "Day 4", cat: "哈希", hot100: true, tip: "enumerate(nums) + dict 记录值到下标映射" },
    { id: 128, title: "最长连续序列", slug: "longest-consecutive-sequence", diff: "Medium", week: 1, day: "Day 4", cat: "哈希", hot100: true, tip: "转 set 后只从 x - 1 not in s 的起点向后枚举，保证 O(n)" },
    { id: 160, title: "相交链表", slug: "intersection-of-two-linked-lists", diff: "Easy", week: 1, day: "Day 4", cat: "链表", hot100: true, tip: "先写 set 版，再写浪漫双指针 pA = pA.next if pA else headB" },

    { id: 56, title: "合并区间", slug: "merge-intervals", diff: "Medium", week: 1, day: "Day 5", cat: "普通数组", hot100: true, tip: "intervals.sort(key=lambda x: x[0]) 后逐个比较 ans[-1][1]" },
    { id: 75, title: "颜色分类", slug: "sort-colors", diff: "Medium", week: 1, day: "Day 5", cat: "技巧", hot100: true, tip: "荷兰国旗三指针 p0 / i / p2，原地一次遍历" },
    { id: 53, title: "最大子数组和", slug: "maximum-subarray", diff: "Medium", week: 1, day: "Day 5", cat: "普通数组", hot100: true, tip: "Kadane 算法：cur = max(x, cur + x)" },

    { id: 155, title: "最小栈", slug: "min-stack", diff: "Medium", week: 1, day: "Day 6", cat: "栈", hot100: true, tip: "栈元素存元组 (val, cur_min)，类封装极简实现" },
    { id: 206, title: "反转链表", slug: "reverse-linked-list", diff: "Easy", week: 1, day: "Day 6", cat: "链表", hot100: true, tip: "迭代三指针 prev/cur/nxt + 递归写法都要滚瓜烂熟" },
    { id: 21, title: "合并两个有序链表", slug: "merge-two-sorted-lists", diff: "Easy", week: 1, day: "Day 6", cat: "链表", hot100: true, tip: "虚拟头节点 dummy = ListNode(0) 避免分类讨论头指针" },
    { id: 141, title: "环形链表", slug: "linked-list-cycle", diff: "Easy", week: 1, day: "Day 6", cat: "链表", hot100: true, tip: "Floyd 快慢指针 while fast and fast.next:" },

    // ==================== WEEK 2 (12 Hot 100) ====================
    { id: 102, title: "二叉树的层序遍历", slug: "binary-tree-level-order-traversal", diff: "Medium", week: 2, day: "Day 8", cat: "二叉树", hot100: true, tip: "collections.deque + for _ in range(len(q)) 按层弹出" },
    { id: 438, title: "找到字符串中所有字母异位词", slug: "find-all-anagrams-in-a-string", diff: "Medium", week: 2, day: "Day 8", cat: "滑动窗口", hot100: true, tip: "定长滑动窗口 + Counter 或长度为 26 的数组计数" },
    { id: 994, title: "腐烂的橘子", slug: "rotting-oranges", diff: "Medium", week: 2, day: "Day 8", cat: "图论", hot100: true, tip: "多源 BFS 经典母题：所有初始烂橘子一起入 deque" },

    { id: 35, title: "搜索插入位置", slug: "search-insert-position", diff: "Easy", week: 2, day: "Day 9", cat: "二分查找", hot100: true, tip: "手写 lower_bound 闭区间模板，对照 bisect_left 验证" },
    { id: 34, title: "在排序数组中查找元素的第一个和最后一个位置", slug: "find-first-and-last-position-of-element-in-sorted-array", diff: "Medium", week: 2, day: "Day 9", cat: "二分查找", hot100: true, tip: "两次调用 lower_bound(target) 与 lower_bound(target + 1) - 1" },
    { id: 74, title: "搜索二维矩阵", slug: "search-a-2d-matrix", diff: "Medium", week: 2, day: "Day 9", cat: "二分查找", hot100: true, tip: "拉平下标映射：row, col = divmod(mid, n)" },

    { id: 215, title: "数组中的第 K 个最大元素", slug: "kth-largest-element-in-an-array", diff: "Medium", week: 2, day: "Day 10", cat: "堆", hot100: true, tip: "维护大小为 k 的小顶堆 heapq 或随机化快速选择" },
    { id: 347, title: "前 K 个高频元素", slug: "top-k-frequent-elements", diff: "Medium", week: 2, day: "Day 10", cat: "堆", hot100: true, tip: "Counter 统计词频 + 大小为 k 的小顶堆或桶排序 O(n)" },

    { id: 70, title: "爬楼梯", slug: "climbing-stairs", diff: "Easy", week: 2, day: "Day 11", cat: "动态规划", hot100: true, tip: "先用 @cache 写记忆化递归，再改写成 a, b = b, a + b" },
    { id: 104, title: "二叉树的最大深度", slug: "maximum-depth-of-binary-tree", diff: "Easy", week: 2, day: "Day 11", cat: "二叉树", hot100: true, tip: "1 + max(depth(left), depth(right))，建立递归直觉" },
    { id: 226, title: "翻转二叉树", slug: "invert-binary-tree", diff: "Easy", week: 2, day: "Day 11", cat: "二叉树", hot100: true, tip: "root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)" },
    { id: 94, title: "二叉树的中序遍历", slug: "binary-tree-inorder-traversal", diff: "Easy", week: 2, day: "Day 11", cat: "二叉树", hot100: true, tip: "递归 + 显式栈迭代双版本都必须会写" },

    // ==================== WEEK 3 (13 Hot 100) ====================
    { id: 11, title: "盛最多水的容器", slug: "container-with-most-water", diff: "Medium", week: 3, cat: "双指针", hot100: true, tip: "相向双指针，每次移动较短的那条边" },
    { id: 15, title: "三数之和", slug: "3sum", diff: "Medium", week: 3, cat: "双指针", hot100: true, tip: "排序 + 固定 i + 双指针，开发面必考去重细节" },
    { id: 42, title: "接雨水", slug: "trapping-rain-water", diff: "Hard", week: 3, cat: "双指针", hot100: true, tip: "相向双指针维护 pre_max / suf_max（O(1) 空间）+ 单调栈" },
    { id: 3, title: "无重复字符的最长子串", slug: "longest-substring-without-repeating-characters", diff: "Medium", week: 3, cat: "滑动窗口", hot100: true, tip: "开发面 TOP 3！滑窗 + dict/set 收缩左边界" },
    { id: 560, title: "和为 K 的子数组", slug: "subarray-sum-equals-k", diff: "Medium", week: 3, cat: "子串", hot100: true, tip: "前缀和 + defaultdict(int)，初始 cnt[0] = 1（有负数不能用滑窗！）" },
    { id: 239, title: "滑动窗口最大值", slug: "sliding-window-maximum", diff: "Hard", week: 3, cat: "子串", hot100: true, tip: "deque 维护单调递减下标队列，队头超窗 popleft" },
    { id: 76, title: "最小覆盖子串", slug: "minimum-window-substring", diff: "Hard", week: 3, cat: "子串", hot100: true, tip: "不定长滑窗模板，维护 need 计数避免每次比较整个字典" },
    { id: 238, title: "除自身以外数组的乘积", slug: "product-of-array-except-self", diff: "Medium", week: 3, cat: "普通数组", hot100: true, tip: "前缀积数组 + 倒序遍历乘后缀积，O(1) 额外空间" },
    { id: 41, title: "缺失的第一个正数", slug: "first-missing-positive", diff: "Hard", week: 3, cat: "普通数组", hot100: true, tip: "原地哈希：把数值 x 换回下标 x - 1 的座位" },
    { id: 73, title: "矩阵置零", slug: "set-matrix-zeroes", diff: "Medium", week: 3, cat: "矩阵", hot100: true, tip: "用首行首列做标记数组，实现 O(1) 空间" },
    { id: 54, title: "螺旋矩阵", slug: "spiral-matrix", diff: "Medium", week: 3, cat: "矩阵", hot100: true, tip: "维护上下左右四条边界 top/bottom/left/right 逐层收缩" },
    { id: 48, title: "旋转图像", slug: "rotate-image", diff: "Medium", week: 3, cat: "矩阵", hot100: true, tip: "顺时针 90° = 先转置（主对角线翻转）再每行左右翻转" },
    { id: 240, title: "搜索二维矩阵 II", slug: "search-a-2d-matrix-ii", diff: "Medium", week: 3, cat: "矩阵", hot100: true, tip: "从右上角 (0, n-1) 出发，大则左移、小则下移，O(m+n)" },

    // ==================== WEEK 4 (13 Hot 100 + 2 Dev) ====================
    { id: 234, title: "回文链表", slug: "palindrome-linked-list", diff: "Easy", week: 4, cat: "链表", hot100: true, tip: "快慢指针找中点 + 反转后半段链表 + 双指针比对" },
    { id: 142, title: "环形链表 II", slug: "linked-list-cycle-ii", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "快慢相遇后，一指针回 head 同速前进，再次相遇即入环点" },
    { id: 2, title: "两数相加", slug: "add-two-numbers", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "dummy 节点 + carry 进位 + divmod(total, 10)" },
    { id: 19, title: "删除链表的倒数第 N 个结点", slug: "remove-nth-node-from-end-of-list", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "dummy 节点 + fast 先走 n 步，防删头节点特判" },
    { id: 24, title: "两两交换链表中的节点", slug: "swap-nodes-in-pairs", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "dummy 节点，画图确认 3 根指针修改顺序" },
    { id: 25, title: "K 个一组翻转链表", slug: "reverse-nodes-in-k-group", diff: "Hard", week: 4, cat: "链表", hot100: true, tip: "大厂开发超高频！先数够 k 个再局部翻转并接回前后段" },
    { id: 138, title: "随机链表的复制", slug: "copy-list-with-random-pointer", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "哈希表映射 {原节点: 新节点}，两遍扫描清晰不易错" },
    { id: 148, title: "排序链表", slug: "sort-list", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "链表归并排序：快慢指针断链 + 合并两个有序链表" },
    { id: 23, title: "合并 K 个升序链表", slug: "merge-k-sorted-lists", diff: "Hard", week: 4, cat: "链表", hot100: true, tip: "heapq 存 (node.val, idx, node) 避开 ListNode 不可比较报错！" },
    { id: 146, title: "LRU 缓存", slug: "lru-cache", diff: "Medium", week: 4, cat: "链表", hot100: true, tip: "开发面第 1 高频！务必手写哈希表 + 环形哨兵双向链表" },
    { id: 394, title: "字符串解码", slug: "decode-string", diff: "Medium", week: 4, cat: "栈", hot100: true, tip: "遇到 '[' 压栈 (prev_str, k)，遇到 ']' 弹栈拼接" },
    { id: 739, title: "每日温度", slug: "daily-temperatures", diff: "Medium", week: 4, cat: "栈", hot100: true, tip: "单调栈母题：栈内存下标，遇更大值弹栈算下标差" },
    { id: 84, title: "柱状图中最大的矩形", slug: "largest-rectangle-in-histogram", diff: "Hard", week: 4, cat: "栈", hot100: true, tip: "首尾加哨兵 [0] + heights + [0]，单调递增栈秒杀" },
    { id: 227, title: "基本计算器 II", slug: "basic-calculator-ii", diff: "Medium", week: 4, cat: "栈", hot100: false, tip: "开发面高频模拟！注意负数除法用 int(stack.pop() / num)" },
    { id: 232, title: "用栈实现队列", slug: "implement-queue-using-stacks", diff: "Easy", week: 4, cat: "栈", hot100: false, tip: "双栈倒腾，均摊复杂度 O(1)，面试常问复杂度分析" },

    // ==================== WEEK 5 (11 Hot 100 + 2 Dev) ====================
    { id: 101, title: "对称二叉树", slug: "symmetric-tree", diff: "Easy", week: 5, cat: "二叉树", hot100: true, tip: "递归比较 is_mirror(p.left, q.right) and is_mirror(p.right, q.left)" },
    { id: 543, title: "二叉树的直径", slug: "diameter-of-binary-tree", diff: "Easy", week: 5, cat: "二叉树", hot100: true, tip: "后序求链长，用 nonlocal ans 顺便更新经过当前节点的直径" },
    { id: 108, title: "将有序数组转换为二叉搜索树", slug: "convert-sorted-array-to-binary-search-tree", diff: "Easy", week: 5, cat: "二叉树", hot100: true, tip: "取中点 mid 为根，左右区间递归建树（传下标省切片空间）" },
    { id: 98, title: "验证二叉搜索树", slug: "validate-binary-search-tree", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "传递上下界 (low, high) 递归，或中序遍历判断是否严格递增" },
    { id: 230, title: "二叉搜索树中第 K 小的元素", slug: "kth-smallest-element-in-a-bst", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "BST 中序遍历有序，迭代中序提前终止" },
    { id: 199, title: "二叉树的右视图", slug: "binary-tree-right-side-view", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "BFS 取每层末尾，或 DFS 按「根→右→左」首次到达深度即记录" },
    { id: 114, title: "二叉树展开为链表", slug: "flatten-binary-tree-to-linked-list", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "反前序（右→左→根）头插法，或 Morris O(1) 空间" },
    { id: 105, title: "从前序与中序遍历序列构造二叉树", slug: "construct-binary-tree-from-preorder-and-inorder-traversal", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "用 dict 预处理中序下标 {val: i}，避免每层 index() 退化 O(n^2)" },
    { id: 437, title: "路径总和 III", slug: "path-sum-iii", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "LC 560 前缀和思路搬到树上：DFS + 前缀和 dict + 回溯减 1" },
    { id: 236, title: "二叉树的最近公共祖先", slug: "lowest-common-ancestor-of-a-binary-tree", diff: "Medium", week: 5, cat: "二叉树", hot100: true, tip: "开发面超高频！分类讨论左右子树返回值，代码仅 8 行" },
    { id: 124, title: "二叉树中的最大路径和", slug: "binary-tree-maximum-path-sum", diff: "Hard", week: 5, cat: "二叉树", hot100: true, tip: "与 LC 543 同源：子链负贡献与 0 取 max，nonlocal ans 更新拐点" },
    { id: 103, title: "二叉树的锯齿形层序遍历", slug: "binary-tree-zigzag-level-order-traversal", diff: "Medium", week: 5, cat: "二叉树", hot100: false, tip: "层序遍历 + 奇数层 level[::-1] 翻转" },
    { id: 297, title: "二叉树的序列化与反序列化", slug: "serialize-and-deserialize-binary-tree", diff: "Hard", week: 5, cat: "二叉树", hot100: false, tip: "前序 DFS + iter(data.split(',')) 还原，工程感极强" },

    // ==================== WEEK 6 (8 Hot 100 + 3 Dev) ====================
    { id: 33, title: "搜索旋转排序数组", slug: "search-in-rotated-sorted-array", diff: "Medium", week: 6, cat: "二分查找", hot100: true, tip: "开发面超高频！判断 mid 落在左有序段还是右有序段" },
    { id: 153, title: "寻找旋转排序数组中的最小值", slug: "find-minimum-in-rotated-sorted-array", diff: "Medium", week: 6, cat: "二分查找", hot100: true, tip: "以 nums[-1] 为参照物，二分找第一个 <= nums[-1] 的数" },
    { id: 4, title: "寻找两个正序数组的中位数", slug: "median-of-two-sorted-arrays", diff: "Hard", week: 6, cat: "二分查找", hot100: true, tip: "在较短数组上二分划分线 i，保证左侧最大值 <= 右侧最小值" },
    { id: 45, title: "跳跃游戏 II", slug: "jump-game-ii", diff: "Medium", week: 6, cat: "贪心算法", hot100: true, tip: "造桥思维：维护当前桥尾 cur_right 与下一座桥最远 next_right" },
    { id: 763, title: "划分字母区间", slug: "partition-labels", diff: "Medium", week: 6, cat: "贪心算法", hot100: true, tip: "先记录每个字符最后出现下标 last = {c: i for i, c in enumerate(s)}" },
    { id: 295, title: "数据流的中位数", slug: "find-median-from-data-stream", diff: "Hard", week: 6, cat: "堆", hot100: true, tip: "对顶堆：左侧大顶堆（存负数）+ 右侧小顶堆，保持大小差 <= 1" },
    { id: 31, title: "下一个排列", slug: "next-permutation", diff: "Medium", week: 6, cat: "技巧", hot100: true, tip: "从右找第一个升序相邻对 → 找右边最小的大于者交换 → 反转后缀" },
    { id: 287, title: "寻找重复数", slug: "find-the-duplicate-number", diff: "Medium", week: 6, cat: "技巧", hot100: true, tip: "等价于 LC 142 环形链表 II（i -> nums[i]）" },
    { id: 912, title: "排序数组（手写快排/归并）", slug: "sort-an-array", diff: "Medium", week: 6, cat: "排序手写", hot100: false, tip: "开发面必考手写排序！随机化三路快排防重复元素退化 O(n^2)" },
    { id: 179, title: "最大数", slug: "largest-number", diff: "Medium", week: 6, cat: "排序手写", hot100: false, tip: "functools.cmp_to_key 自定义比较器，注意全 0 特判" },
    { id: 875, title: "爱吃香蕉的珂珂", slug: "koko-eating-bananas", diff: "Medium", week: 6, cat: "二分查找", hot100: false, tip: "二分答案经典母题，套 lower_bound 模板秒解" },

    // ==================== WEEK 7 (8 Hot 100 + 2 Dev) ====================
    { id: 46, title: "全排列", slug: "permutations", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "用 used 布尔数组标记已选元素，res.append(path[:])" },
    { id: 78, title: "子集", slug: "subsets", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "选或不选 / 枚举下一个元素两种模板都要熟" },
    { id: 17, title: "电话号码的字母组合", slug: "letter-combinations-of-a-phone-number", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "映射表 MAPPING + 长度等于 n 时 ''.join(path)" },
    { id: 39, title: "组合总和", slug: "combination-sum", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "允许重复选同一数字：递归传 i 而非 i + 1，排序后可剪枝" },
    { id: 22, title: "括号生成", slug: "generate-parentheses", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "维护左括号数 open < n 可填 '('，close < open 可填 ')'" },
    { id: 79, title: "单词搜索", slug: "word-search", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "网格回溯，原地置 '#' 标记访问并在回溯时恢复" },
    { id: 131, title: "分割回文串", slug: "palindrome-partitioning", diff: "Medium", week: 7, cat: "回溯", hot100: true, tip: "切片 t = s[start:i+1]，判回文直接写 t == t[::-1]" },
    { id: 51, title: "N 皇后", slug: "n-queens", diff: "Hard", week: 7, cat: "回溯", hot100: true, tip: "用三个 set/bool 数组记录列、主对角线(r-c)、副对角线(r+c)" },
    { id: 40, title: "组合总和 II", slug: "combination-sum-ii", diff: "Medium", week: 7, cat: "回溯", hot100: false, tip: "排序 + 同层去重核心判断：if i > start and nums[i] == nums[i-1]: continue" },
    { id: 93, title: "复原 IP 地址", slug: "restore-ip-addresses", diff: "Medium", week: 7, cat: "回溯", hot100: false, tip: "大厂开发高频！注意前导零与 0 <= int(seg) <= 255 剪枝" },

    // ==================== WEEK 8 (3 Hot 100 + 4 Dev) ====================
    { id: 200, title: "岛屿数量", slug: "number-of-islands", diff: "Medium", week: 8, cat: "图论", hot100: true, tip: "网格 DFS/BFS 淹没沉岛，方向数组 ((0,1),(0,-1),(1,0),(-1,0))" },
    { id: 207, title: "课程表", slug: "course-schedule", diff: "Medium", week: 8, cat: "图论", hot100: true, tip: "Kahn 拓扑排序（BFS + 入度数组）或三色标记 DFS 判环" },
    { id: 208, title: "实现 Trie (前缀树)", slug: "implement-trie-prefix-tree", diff: "Medium", week: 8, cat: "图论", hot100: true, tip: "节点类用 children: dict + is_end: bool，Python 写起来超优雅" },
    { id: 695, title: "岛屿的最大面积", slug: "max-area-of-island", diff: "Medium", week: 8, cat: "图论", hot100: false, tip: "在 LC 200 基础上让 dfs 返回连通块大小" },
    { id: 210, title: "课程表 II", slug: "course-schedule-ii", diff: "Medium", week: 8, cat: "图论", hot100: false, tip: "Kahn 拓扑排序直接返回出队序列 order" },
    { id: 684, title: "冗余连接", slug: "redundant-connection", diff: "Medium", week: 8, cat: "图论", hot100: false, tip: "并查集模板入门题：第一条 union 返回 False 的边即答案" },
    { id: 743, title: "网络延迟时间", slug: "network-delay-time", diff: "Medium", week: 8, cat: "图论", hot100: false, tip: "堆优化 Dijkstra 最短路标准模板题" },

    // ==================== WEEK 9 (8 Hot 100 + 1 Dev) ====================
    { id: 198, title: "打家劫舍", slug: "house-robber", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "先写 @cache 递归选/不选，再压缩成 O(1) 滚动变量 f0, f1" },
    { id: 279, title: "完全平方数", slug: "perfect-squares", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "完全背包模型，物品为 1, 4, 9, ..." },
    { id: 322, title: "零钱兑换", slug: "coin-change", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "完全背包高频母题：dp = [math.inf] * (amount + 1), dp[0] = 0" },
    { id: 139, title: "单词拆分", slug: "word-break", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "wordSet = set(wordDict) 加速查找 + 一维 DP / @cache" },
    { id: 300, title: "最长递增子序列", slug: "longest-increasing-subsequence", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "O(n^2) DP + 贪心 + bisect_left 维护末尾数组 O(n log n)" },
    { id: 152, title: "乘积最大子数组", slug: "maximum-product-subarray", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "负负得正！同时维护以当前结尾的 cur_max 和 cur_min" },
    { id: 416, title: "分割等和子集", slug: "partition-equal-subset-sum", diff: "Medium", week: 9, cat: "动态规划", hot100: true, tip: "0-1 背包母题，一维滚动数组注意内层容量必须倒序遍历！" },
    { id: 32, title: "最长有效括号", slug: "longest-valid-parentheses", diff: "Hard", week: 9, cat: "动态规划", hot100: true, tip: "栈底压入哨兵 -1 存最后一个未匹配右括号下标，简洁高效" },
    { id: 213, title: "打家劫舍 II", slug: "house-robber-ii", diff: "Medium", week: 9, cat: "动态规划", hot100: false, tip: "环形拆成 max(rob(nums[:-1]), rob(nums[1:])) 复用 LC 198" },

    // ==================== WEEK 10 (5 Hot 100 + 1 Dev) ====================
    { id: 62, title: "不同路径", slug: "unique-paths", diff: "Medium", week: 10, cat: "多维动态规划", hot100: true, tip: "二维网格 DP 入门，也可直接 math.comb(m + n - 2, m - 1)" },
    { id: 64, title: "最小路径和", slug: "minimum-path-sum", diff: "Medium", week: 10, cat: "多维动态规划", hot100: true, tip: "dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + grid[i][j]" },
    { id: 5, title: "最长回文子串", slug: "longest-palindromic-substring", diff: "Medium", week: 10, cat: "多维动态规划", hot100: true, tip: "中心扩展法（枚举奇数中心与偶数中心）O(1) 空间且好写" },
    { id: 1143, title: "最长公共子序列", slug: "longest-common-subsequence", diff: "Medium", week: 10, cat: "多维动态规划", hot100: true, tip: "二维序列 DP 母题，注意 dp 表开 (m+1) x (n+1) 省边界判断" },
    { id: 72, title: "编辑距离", slug: "edit-distance", diff: "Medium", week: 10, cat: "多维动态规划", hot100: true, tip: "增/删/改三种状态转移，先写 @cache(i, j) 5 分钟搞懂！" },
    { id: 460, title: "LFU 缓存", slug: "lfu-cache", diff: "Hard", week: 10, cat: "设计题", hot100: false, tip: "巩固双向链表设计能力：freq_to_list + key_to_node + min_freq" }
  ],

  syntaxCompare: [
    { topic: "整数除法", cpp: "a / b (向零取整)", py: "a // b (向下取整) / int(a / b) (向零)", note: "-3 // 2 == -2，需要向零取整必须写 int(a / b)" },
    { topic: "自增自减", cpp: "i++ / ++i / i--", py: "i += 1 / i -= 1", note: "Python 没有 ++ 和 -- 运算符" },
    { topic: "逻辑运算", cpp: "&& / || / !", py: "and / or / not", note: "支持链式比较：0 <= x < n" },
    { topic: "三元表达式", cpp: "cond ? a : b", py: "a if cond else b", note: "条件写在中间" },
    { topic: "交换变量", cpp: "swap(a, b)", py: "a, b = b, a", note: "元组解包，无需临时变量" },
    { topic: "无穷大", cpp: "INT_MAX / INT_MIN", py: "math.inf / -math.inf", note: "Python int 无限精度，永不溢出" },
    { topic: "判空 / 判 NULL", cpp: "numsSize == 0 / p == NULL", py: "if not nums: / if not p:", note: "空容器、0、None 均为 False" },
    { topic: "倒序循环", cpp: "for (int i=n-1; i>=0; i--)", py: "for i in range(n - 1, -1, -1):", note: "range 右边界不包含，所以终点是 -1" },
    { topic: "带下标遍历", cpp: "for (int i=0; i<n; i++)", py: "for i, x in enumerate(nums):", note: "力扣 Python3 最高频写法" },
    { topic: "ASCII 转换", cpp: "c - 'a'", py: "ord(c) - ord('a')", note: "数字转字符用 chr(97)" },
    { topic: "动态数组", cpp: "vector<int>", py: "list", note: "尾部 append/pop 均摊 O(1)" },
    { topic: "双端队列", cpp: "queue / deque", py: "collections.deque", note: "popleft() 为 O(1)，严禁用 list.pop(0)" },
    { topic: "哈希表 / 集合", cpp: "unordered_map / set", py: "dict / set / Counter / defaultdict", note: "查询平均 O(1)，3.7+ dict 保序" },
    { topic: "优先队列（堆）", cpp: "priority_queue (大顶堆)", py: "heapq (默认小顶堆)", note: "大顶堆存负数 -x" },
    { topic: "平衡树有序集合", cpp: "std::set / multiset", py: "sortedcontainers.SortedList", note: "力扣 Python3 环境已预装" }
  ],

  pitfalls: [
    {
      title: "1. 二维数组浅拷贝大坑",
      bad: "dp = [[0] * n] * m  # 所有行共享同一引用！改一行全改",
      good: "dp = [[0] * n for _ in range(m)]  # 每行独立新建列表",
      why: "乘号 `* m` 只是把同一个列表对象的引用复制了 m 份。"
    },
    {
      title: "2. 回溯收集答案全是空列表",
      bad: "res.append(path)  # 存的是引用，回溯 pop() 后全变空！",
      good: "res.append(path[:])  # 或 path.copy() 浅拷贝快照",
      why: "path 在整个 DFS 过程中会被反复修改，必须拷贝当前状态。"
    },
    {
      title: "3. 原地修改数组参数失效",
      bad: "nums = nums[-k:] + nums[:-k]  # 只改了局部形参指向！",
      good: "nums[:] = nums[-k:] + nums[:-k]  # 切片赋值修改实参内容",
      why: "直接赋值只是把局部变量 nums 重新绑定到新对象，调用方看不到变化。"
    },
    {
      title: "4. 用 list.pop(0) 写 BFS 超时",
      bad: "q = [root]; node = q.pop(0)  # O(n) 搬移整段数组！",
      good: "q = deque([root]); node = q.popleft()  # O(1)",
      why: "list 底层是连续数组，头部弹出需要把后面所有元素前移一位。"
    },
    {
      title: "5. 循环里拼接字符串退化 O(n²)",
      bad: "s = ''\nfor c in chars:\n    s += c  # 每次都分配新字符串拷贝",
      good: "parts = []\nfor c in chars:\n    parts.append(c)\ns = ''.join(parts)  # O(n)",
      why: "Python 字符串不可变，循环 += 会反复重新申请内存。"
    },
    {
      title: "6. heapq 存 ListNode 等对象报错",
      bad: "heapq.heappush(h, (node.val, node))  # val 相等时比较 node 报 TypeError",
      good: "heapq.heappush(h, (node.val, idx, node))  # 加入递增唯一序号 idx",
      why: "元组比较遇到第一项相等时会继续比较第二项，ListNode 未实现 `<`。"
    },
    {
      title: "7. 嵌套 DFS 修改外层变量 UnboundLocalError",
      bad: "ans = 0\ndef dfs(u):\n    ans = max(ans, 1)  # 报错！被视作局部变量",
      good: "ans = 0\ndef dfs(u):\n    nonlocal ans\n    ans = max(ans, 1)",
      why: "在内部函数对不可变外层变量重新赋值，必须显式声明 nonlocal。"
    },
    {
      title: "8. 深度递归触发默认 1000 层栈限制",
      bad: "# 退化成链表的 10^5 节点二叉树直接 RecursionError",
      good: "import sys\nsys.setrecursionlimit(10**6)",
      why: "Python 默认最大递归深度仅 1000，写深 DFS 前顺手调大。"
    }
  ],

  day1Compare: [
    {
      title: "LC 27. 移除元素（你的 C 代码 → 地道 Python）",
      cCode: `int removeElement(int* nums, int numsSize, int val) {
    int left = 0;
    for (int right = 0; right < numsSize; right++) {
        if (nums[right] != val) {
            nums[left] = nums[right];
            left++;
        }
    }
    return left;
}`,
      pyCode: `class Solution:
    def removeElement(self, nums: list[int], val: int) -> int:
        left = 0
        for x in nums:        # 不需要传 numsSize，直接遍历值
            if x != val:
                nums[left] = x
                left += 1     # 没有 left++，用 += 1
        return left`
    },
    {
      title: "LC 26. 删除有序数组重复项 → 🔥 Hot 100 LC 283. 移动零",
      cCode: `int removeDuplicates(int* nums, int numsSize) {
    if (numsSize == 0) return 0;
    int k = 1;
    for (int i = 1; i < numsSize; i++) {
        if (nums[i] != nums[i-1]) {
            nums[k] = nums[i];
            k++;
        }
    }
    return k;
}`,
      pyCode: `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        left = 0
        for right in range(len(nums)):
            if nums[right] != 0:
                # 元组解包原地交换，无需 temp 变量！
                nums[left], nums[right] = nums[right], nums[left]
                left += 1`
    }
  ],

  interviewQA: [
    {
      q: "list 底层实现与各操作复杂度？",
      a: "动态指针数组（类似 C++ vector）。尾部 append/pop 均摊 O(1)（按约 1.125 倍扩容）；头部 insert(0)/pop(0) 和 `x in list` 均为 O(n)。"
    },
    {
      q: "dict 和 set 底层实现是什么？有序吗？",
      a: "开放寻址法哈希表，增删查平均 O(1)、最坏 O(n)。Python 3.7+ 起 dict 在语言规范层保证保持插入顺序（紧凑数组 + 稀疏索引表，省内存）。"
    },
    {
      q: "Python 的 sort() / sorted() 是什么排序算法？",
      a: "Timsort（归并排序 + 插入排序的混合稳定排序）。平均和最坏 O(n log n)，对部分有序数据最好可达 O(n)，额外空间 O(n)。"
    },
    {
      q: "开发面试问：你主语言不是 Python，为什么用 Python 刷算法？",
      a: "自然回答：「Python 语法简洁、不容易在面试 20 分钟内被指针/模板样板代码绊住，可以把精力聚焦在思路演进、边界和复杂度优化上；工程开发里我同样熟悉主力语言。」同时写 LRU 这类题务必手写双向链表，不要偷懒调 OrderedDict。"
    }
  ],

  templates: [
    {
      id: "acm",
      cat: "笔试 I/O",
      title: "ACM 模式极速输入输出模板",
      code: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)
    n = int(next(it))
    nums = [int(next(it)) for _ in range(n)]
    print(sum(nums))

if __name__ == "__main__":
    solve()`
    },
    {
      id: "bsearch",
      cat: "二分查找",
      title: "统一闭区间二分模板（lower_bound）",
      code: `def lower_bound(nums: list[int], target: int) -> int:
    """返回第一个 >= target 的下标；若全小于 target 返回 len(nums)"""
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left

# 整数数组 4 种边界速推：
# >= target : lower_bound(nums, target)
# >  target : lower_bound(nums, target + 1)
# <  target : lower_bound(nums, target) - 1
# <= target : lower_bound(nums, target + 1) - 1`
    },
    {
      id: "window",
      cat: "滑动窗口",
      title: "不定长滑动窗口模板（LC 3 / 76）",
      code: `from collections import defaultdict

def sliding_window(s: str) -> int:
    window = defaultdict(int)
    left = ans = 0
    for right, c in enumerate(s):
        window[c] += 1                      # 1. 右端点进窗
        while window[c] > 1:                # 2. 不合法时收缩左端点
            window[s[left]] -= 1
            left += 1
        ans = max(ans, right - left + 1)    # 3. 更新答案
    return ans`
    },
    {
      id: "monostack",
      cat: "栈与队列",
      title: "单调栈模板（右侧首个更大值 / LC 739）",
      code: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    ans = [0] * len(temperatures)
    stack = []  # 存下标，栈顶到栈底对应值单调递增
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            idx = stack.pop()
            ans[idx] = i - idx
        stack.append(i)
    return ans`
    },
    {
      id: "bfs",
      cat: "树与图",
      title: "二叉树 BFS 层序遍历模板（LC 102）",
      code: `from collections import deque

def level_order(root) -> list[list[int]]:
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(level)
    return res`
    },
    {
      id: "backtrack",
      cat: "回溯",
      title: "回溯通用模板（子集/组合 + 同层去重）",
      code: `def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res, path = [], []

    def dfs(start: int, remain: int):
        if remain == 0:
            res.append(path[:])             # 务必拷贝！
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remain:
                break                       # 排序后剪枝
            if i > start and candidates[i] == candidates[i - 1]:
                continue                    # 同层去重
            path.append(candidates[i])
            dfs(i + 1, remain - candidates[i])
            path.pop()

    dfs(0, target)
    return res`
    },
    {
      id: "topo",
      cat: "树与图",
      title: "Kahn 拓扑排序模板（LC 207 / 210）",
      code: `from collections import defaultdict, deque

def topo_sort(n: int, edges: list[list[int]]) -> list[int]:
    graph = defaultdict(list)
    indeg = [0] * n
    for u, v in edges:  # u -> v
        graph[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []`
    },
    {
      id: "uf",
      cat: "树与图",
      title: "并查集（隔代路径压缩）",
      code: `class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, x: int, y: int) -> bool:
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False
        self.parent[rx] = ry
        return True`
    },
    {
      id: "dijkstra",
      cat: "树与图",
      title: "堆优化 Dijkstra 最短路（LC 743）",
      code: `import heapq, math

def dijkstra(n: int, graph: dict[int, list[tuple[int, int]]], start: int) -> list[int]:
    dist = [math.inf] * n
    dist[start] = 0
    heap = [(0, start)]  # (距离, 节点)
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist`
    },
    {
      id: "dp",
      cat: "动态规划",
      title: "Python 独门捷径：@cache 记忆化搜索",
      code: `from functools import cache

# 例：编辑距离 LC 72（写完记忆化再改递推，10 倍降维打击）
def min_distance(word1: str, word2: str) -> int:
    @cache
    def dfs(i: int, j: int) -> int:
        if i < 0:
            return j + 1
        if j < 0:
            return i + 1
        if word1[i] == word2[j]:
            return dfs(i - 1, j - 1)
        return min(dfs(i - 1, j), dfs(i, j - 1), dfs(i - 1, j - 1)) + 1
    return dfs(len(word1) - 1, len(word2) - 1)`
    },
    {
      id: "qsort",
      cat: "开发手写",
      title: "随机化三路快排（LC 912 面试必背）",
      code: `import random

def quick_sort(nums: list[int], l: int, r: int) -> None:
    if l >= r:
        return
    pivot = nums[random.randint(l, r)]
    lt, i, gt = l, l, r
    while i <= gt:
        if nums[i] < pivot:
            nums[lt], nums[i] = nums[i], nums[lt]
            lt += 1
            i += 1
        elif nums[i] > pivot:
            nums[i], nums[gt] = nums[gt], nums[i]
            gt -= 1
        else:
            i += 1
    quick_sort(nums, l, lt - 1)
    quick_sort(nums, gt + 1, r)`
    },
    {
      id: "lru",
      cat: "开发手写",
      title: "手写双向链表 + 哈希表 LRU（LC 146 面试王牌）",
      code: `class DNode:
    __slots__ = ("key", "val", "prev", "next")
    def __init__(self, key: int = 0, val: int = 0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map: dict[int, DNode] = {}
        self.dummy = DNode()
        self.dummy.prev = self.dummy.next = self.dummy

    def _remove(self, node: DNode) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _push_front(self, node: DNode) -> None:
        node.prev = self.dummy
        node.next = self.dummy.next
        node.prev.next = node
        node.next.prev = node

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._push_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            node = self.map[key]
            node.val = value
            self._remove(node)
            self._push_front(node)
            return
        node = DNode(key, value)
        self.map[key] = node
        self._push_front(node)
        if len(self.map) > self.cap:
            tail = self.dummy.prev
            self._remove(tail)
            del self.map[tail.key]`
    }
  ]
};
