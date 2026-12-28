# Python 刷力扣速查表 & 开发岗常用算法模板

> 专为 **C/C++ 转 Python 刷力扣** 设计，随手查阅，不讲废话。

---

## 一、C/C++ vs Python 语法速查对照

| 场景 | C / C++ | Python 3 | 注意事项 |
| :--- | :--- | :--- | :--- |
| 整除 | `a / b`（向零取整） | `a // b`（**向下取整**） | 负数向零取整用 `int(a / b)`：`-3 // 2 == -2`，`int(-3 / 2) == -1` |
| 自增 | `i++` / `++i` | `i += 1` | Python **没有 `++` 和 `--`** |
| 逻辑运算 | `&&`、`||`、`!` | `and`、`or`、`not` | 支持链式比较：`0 <= x < n` |
| 三元表达式 | `cond ? a : b` | `a if cond else b` | |
| 交换变量 | `swap(a, b)` | `a, b = b, a` | 无需临时变量 |
| 正/负无穷 | `INT_MAX` / `INT_MIN` | `math.inf` / `-math.inf` | Python 整数无限精度，不会溢出 |
| 判空 / 判 NULL | `if (numsSize == 0)` / `if (p == NULL)` | `if not nums:` / `if not p:` | 空列表/空串/空字典/`0`/`None` 均为 `False` |
| 倒序遍历 | `for (int i = n-1; i >= 0; i--)` | `for i in range(n - 1, -1, -1):` | 右边界不包含，所以写 `-1` |
| 同时拿下标和值 | 手写 `i` 和 `nums[i]` | `for i, x in enumerate(nums):` | 刷题最高频写法 |
| 字符与 ASCII | `c - 'a'` | `ord(c) - ord('a')` | 数字转字符用 `chr(97)` → `'a'` |
| 动态数组 | `vector<int>` | `list` | 尾部 `append`/`pop` 为 `O(1)` |
| 队列 / 双端队列 | `queue` / `deque` | `collections.deque` | `append`/`popleft` 为 `O(1)`，**别用 `list.pop(0)`** |
| 哈希表 / 哈希集合 | `unordered_map` / `unordered_set` | `dict` / `set` | 计数用 `Counter`，免判空用 `defaultdict` |
| 优先级队列（堆） | `priority_queue`（默认大顶堆） | `heapq`（**默认小顶堆**） | 大顶堆存 `-x` |
| 有序集合（红黑树） | `std::set` / `std::multiset` | `from sortedcontainers import SortedList` | 力扣环境已预装 |

---

## 二、C/C++ 转 Python 的 8 个头号踩坑点

1. **二维数组浅拷贝坑**：
   - 错误：`dp = [[0] * n] * m`（所有行指向同一个列表对象，改一行全改！）
   - 正确：`dp = [[0] * n for _ in range(m)]`
2. **回溯收集结果全是空列表**：
   - 错误：`res.append(path)`（存的是引用，回溯 `pop` 后变空）
   - 正确：`res.append(path[:])` 或 `res.append(path.copy())`
3. **原地修改数组参数失效**：
   - 错误：`nums = new_list`（只改了局部变量绑定）
   - 正确：`nums[:] = new_list`（切片赋值，原地修改实参内容）
4. **队列用 `list.pop(0)` 超时**：
   - `list.pop(0)` 是 `O(n)`，BFS 必须用 `collections.deque` + `popleft()`（`O(1)`）。
5. **循环里拼接字符串 `s += c` 退化成 `O(n^2)`**：
   - 字符串不可变，应先 `parts.append(c)`，最后 `''.join(parts)`（`O(n)`）。
6. **`heapq` 存对象（如 `ListNode`）报错**：
   - 当元组第一个元素相等时，Python 会比较第二个元素，`ListNode` 不可比较会报 `TypeError`。
   - 解决：塞一个递增序号 `heapq.heappush(h, (node.val, idx, node))`。
7. **嵌套函数修改外层基本类型变量报错**：
   - 在 `def dfs():` 内修改外层 `ans = 0`，需先声明 `nonlocal ans`。
8. **递归深度超限（默认 1000 层）**：
   - 写深 DFS / 链表递归时加 `import sys; sys.setrecursionlimit(10**6)`。

---

## 三、开发岗面试官必问的 Python 底层复杂度

| 数据结构 / 操作 | 底层实现 | 时间复杂度 | 备注 |
| :--- | :--- | :--- | :--- |
| `list.append` / `list.pop()` | 动态指针数组（类似 `vector`） | 均摊 `O(1)` | 扩容按约 1.125 倍增长 |
| `list.insert(0, x)` / `list.pop(0)` / `x in list` | 线性扫描/搬移 | `O(n)` | 高频性能陷阱 |
| `dict` / `set` 增删查 `x in s` | 开放寻址法哈希表 | 平均 `O(1)` | Python 3.7+ `dict` 保持插入顺序 |
| `deque.append/appendleft/pop/popleft` | 双向分块链表 | `O(1)` | 随机下标访问中间元素是 `O(n)` |
| `list.sort()` / `sorted()` | **Timsort**（归并 + 插入） | 均/最坏 `O(n log n)`，最好 `O(n)` | **稳定排序**，空间 `O(n)` |
| `heapq.heapify(arr)` | Floyd 原地建堆 | `O(n)` | 单次 `heappush`/`heappop` 为 `O(log n)` |

---

## 四、国内大厂笔试 ACM 模式 I/O 模板

```python
import sys

def solve():
    # 方式 1：一次性读取全部空白分隔 token（最快，最推荐）
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)
    n = int(next(it))
    nums = [int(next(it)) for _ in range(n)]
    print(sum(nums))

    # 方式 2：逐行读取（适合字符串带空格或按行处理）
    # input = sys.stdin.readline
    # line = input().strip()
    # a, b = map(int, input().split())

if __name__ == "__main__":
    solve()
```

---

## 五、高频算法 Python 模板库

### 1. 二分查找（统一闭区间模板，永不迷糊）

```python
def lower_bound(nums: list[int], target: int) -> int:
    """返回第一个 >= target 的下标；若全小于 target，返回 len(nums)"""
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left

# 变形速推（整数数组）：
# >= target : lower_bound(nums, target)
# >  target : lower_bound(nums, target + 1)
# <  target : lower_bound(nums, target) - 1
# <= target : lower_bound(nums, target + 1) - 1
```

### 2. 滑动窗口模板

```python
from collections import defaultdict

def sliding_window(s: str) -> int:
    window = defaultdict(int)
    left = ans = 0
    for right, c in enumerate(s):
        window[c] += 1                      # 1. 右端点进窗口
        while window[c] > 1:                # 2. 不合法时收缩左端点
            window[s[left]] -= 1
            left += 1
        ans = max(ans, right - left + 1)    # 3. 更新答案
    return ans
```

### 3. 单调栈模板（找右侧第一个更大元素）

```python
def next_greater(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [-1] * n
    stack = []  # 存下标，保持对应值单调递减
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            idx = stack.pop()
            ans[idx] = x  # 或 i - idx（如每日温度 LC 739）
        stack.append(i)
    return ans
```

### 4. 二叉树 BFS 层序遍历模板

```python
from collections import deque

def level_order(root) -> list[list[int]]:
    if not root:
        return []
    res = []
    q = deque([root])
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
    return res
```

### 5. 回溯模板（子集 / 组合 / 排列）

```python
def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    def dfs(start: int):
        res.append(path[:])                 # 务必浅拷贝！
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
    dfs(0)
    return res
```

### 6. 图论：Kahn 拓扑排序 + 并查集 + 堆优化 Dijkstra

```python
from collections import defaultdict, deque
import heapq, math

# --- 拓扑排序（LC 207 / 210）---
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
    return order if len(order) == n else []

# --- 并查集（路径压缩）---
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]  # 隔代压缩
            x = self.parent[x]
        return x

    def union(self, x: int, y: int) -> bool:
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False
        self.parent[rx] = ry
        return True

# --- 堆优化 Dijkstra（非负权最短路）---
def dijkstra(n: int, graph: dict[int, list[tuple[int, int]]], start: int) -> list[int]:
    dist = [math.inf] * n
    dist[start] = 0
    heap = [(0, start)]  # (距离, 节点)
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    return dist
```

### 7. 动态规划：Python 独门捷径（先 `@cache` 后递推）

```python
from functools import cache

# 例：打家劫舍 LC 198
def rob(nums: list[int]) -> int:
    @cache
    def dfs(i: int) -> int:
        if i < 0:
            return 0
        return max(dfs(i - 1), dfs(i - 2) + nums[i])
    return dfs(len(nums) - 1)
```

### 8. 开发岗必背手写题：随机化快排 & 双向链表 LRU

```python
import random

# --- 随机化三路快排（LC 912，防止大量重复元素退化 O(n^2)）---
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
    quick_sort(nums, gt + 1, r)

# --- 手写双向链表 + 哈希表 LRU（LC 146，面试加分写法）---
class DNode:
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
        self.dummy.prev = self.dummy.next = self.dummy  # 环形哨兵节点，代码极简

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
            del self.map[tail.key]
```
