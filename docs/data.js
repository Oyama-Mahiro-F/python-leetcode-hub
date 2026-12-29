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
        {
          day: "Day 0",
          short: "零基础必看",
          topic: "零基础必看：变量、分支、循环、数组、函数、哈希表",
          points: [
            "变量定义、基本类型与 print 输出",
            "if / elif / else 缩进与逻辑运算",
            "for / while 循环与彻底搞懂 range()",
            "数组（list）创建、读写、增删与遍历",
            "函数 def 定义与看懂力扣 class Solution",
            "哈希表（dict 字典 & set 集合）零基础入门"
          ],
          diffs: [
            "这是专门为**完全没写过 Python、但学过 C 语言**的同学准备的 0 基础起步课。把下面 6 个模块敲一遍，你就能看懂并写出基础 Python 刷题代码了！",
            "本地已同步生成可运行的练手脚本：`python_leetcode/week01_syntax/day00_python_basics.py`，强烈建议边看边运行改数字。"
          ],
          sections: [
            {
              title: "模块 1：变量、基本类型、注释与输出",
              desc: "Python 是动态类型语言，**声明变量不需要写 `int` / `double` / `char`**，直接 `变量名 = 值`；行尾**不需要分号 `;`**；注释用 `#`（C 是 `//`）。",
              cCode: `// C：必须写类型和分号
int a = 10;
double pi = 3.14;
bool ok = true;       // 小写 true / false
int* p = NULL;        // 空指针
printf("a=%d, pi=%.2f\\n", a, pi);

// 除法注意：C 里 7 / 2 == 3（整除）`,
              pyCode: `# Python：直接赋值，自动推断类型，整数永不溢出
a = 10                # 整数 int
pi = 3.14             # 浮点 float
name = "Python"       # 字符串 str（单/双引号都行）
ok = True             # 布尔 bool（注意首字母大写 True / False）
p = None              # 空值（相当于 C 的 NULL）
print(f"a={a}, pi={pi:.2f}")  # f-string 格式化输出

# 除法注意：Python 中 / 是小数除法，// 才是整除！
x = 7 / 2             # 3.5（小数）
y = 7 // 2            # 3（整除）
z = 2 ** 10           # 1024（次方运算符）`
            },
            {
              title: "模块 2：条件分支 if / elif / else（核心是缩进！）",
              desc: "Python **没有大括号 `{}`**，条件也不需要加小括号 `()`。它靠**行尾冒号 `:`** + **统一 4 空格缩进**来判断哪些代码属于 `if` 块。C 的 `else if` 在 Python 缩写为 `elif`，逻辑运算 `&& / || / !` 改成英文单词 `and / or / not`。",
              cCode: `int score = 85;
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80 && score < 90) {
    printf("B\\n");
} else if (score >= 60 || score == 59) {
    printf("C\\n");
} else {
    printf("D\\n");
}
// 三元表达式
int pass = (score >= 60) ? 1 : 0;`,
              pyCode: `score = 85
if score >= 90:
    print("A")
elif 80 <= score < 90:      # 支持连写！等价于 score >= 80 and score < 90
    print("B")
elif score >= 60 or score == 59:
    print("C")
else:
    print("D")

# 三元表达式（条件放中间）
passed = 1 if score >= 60 else 0`
            },
            {
              title: "模块 3：循环 for / while（彻底搞懂 range！）",
              desc: "Python **没有 C 风格的 `for (int i = 0; i < n; i++)`**，也没有 `i++`。需要按数字循环时，固定写 `for i in range(...):`；`range(起点, 终点, 步长)` 永远是**左闭右开（包含起点，不包含终点）**。`break` 和 `continue` 用法和 C 完全一致。",
              table: [
                { expr: "range(5)", result: "0, 1, 2, 3, 4", cEquiv: "for (int i = 0; i < 5; i++)" },
                { expr: "range(1, 5)", result: "1, 2, 3, 4", cEquiv: "for (int i = 1; i < 5; i++)" },
                { expr: "range(0, 10, 2)", result: "0, 2, 4, 6, 8", cEquiv: "for (int i = 0; i < 10; i += 2)" },
                { expr: "range(4, -1, -1)", result: "4, 3, 2, 1, 0", cEquiv: "for (int i = 4; i >= 0; i--)" }
              ],
              cCode: `// C 的 for 循环与 while 循环
int sum = 0;
for (int i = 0; i < 5; i++) {
    sum += i;
}

int k = 5;
while (k > 0) {
    if (k == 2) break;
    k--;
}`,
              pyCode: `# Python 的 for 循环与 while 循环
total = 0
for i in range(5):          # i 依次取 0, 1, 2, 3, 4
    total += i              # 注意：不能写 total++

k = 5
while k > 0:
    if k == 2:
        break               # break / continue 与 C 完全一样
    k -= 1                  # 没有 k--，必须写 k -= 1`
            },
            {
              title: "模块 4：数组（Python 叫列表 list）从零上手",
              desc: "在 Python 中你不需要提前定死数组长度，也不用 `malloc`。用方括号 `[]` 就能建一个可自动扩容的列表 `list`，下标和 C 一样从 `0` 开始，用 `len(nums)` 拿长度，用 `append()` 往末尾加元素，用 `pop()` 删掉末尾元素。",
              cCode: `// C：必须提前定长度，且函数还要额外传 numsSize
int nums[3] = {10, 20, 30};
int zeros[5] = {0};         // 5 个 0
int n = 3;
int first = nums[0];
int last  = nums[n - 1];
nums[1] = 25;               // 修改下标 1

// 遍历数组
for (int i = 0; i < n; i++) {
    printf("%d ", nums[i]);
}`,
              pyCode: `# Python：list 自动扩容，自带长度 len()
empty = []                  # 空数组
nums = [10, 20, 30]         # 直接初始化
zeros = [0] * 5             # [0, 0, 0, 0, 0]（创建 n 个 0 的常用写法！）
n = len(nums)               # 拿长度：3
first = nums[0]             # 首元素：10
last  = nums[-1]            # 尾元素：30（-1 就是倒数第 1 个！）
nums[1] = 25                # 修改下标 1

nums.append(40)             # 末尾追加 -> [10, 25, 30, 40]
x = nums.pop()              # 末尾弹出 -> x=40, nums=[10, 25, 30]

# 遍历方式 1：直接拿每个元素的值（最常用！）
for x in nums:
    print(x)

# 遍历方式 2：按 C 习惯用下标遍历
for i in range(len(nums)):
    print(nums[i])`
            },
            {
              title: "模块 5：函数 def 定义与看懂力扣的 class Solution",
              desc: "定义函数用关键字 `def 函数名(参数):`，返回值用 `return`（不用提前写返回类型）。力扣题目代码框里的 `class Solution:`、`self`、`: list[int]`、`-> int` 一眼看懂，不用被吓到！",
              cCode: `// C 函数定义与调用
int add(int a, int b) {
    return a + b;
}
int res = add(3, 5);

// 力扣 C 模板：必须手动传数组指针和长度
int maxVal(int* nums, int numsSize) {
    int mx = nums[0];
    for (int i = 1; i < numsSize; i++) {
        if (nums[i] > mx) mx = nums[i];
    }
    return mx;
}`,
              pyCode: `# 1. 普通函数定义与调用
def add(a, b):
    return a + b

res = add(3, 5)             # 调用函数 -> 8

# 2. 力扣 Python3 模板拆解（以后每天都会见到！）
class Solution:             # 力扣规定把函数放进 Solution 类里
    # self 固定写在第一个参数（代表类实例本身，不用管它）
    # nums: list[int]  表示“提示你 nums 是整数列表”（不写也能跑）
    # -> int           表示“提示你返回值是整数”
    def maxVal(self, nums: list[int]) -> int:
        mx = nums[0]
        for x in nums:
            if x > mx:
                mx = x
        return mx`
            },
            {
              title: "模块 6：哈希表（Python 的 dict 字典 & set 集合）零基础入门",
              desc: "C 语言里没有内置哈希表，遇到“查一个数出现过没有 / 统计每个数出现了几次”往往束手无策；而 Python **原生自带两种哈希表**，增删查平均都是 **O(1)**，是刷力扣 Hot 100 最强神器！① **`dict`（字典）**：存 `键 -> 值` 映射（花括号 `{}`），像“可以用任意整数、负数、字符串当下标的超级数组”；② **`set`（集合）**：只存不重复的键，用来 O(1) 判重或查找。",
              cCode: `// C 语言无内置哈希表：
// 只能用普通数组做小范围非负整数计数（遇到负数或 10^9 就爆了）
int cnt[1005] = {0};
cnt[7]++;
if (cnt[7] > 0) {
    printf("7 出现了 %d 次\\n", cnt[7]);
}
// 想在无序数组里查某个数是否存在，只能写 O(n) 循环遍历`,
              pyCode: `# 1. 哈希映射 dict（键值对）：花括号 {}
cnt = {}                    # 创建空字典（哈希表）
cnt[7] = 1                  # 存：键 7 -> 值 1
cnt[-999999] = 2            # 负数、超大数、字符串都能当键！
cnt["cat"] = 5

# 查：用 in 判断键存不存在（O(1)）；用 get(键, 默认值) 安全取值不报错
if 7 in cnt:
    print("7 出现次数:", cnt[7])
n = cnt.get("dog", 0)       # "dog" 不存在，返回 0 而不报错

# 统计数组每个数出现次数（刷题最常用 2 行！）
freq = {}
for x in [3, 2, 3]:
    freq[x] = freq.get(x, 0) + 1   # -> {3: 2, 2: 1}

# 2. 哈希集合 set（只存键、自动去重）
seen = set()                # 注意：空集合写 set()，不能写 {}！
seen.add(10)                # 插入 O(1)
if 10 in seen:              # 查找 O(1)（比 list 的 O(n) 快得多！）
    print("10 在集合里")`
            }
          ],
          watchout: "刚从 C 转过来只需先盯住 5 条铁律：① 靠 4 空格缩进分代码块，别敲 `{}` 和 `;`；② 没有 `i++`，一律 `i += 1`；③ `range(n)` 是 `0` 到 `n-1`；④ 整除用 `//` 而不是 `/`；⑤ 建空字典用 `{}`，建空集合必须用 `set()`！"
        },
        {
          day: "Day 1",
          short: "运算符",
          topic: "运算符细节、真假值判空与双指针入门",
          points: ["// 向下取整 vs int(a/b) 向零取整", "if not nums 判空", "元组交换 a, b = b, a", "把 C 双指针翻译成 Python"],
          diffs: [
            "有了 Day 0 的变量、循环、数组和函数基础，Day 1 重点攻克刷题第一批高频细节：整除差异、判空习惯与无临时变量交换。",
            "整除大差异：C 中 `-3 / 2 == -1`（向零取整），Python 中 `-3 // 2 == -2`（向下取整）；需要向零取整写 `int(a / b)`。",
            "空值判假：Python 中 `[]`（空列表）、`\"\"`（空串）、`0`、`None` 在 `if` 里都自动当作 `False`，所以判空直接写 `if not nums:`。",
            "同时交换两个变量：写 `a, b = b, a`，底层会先把右边打包成元组再解包赋值，完全不需要 `int tmp`。"
          ],
          cCode: `int left = 0;
if (numsSize == 0) return 0;

for (int right = 0; right < numsSize; right++) {
    if (nums[right] != 0 && right >= 0) {
        int tmp = nums[left];
        nums[left] = nums[right];
        nums[right] = tmp;
        left++;
    }
}
// 倒序遍历
for (int i = n - 1; i >= 0; i--) { ... }`,
          pyCode: `left = 0
if not nums: return 0  # 空列表即为 False

for right in range(len(nums)):  # 0 到 len-1
    if nums[right] != 0 and right >= 0:
        # 元组解包直接交换，无需 tmp！
        nums[left], nums[right] = nums[right], nums[left]
        left += 1               # 没有 left++

# 倒序遍历：range 右边界不包含，所以终点是 -1
for i in range(n - 1, -1, -1):
    ...`,
          watchout: "C 转 Python 第一天最容易手滑敲出 `left++`、`&&` 和漏掉行尾冒号 `:`；另外牢记 `-3 // 2 == -2` 而不是 `-1`！"
        },
        {
          day: "Day 2",
          short: "列表",
          topic: "列表 list 进阶：切片、推导式与二维数组",
          points: ["切片 nums[l:r] / nums[::-1]", "原地修改 nums[:] = ...", "列表推导式从 for 循环演变而来", "二维数组 [[0]*n for _ in range(m)]"],
          diffs: [
            "切片 `nums[l:r]` 表示截取下标 `l` 到 `r-1` 的子数组（左闭右开）；省略起点 `nums[:k]` 从头开始，省略终点 `nums[k:]` 到末尾，`nums[::-1]` 返回反转后的新列表。",
            "列表推导式只是把 `for` 循环压成一行，例如 `[x * 2 for x in nums]` 完全等价于先建空列表再循环 `append(x * 2)`。",
            "原地修改函数传入的数组时，直接写 `nums = ...` 只改了局部引用，必须写切片赋值 `nums[:] = ...`。",
            "二维数组绝不能用 `[[0] * n] * m`（所有行指向同一内存），必须用列表推导式逐行创建。"
          ],
          sections: [
            {
              title: "基础铺垫：切片 & 列表推导式怎么看懂？",
              desc: "列表推导式一开始看着陌生，把它拆回你熟悉的 `for` 循环就秒懂了！格式永远是：`[要放进新列表的值 for 变量 in 原列表]`。",
              cCode: `// C：把数组每个数乘 2 存到新数组
int res[5];
for (int i = 0; i < 5; i++) {
    res[i] = nums[i] * 2;
}
// 截取下标 1~3 的子数组也要手写循环拷贝`,
              pyCode: `# 切片：nums[起点:终点]（左闭右开，不改原列表）
nums = [10, 20, 30, 40, 50]
sub  = nums[1:4]            # [20, 30, 40]
head = nums[:2]             # [10, 20]（从头到下标 1）
tail = nums[2:]             # [30, 40, 50]（从下标 2 到末尾）
rev  = nums[::-1]           # [50, 40, 30, 20, 10]

# 普通 for 循环写法：
res = []
for x in nums:
    res.append(x * 2)

# 等价的列表推导式（更简洁，刷题超高频）：
res = [x * 2 for x in nums]`
            },
            {
              title: "刷题实战：二维数组创建与原地修改实参",
              desc: "力扣很多题（如杨辉三角 LC 118、DP 表）要建 `m × n` 二维数组，以及原地轮转数组（LC 189）。",
              cCode: `// C 开动态 m x n 二维数组并初始化为 0
int** dp = malloc(m * sizeof(int*));
for (int i = 0; i < m; i++) {
    dp[i] = calloc(n, sizeof(int));
}`,
              pyCode: `# 正确：逐行新建独立的 [0] * n，互不干扰
dp = [[0] * n for _ in range(m)]
dp[0][1] = 5  # 只改第 0 行第 1 列

# 原地轮转数组（LC 189）：注意左边必须带 [:] 才是原地覆盖！
k %= len(nums)
nums[:] = nums[-k:] + nums[:-k]`
            }
          ],
          watchout: "牢记两大列表坑：① 二维数组禁用 `[[0]*n]*m`；② 原地修改实参必须用 `nums[:] = ...` 而不是 `nums = ...`。"
        },
        {
          day: "Day 3",
          short: "字符串/栈",
          topic: "字符串 str、元组 tuple 与栈入门",
          points: ["字符串定义、下标读取与不可变性", "ord()/chr() 与 ASCII 转换", "拼接用 ''.join(list)", "用 list 当栈（append/pop）"],
          diffs: [
            "C 的字符串是可修改的 `char[]`（以 `'\\0'` 结尾）；Python 的 `str` **不可变**，可以读 `s[0]`、求长度 `len(s)`、切片 `s[1:4]`，但**不能写 `s[0] = 'a'`**！要改字符需先转成列表 `arr = list(s)`。",
            "字符转 ASCII 偏移：C 直接 `c - 'a'`，Python 字符也是长度为 1 的字符串，必须写 `ord(c) - ord('a')`。",
            "循环拼接字符串别写 `s += c`（每次复制整串会退化 O(n²)），先 `parts.append(c)` 最后 `''.join(parts)`。",
            "手写栈无需 C 的 `stk[MAXN]` + `top` 下标，直接用 `list`：`append` 入栈、`pop` 出栈、`stack[-1]` 看栈顶；`tuple` `(a, b)` 像不可修改的列表，可做字典键。"
          ],
          sections: [
            {
              title: "基础铺垫：字符串与元组怎么创建、读取、遍历？",
              desc: "记住：**字符串在操作上很像“只读的字符列表”**，支持 `len(s)`、`s[i]`、`s[-1]`、`s[::-1]`、`for c in s:`，唯独不能原地改某个字符。",
              cCode: `char s[] = "hello";
int n = strlen(s);
char first = s[0];
int offset = s[0] - 'a';    // 7
s[0] = 'H';                 // C 允许直接改字符`,
              pyCode: `s = "hello"
n = len(s)                  # 5
first = s[0]                # 'h'
offset = ord(s[0]) - ord('a')  # 7（必须用 ord()！）
# s[0] = 'H'                # 报错！字符串不可变

# 想修改字符：先转 list -> 改 -> 再 ''.join() 拼回字符串
chars = list(s)             # ['h', 'e', 'l', 'l', 'o']
chars[0] = 'H'
s2 = ''.join(chars)         # "Hello"

# 元组 tuple：用小括号 ()，创建后不能增删改，可以当 dict 的 key
point = (3, 4)              # 类似轻量结构体`
            },
            {
              title: "刷题实战：用 list 一行模拟栈（LC 20 有效括号）",
              desc: "在 Python 里不需要单独找 Stack 类，直接用普通 `list` 的尾部操作就是 O(1) 的栈。",
              cCode: `char stk[10005];
int top = 0;
stk[top++] = '(';           // 入栈
char peek = stk[top - 1];   // 看栈顶
top--;                      // 出栈
int isEmpty = (top == 0);`,
              pyCode: `stk = []
stk.append('(')             # 入栈 O(1)
peek = stk[-1]              # 看栈顶（注意先确保 stk 不为空）
top_val = stk.pop()         # 弹出 O(1)
is_empty = (not stk)        # 空列表即为 True`
            }
          ],
          watchout: "千万别对 `str` 做 `s[i] = 'x'`（会报 TypeError），也别在循环里反复 `s += c` 拼大字符串！"
        },
        {
          day: "Day 4",
          short: "哈希表",
          topic: "哈希表完全指南：dict（字典）与 set（集合）",
          points: [
            "哈希表原理与 dict/set 增删查改全操作",
            "哪些类型能当 Key（tuple 行、list 不行）",
            "Hot 100 三大哈希套路：配对查找 / 分组计数 / 集合判重"
          ],
          diffs: [
            "C 标准库没有哈希表（刷题常要手写开放寻址或引入 uthash）；Python 原生内置 **`dict`（哈希映射）** 和 **`set`（哈希集合）**，底层是开放寻址法哈希表，增删查均为平均 **O(1)**。",
            "直接读不存在的键 `d[k]` 会抛 `KeyError`；安全取值一律用 `d.get(k, 0)`，判断存在用 `if k in d:`，安全删除用 `d.pop(k, None)` 或 `s.discard(x)`。",
            "能放进 `dict` 的键或 `set` 的元素必须是**不可变（可哈希）**类型：`int`、`str`、`tuple` ✅；可变类型 `list`、`dict`、`set` ❌（需先转 `tuple(arr)`）。",
            "`enumerate(nums)` 可以一次同时拿到下标和元素，搭配哈希表写力扣题极其丝滑。"
          ],
          sections: [
            {
              title: "模块 1：哈希表（dict & set）常用操作与复杂度速查",
              desc: "记住一个核心原则：**只要题目反复在问“某元素出现过没 / 对应下标或次数是多少”，第一时间把 `O(n)` 查找换成 `dict` 或 `set` 的 `O(1)` 哈希表！**",
              tableHeaders: ["操作需求", "Python 哈希表写法", "时间复杂度"],
              table: [
                { expr: "新建空字典 / 空集合", result: "d = {}  /  s = set()", cEquiv: "O(1)" },
                { expr: "插入 / 更新键值", result: "d[k] = v  /  s.add(x)", cEquiv: "平均 O(1)" },
                { expr: "判断是否存在", result: "k in d  /  x in s", cEquiv: "平均 O(1)（list 为 O(n)）" },
                { expr: "安全取值 / 计数 +1", result: "d.get(k, 0)  /  d[k] = d.get(k, 0) + 1", cEquiv: "平均 O(1)" },
                { expr: "安全删除", result: "d.pop(k, None)  /  s.discard(x)", cEquiv: "平均 O(1)" },
                { expr: "遍历字典键值对", result: "for k, v in d.items():", cEquiv: "O(n)" }
              ],
              cCode: `// C 里只能用普通数组做有限范围映射（如 0~1000）
int cnt[1005] = {0};
cnt[42]++;
if (cnt[42] > 0) { ... }
// 遇到负数、10^9 大数或字符串当键，数组就彻底开不了了！`,
              pyCode: `# --- 1. dict 字典（任意不可变对象都能当 key！）---
d = {}                      # 新建空字典
d["apple"] = 3              # 存入键值对
d[10**9] = 1                # 超大数、负数都能直接存！
val = d.get("banana", 0)    # 安全读取：不存在就返回 0
if "apple" in d:            # O(1) 判存在
    d["apple"] += 1
d.pop("apple", None)        # 安全删除（键不存在也不报错）

for k in d: ...             # 遍历所有 key
for v in d.values(): ...    # 遍历所有 value
for k, v in d.items(): ...  # 同时遍历 key 和 value

# --- 2. set 集合（自动去重 + 集合运算）---
s = set()                   # 空集合必须写 set()！
s.add(10)
s.discard(10)               # 安全删除
a, b = {1, 2, 3}, {2, 3, 4}
inter = a & b               # 交集 {2, 3}
union = a | b               # 并集 {1, 2, 3, 4}
diff  = a - b               # 差集 {1}`
            },
            {
              title: "模块 2：什么能当哈希表的 Key？（刷题高频报错点）",
              desc: "因为哈希表要根据 Key 计算哈希值定位槽位，**Key 在存入后不能被修改**。所以 `int / str / tuple` 可以当 Key，`list` 不行（如 LC 49 字母异位词分组，要把 26 位计数列表转成 `tuple` 再当 Key）。",
              cCode: `// C 若手写字符串/结构体哈希，要自己写 hash 函数和判等函数
// 还要处理哈希冲突（拉链法或开放寻址）`,
              pyCode: `# ✅ 合法 Key（不可变）：int, str, tuple
mp = {}
mp[42] = "ok"
mp["eat"] = "ok"
mp[(1, 0, 2)] = "ok"        # 元组可以当 Key！

# ❌ 非法 Key（可变）：list 会报 TypeError: unhashable type: 'list'
# mp[[1, 0, 2]] = "err"     # 报错！
counts = [1, 0, 2]
mp[tuple(counts)] = "ok"    # 转成 tuple 就完美解决！`
            },
            {
              title: "模块 3：Hot 100 哈希表三大核心模板（LC 1 / 49 / 128）",
              desc: "吃透下面这 3 段代码，力扣 80% 的哈希表题你都能直接套出 O(n) 最优解！",
              cCode: `// C 两数之和（无哈希表时只能 O(n^2) 双重循环）
for (int i = 0; i < numsSize; i++) {
    for (int j = i + 1; j < numsSize; j++) {
        if (nums[i] + nums[j] == target) {
            ans[0] = i; ans[1] = j;
            return ans;
        }
    }
}`,
              pyCode: `# 套路 1：查表配对（LC 1 两数之和，O(n)）
seen = {}  # {数值: 下标}
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i

# 套路 2：按特征分组（LC 49 字母异位词分组）
groups = {}
for s in strs:
    key = ''.join(sorted(s))  # "eat"/"tea" -> 统一键 "aet"
    groups.setdefault(key, []).append(s)

# 套路 3：set 判起点（LC 128 最长连续序列，O(n)）
num_set = set(nums)
for x in num_set:
    if x - 1 not in num_set:  # 只从连续段起点往后数！
        cur = x
        while cur + 1 in num_set:
            cur += 1`
            }
          ],
          watchout: "三个高频坑：① 建空集合必须写 `set()`，写 `{}` 是空字典；② `x in list` 是 O(n)，`x in set/dict` 才是 O(1)；③ `list` 不能当字典的 key，必须先转 `tuple(lst)`！"
        },
        {
          day: "Day 5",
          short: "函数/排序",
          topic: "函数进阶、lambda 匿名函数与排序",
          points: ["看懂 lambda 是如何从 def 简写来的", "sort(key=lambda x: x[0]) 排序", "多返回值与嵌套函数 nonlocal"],
          diffs: [
            "C 排序用 `qsort` 要写 `const void*` 指针强转比较器；Python 直接 `arr.sort()`（原地排）或 `sorted(arr)`（返回新列表），配合 `key=lambda` 一行搞定自定义规则。",
            "`lambda` 并不是神秘语法，它就是“只有一行 `return` 的临时小函数”：`lambda x: x[0]` 完全等价于 `def f(x): return x[0]`。",
            "Python 允许函数内嵌套 `def dfs():`，修改外层整数等不可变变量加 `nonlocal ans`，彻底告别 C 到处传 `int* ans` 指针！"
          ],
          sections: [
            {
              title: "基础铺垫：看懂 lambda 与 sort() 排序",
              desc: "记住 `sort()` 的 `key=` 参数意思很简单：“排序之前，先用这个函数从每个元素身上提取一个‘比较依据’”。",
              cCode: `// C qsort 排二维区间，要写一堆指针强转
int cmp(const void* a, const void* b) {
    int* p1 = *(int**)a;
    int* p2 = *(int**)b;
    return p1[0] - p2[0];
}
qsort(intervals, n, sizeof(int*), cmp);`,
              pyCode: `# 写法 1：先用普通 def 理解 key= 是怎么工作的
def get_start(interval):
    return interval[0]

intervals.sort(key=get_start)

# 写法 2：把上面两行 def 简写成一行 lambda（完全等价！）
intervals.sort(key=lambda x: x[0])

# 进阶：按第 0 项升序，若相同再按第 1 项降序（加负号！）
intervals.sort(key=lambda x: (x[0], -x[1]))
nums.sort(reverse=True)     # 普通数组从大到小排`
            },
            {
              title: "进阶技巧：函数嵌套与 nonlocal（替代 C 传指针）",
              desc: "写二叉树/图 DFS 时，把 `dfs` 写在主函数里面，就能直接读取外层的 `nums`、`grid`，不用每次传 5 个参数！",
              cCode: `void dfs(int u, int* ans) {
    if (u > *ans) *ans = u;
}
int solve() {
    int ans = 0;
    dfs(10, &ans);
    return ans;
}`,
              pyCode: `def solve():
    ans = 0
    def dfs(u):
        nonlocal ans        # 声明我要修改外层的 ans
        ans = max(ans, u)
    dfs(10)
    return ans`
            }
          ],
          watchout: "永远不要写可变默认参数 `def f(path=[]):`（多次调用会共享同一个列表）；另外注意 `nums.sort()` 返回 `None`，不要写 `a = nums.sort()`！"
        },
        {
          day: "Day 6",
          short: "类/链表",
          topic: "轻量面向对象（对照 C struct）与链表",
          points: ["对照 C struct 理解 class / __init__ / self", "创建对象与点号访问 cur.next", "None 替代 NULL，虚拟头节点 dummy"],
          diffs: [
            "完全不懂面向对象没关系！刷题时你只需把 Python 的 `class` 当成 **“自带配套函数的 C `struct`”** 就够了。",
            "`__init__(self, ...)` 就是初始化结构体的构造函数；`self` 代表当前这个结构体变量自己（类似 C 每次把 `struct Node* self` 作为第一个参数传进去）。",
            "Python 没有 `->` 和 `malloc`/`free`，统一用点号 `.` 访问属性（`cur.val`、`cur.next`），空指针 `NULL` 叫 `None`，垃圾回收自动释放内存。"
          ],
          sections: [
            {
              title: "基础铺垫：从 C 的 struct 一步看懂 Python class",
              desc: "仔细看左右两栏的逐行对应关系，你会发现 `class` 其实非常直观！",
              cCode: `// C：定义结构体 + 手动写初始化函数 + 操作函数
struct MinStack {
    int data[1000];
    int top;
};
void init(struct MinStack* self) {
    self->top = 0;
}
void push(struct MinStack* self, int x) {
    self->data[self->top++] = x;
}
// 使用：struct MinStack s; init(&s); push(&s, 5);`,
              pyCode: `# Python：把结构体数据和函数包在同一个 class 里
class MinStack:
    def __init__(self):        # 创建对象时自动调用（相当于 init）
        self.data = []         # 属性统一挂在 self. 下面

    def push(self, x: int):    # self 由 Python 自动传入！
        self.data.append(x)

# 使用：类名() 创建对象，调用方法时不用手动传 self
s = MinStack()
s.push(5)`
            },
            {
              title: "刷题实战：链表反转与虚拟头节点（LC 206 / 21）",
              desc: "力扣已帮你定义好 `ListNode(val=0, next=None)`，直接用点号 `.next` 移动指针即可。",
              cCode: `struct ListNode* prev = NULL;
struct ListNode* cur = head;
while (cur != NULL) {
    struct ListNode* nxt = cur->next;
    cur->next = prev;
    prev = cur;
    cur = nxt;
}
return prev;`,
              pyCode: `prev, cur = None, head
while cur:                     # 等价于 while cur is not None:
    nxt = cur.next
    cur.next = prev
    prev, cur = cur, nxt
return prev

# 合并/删节点防头指针特判：一行建虚拟头节点
dummy = ListNode(0, head)`
            }
          ],
          watchout: "在类方法内部访问成员变量或调用同类的其他方法时，**必须加 `self.`**（如 `self.data`、`self.helper()`），漏写会报 NameError！"
        },
        {
          day: "Day 7",
          short: "复盘",
          topic: "Week 1 复习日（去“C 味”自检）",
          points: ["脱离题解盲写本周卡壳的 5 道题", "对照自检表，把 C 风格代码重构成地道 Python"],
          diffs: [
            "不需要下标时，把 `for i in range(len(nums)): x = nums[i]` 改成 `for x in nums:`；同时要下标和值用 `enumerate(nums)`。",
            "把 `if len(arr) == 0:` 改成 `if not arr:`；把 `if a <= x and x < b:` 改成链式比较 `if a <= x < b:`。",
            "把三行 `tmp` 交换改成 `a, b = b, a`；把 `if cond: x = a else: x = b` 精简为 `x = a if cond else b`。"
          ],
          cCode: `// 还在写“C 味 Python”的常见样子：
for i in range(len(nums)):
    if nums[i] >= 0 and nums[i] < 10:
        if len(res) != 0:
            tmp = a; a = b; b = tmp`,
          pyCode: `# 地道 Pythonic 写法（面试官看着极舒服）：
for x in nums:
    if 0 <= x < 10 and res:
        a, b = b, a`,
          watchout: "本周不学新语法！重点是把 Day 0~6 的基础语法和题目脱离参考重新敲顺手，把语法内化成条件反射。"
        }
      ]
    },
    {
      week: 2,
      stage: "阶段一 · 标准库与 ACM",
      title: "刷题标准库神器 + ACM 模式",
      summary: "掌握 collections、bisect、heapq、@functools.cache 与国内大厂笔试 ACM 输入输出。",
      days: [
        {
          day: "Day 8",
          short: "collections",
          topic: "collections 三剑客：deque / Counter / defaultdict",
          points: ["deque.popleft() O(1) 替代 list.pop(0)", "Counter 词频统计与比较", "defaultdict(list/int) 建图分组免判空"],
          diffs: [
            "队列：C 写 BFS 需手写循环数组队列（维护 `front`/`rear`）；Python 直接 `from collections import deque`，`append` 入队、`popleft()` 出队均 O(1)。",
            "词频统计：C 开 `int cnt[26] = {0}` 再循环比较；Python 一行 `Counter(s)` 自动计数，且支持直接 `Counter(a) == Counter(b)`。",
            "建邻接表/分组：C 要手写链表或链式前向星；Python 用 `defaultdict(list)` 直接 `g[u].append(v)`，免去 `if u not in g` 判断。"
          ],
          cCode: `// C 写 BFS 队列与词频数组
Node* q[10005];
int head = 0, tail = 0;
q[tail++] = root;
while (head < tail) {
    Node* cur = q[head++];
    ...
}
int cnt[26] = {0};
for (int i = 0; s[i]; i++) cnt[s[i] - 'a']++;`,
          pyCode: `from collections import deque, Counter, defaultdict

# 1. BFS 队列：O(1) 队头弹出
q = deque([root])
while q:
    cur = q.popleft()  # 严禁用 list.pop(0)！

# 2. 一行词频统计
cnt = Counter(s)

# 3. 建邻接表免判空
graph = defaultdict(list)
graph[u].append(v)`,
          watchout: "写 BFS 千万别图省事用普通列表 `q.pop(0)`，那是 O(n) 的，大数据量必超时！一律用 `deque.popleft()`。"
        },
        {
          day: "Day 9",
          short: "二分",
          topic: "排序进阶与 bisect 二分模块",
          points: ["统一闭区间二分模板", "bisect_left / bisect_right 对照验证"],
          diffs: [
            "C 写二分必须防整数溢出 `mid = l + (r - l) / 2`；Python 整数无限精度永不溢出，直接 `(left + right) // 2`。",
            "C 的 `bsearch` 只能判存在；Python `bisect_left(a, x)` 找首个 `>= x` 的下标，`bisect_right(a, x)` 找首个 `> x` 的下标（等同 C++ `lower_bound`/`upper_bound`）。",
            "遇到必须两两比较的排序（如 LC 179 最大数），用 `functools.cmp_to_key(cmp)`，规则和 C 的 `qsort` 回调完全一致。"
          ],
          cCode: `// C 手写二分需防 (l + r) 溢出
int l = 0, r = n - 1;
while (l <= r) {
    int mid = l + (r - l) / 2;
    if (nums[mid] < target) l = mid + 1;
    else r = mid - 1;
}
return l;`,
          pyCode: `from bisect import bisect_left, bisect_right
from functools import cmp_to_key

# 库函数一行定位边界（面试仍建议会手写闭区间模板）
first = bisect_left(nums, target)       # 首个 >= target
last  = bisect_right(nums, target) - 1  # 末尾 <= target

# 类似 C qsort 的两两自定义比较器（LC 179）
def cmp(a, b):
    return -1 if a + b > b + a else 1
strs.sort(key=cmp_to_key(cmp))`,
          watchout: "笔试提速可以用 `bisect_left`，但面试手撕二分（如 LC 33 旋转数组）必须掌握手写统一闭区间模板。"
        },
        {
          day: "Day 10",
          short: "堆",
          topic: "堆与优先级队列 heapq",
          points: ["默认小顶堆，大顶堆存 -x", "堆中放对象需加序号 (val, idx, node) 防报错"],
          diffs: [
            "C 没有标准库堆，手写上浮/下沉动辄 40 行极易写错下标；Python `heapq` 原地把 `list` 当二叉堆操作，3 个函数搞定一切。",
            "与 C++ `priority_queue` 默认大顶堆不同，Python `heapq` **默认是小顶堆**；实现大顶堆只需入堆存 `-x`，弹出再取 `-heappop(h)`。",
            "往堆里塞元组 `(val, node)` 时，若两个节点 `val` 相等，Python 会尝试比较 `node` 导致 `TypeError`，加一个递增序号 `(val, idx, node)` 即可化解。"
          ],
          cCode: `// C 无内置堆：要么手写 heapPush / heapPop (40+ 行)，
// 要么退而求其次用 qsort 全排序 O(n log n)
void push(int* h, int* sz, int x) {
    int i = (*sz)++;
    h[i] = x;
    while (i > 0 && h[(i - 1) / 2] > h[i]) { ... }
}`,
          pyCode: `import heapq

# 1. 小顶堆：O(n) 原地建堆
h = [5, 1, 8, 3]
heapq.heapify(h)          # O(n)
heapq.heappush(h, 2)      # O(log n)
smallest = heapq.heappop(h)

# 2. 大顶堆技巧：存负数
max_h = []
heapq.heappush(max_h, -val)
largest = -heapq.heappop(max_h)

# 3. 合并 K 个链表（LC 23）防 ListNode 不可比较
heapq.heappush(h, (node.val, idx, node))`,
          watchout: "永远记住两句话：① `heapq` 是小顶堆（大顶堆取负）；② 堆里放自定义对象一定加唯一序号 `idx` 垫在中间！"
        },
        {
          day: "Day 11",
          short: "递归/@cache",
          topic: "递归、@functools.cache 与二叉树入门",
          points: ["@cache 记忆化搜索神器", "sys.setrecursionlimit(10**6)", "二叉树递归思维起步"],
          diffs: [
            "C 写记忆化递归要手动开全局 `memo[]` 数组 + `memset(memo, -1, ...)` + 每次查表/存表；Python 在函数头上加一行 `@cache`，自动缓存所有参数返回值！",
            "这是 Python 刷 DP 最大的降维打击：先写清晰直白的「递归 + `@cache`」，跑通后再转递推数组，学习门槛比 C/C++ 低十倍。",
            "C 递归深度受系统栈大小限制；Python 默认限制仅 1000 层，写深树/深图 DFS 前加 `sys.setrecursionlimit(10**6)`。"
          ],
          cCode: `// C 手动记忆化递归（爬楼梯）
int memo[50];
int dfs(int n) {
    if (n <= 1) return 1;
    if (memo[n] != -1) return memo[n];
    return memo[n] = dfs(n - 1) + dfs(n - 2);
}
// 主函数还要先 memset(memo, -1, sizeof(memo));`,
          pyCode: `from functools import cache
import sys

sys.setrecursionlimit(10**6)  # 防止深递归爆栈

@cache                        # 一行开启自动记忆化！
def dfs(n: int) -> int:
    if n <= 1:
        return 1
    return dfs(n - 1) + dfs(n - 2)`,
          watchout: "带 `@cache` 的函数参数必须是**可哈希（不可变）**的类型（如 `int`、`str`、`tuple`），不能直接传 `list`。"
        },
        {
          day: "Day 12",
          short: "ACM I/O",
          topic: "国内大厂笔试 ACM 模式 I/O",
          points: ["sys.stdin.read().split() 极速读入", "sys.stdin.readline() 逐行读入", "牛客 ACM 输入输出练习场通关"],
          diffs: [
            "力扣是“核心代码模式”（只填函数），但国内校招/社招笔试（华为/美团/字节/携程等）大量采用 **ACM 模式**，必须自己读标准输入并打印输出。",
            "C 用 `scanf(\"%d\", &x)` 很快；Python 默认 `input()` 较慢，10⁵ 以上数据推荐 `sys.stdin.read().split()` 一次性全读进来，再用 `iter` 像 `scanf` 一样按需取数！",
            "大量多行输出别在循环里反复 `print()`，先放进 `out` 列表，最后一次性 `print('\\n'.join(out))`。"
          ],
          cCode: `// C ACM 模式标准读入
int n;
while (scanf("%d", &n) != EOF) {
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        int x; scanf("%d", &x);
        sum += x;
    }
    printf("%lld\\n", sum);
}`,
          pyCode: `import sys

# 方式 1：一次性全读 + 迭代器（最像 scanf，速度最快）
data = sys.stdin.read().split()
it = iter(data)
n = int(next(it))
nums = [int(next(it)) for _ in range(n)]
print(sum(nums))

# 方式 2：逐行读入（适合不定组输入）
for line in sys.stdin:
    a, b = map(int, line.split())
    print(a + b)`,
          watchout: "笔试遇到 Python 莫名 TLE，第一反应检查是否用了大量 `input()` 和循环 `print()`，换成 `sys.stdin.read().split()` 立马快一个数量级。"
        },
        {
          day: "Day 13-14",
          short: "性能验收",
          topic: "阶段一验收与 Python 性能意识",
          points: ["抽 8 道 Week 1~2 题目限时盲写", "掌握 Python 常数优化原则，正式进入专题攻坚"],
          diffs: [
            "C 1 秒大约能跑 10⁸ 次简单循环，Python 解释器约 10⁶~10⁷ 次/秒（同复杂度常数慢 5~10 倍），因此刷题要善用 Python 的 C 层内置加速。",
            "优先用内置函数（`sum`、`max`、`min`、切片、`Counter`、`''.join`），它们底层全部是 C 实现，速度远超手写 Python `for` 循环。",
            "到此阶段一结束：你已经把力扣 95% 会用到的 Python 语法全部覆盖，接下来 8 周全力攻坚算法思维！"
          ],
          cCode: `// C 手写循环求和非常快
long long total = 0;
int mx = INT_MIN;
for (int i = 0; i < n; i++) {
    total += nums[i];
    if (nums[i] > mx) mx = nums[i];
}`,
          pyCode: `# Python 尽量把循环交给 C 层内置函数执行！
total = sum(nums)            # C 层执行，极快
mx = max(nums)               # C 层执行，极快
squares = [x * x for x in nums]  # 列表推导比 append 循环快`,
          watchout: "检验通关标准：看到一道 Easy 题，能在脑中直接浮现 Python 代码，不再先想 C 再逐句翻译！"
        }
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
