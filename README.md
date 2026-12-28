# Python & LeetCode Hot 100 个人刷题学习站

> 面向 **C/C++ 转 Python · 开发岗求职** 的 12 周刷题与成长仓库（每天 3 小时，完整覆盖 LeetCode Hot 100 全 100 题 + 15 道开发岗高频补充题）。

🌐 **在线学习网站（GitHub Pages）**：[https://oyama-mahiro-f.github.io/python-leetcode-hub/](https://oyama-mahiro-f.github.io/python-leetcode-hub/)

## 网站核心功能

- **总览仪表盘**：Hot 100 / 开发补充完成度环形统计、30 天打卡热力图、连续打卡天数、12 周进度总览与「下一步推荐题目」。
- **12 周课表与交互题库**：支持按周次、专题、难度、Hot 100 / 补充、完成/待二刷状态筛选与搜索；每题支持本地打卡、标记错题二刷、写个人复盘笔记（`localStorage` 持久化 + JSON 一键导出/导入跨设备备份）。
- **C/C++ → Python 速查 & 模板库**：语法对照表、Day 1 实战代码对比、8 大必避踩坑对比卡片、开发岗面试官必问 Python 底层复杂度、以及 11 套可一键复制的高频算法与 ACM I/O 模板。
- **每日 3 小时三段式专注计时器**：内置 `30 min 复盘` / `110 min 攻坚（含 20 分钟单题限时提醒）` / `40 min 总结改写` 计时器，完成自动计入学习时长与热力图。

## 仓库目录结构

```text
.
├── docs/                           # GitHub Pages 静态学习网站（纯 HTML/CSS/JS，零构建依赖）
│   ├── index.html
│   ├── styles.css
│   ├── data.js                     # Hot 100 全题库、12 周课表、速查表与算法模板数据
│   └── app.js                      # 交互逻辑、本地持久化、计时器与热力图
├── python_leetcode/                # Python 刷题笔记、进度表与练习代码
│   ├── STUDY_PLAN.md               # 12 周 Markdown 进度表
│   ├── PYTHON_CHEATSHEET.md        # Python 刷题速查表与算法模板
│   └── week01_syntax/              # Week 1 语法速通对照与练习
└── 26_*/ 27_*/ 55_*/ 80_*/ 88_*/ 189_*/   # 早期 C/C++ 刷题存档
```

## 本地预览网站

```powershell
python -m http.server 8000 --directory docs
# 打开浏览器访问 http://localhost:8000
```
