// ============================================================================
// PyLC 100 - Interactive App Logic (LocalStorage + Timer + Heatmap + Notes)
// ============================================================================

(function () {
  "use strict";

  const STORAGE_KEY = "pylc100_state_v1";
  const THEME_KEY = "pylc100_indigo_theme";
  const DATA = window.HUB_DATA;

  const VIEW_BANNERS = {
    dashboard: {
      title: "义务教育漏网之鱼 · 求职刷题站",
      sub: "Python 零基础 → LeetCode Hot 100 · 每天 3 小时开发岗 12 周闭环"
    },
    plan: {
      title: "12 周刷题课表 & Hot 100 题库",
      sub: "完整覆盖 LeetCode Hot 100 全 100 题 + 15 道开发岗高频补充题，支持打卡与笔记"
    },
    cheatsheet: {
      title: "Python 零基础精讲与算法模板",
      sub: "对照 C 语言手把手入门（Day 0 ~ Day 14）+ 8 大避坑 + 12 套高频算法模板"
    },
    timer: {
      title: "每日 3 小时三段式专注计时",
      sub: "30 min 热身复盘 · 110 min 核心攻坚（单题 20 分钟提醒）· 40 min 提炼改写"
    }
  };

  // ---------------- State ----------------
  function defaultState() {
    return {
      done: {},        // { [problemId]: "YYYY-MM-DD" }
      review: {},      // { [problemId]: true }
      notes: {},       // { [problemId]: string }
      dayChecks: {},   // { "W1-Day 1": true }
      dailyLogs: {},   // { "YYYY-MM-DD": { solved: number, minutes: number, sessions: [{label, minutes, time}] } }
      phase3Checks: {} // { key: true }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ---------------- Helpers ----------------
  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function dateOffsetStr(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function ensureDayLog(dateKey) {
    if (!state.dailyLogs[dateKey]) {
      state.dailyLogs[dateKey] = { solved: 0, minutes: 0, sessions: [] };
    }
    return state.dailyLogs[dateKey];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightPython(code) {
    const tokenRe = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[^\n]*)|(@[a-zA-Z_]\w*)|\b(def|class|return|if|elif|else|for|while|in|not|and|or|break|continue|pass|import|from|as|nonlocal|None|True|False|lambda|int|list|dict|set|tuple|str|bool|float|len|range|enumerate|max|min|sum|sorted|iter|next|print|del)\b|\b(\d+)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += escapeHtml(code.slice(last, m.index));
      const full = escapeHtml(m[0]);
      if (m[1]) out += `<span class="tok-str">${full}</span>`;
      else if (m[2]) out += `<span class="tok-com">${full}</span>`;
      else if (m[3]) out += `<span class="tok-dec">${full}</span>`;
      else if (m[4]) out += `<span class="tok-kw">${full}</span>`;
      else if (m[5]) out += `<span class="tok-num">${full}</span>`;
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  function highlightC(code) {
    const tokenRe = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\/\/[^\n]*)|\b(int|char|void|long|double|float|bool|true|false|struct|const|return|if|else|for|while|break|continue|sizeof|strlen|NULL|EOF|malloc|calloc|free|qsort|scanf|printf|memset|INT_MIN|INT_MAX)\b|\b(\d+)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += escapeHtml(code.slice(last, m.index));
      const full = escapeHtml(m[0]);
      if (m[1]) out += `<span class="tok-str">${full}</span>`;
      else if (m[2]) out += `<span class="tok-com">${full}</span>`;
      else if (m[3]) out += `<span class="tok-kw">${full}</span>`;
      else if (m[4]) out += `<span class="tok-num">${full}</span>`;
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  function formatInlineCode(str) {
    return escapeHtml(str)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function renderLessonDetailHtml(dayObj, weekNum, showJumpBtn) {
    const dayProblems = DATA.problems.filter((p) => p.week === weekNum && p.day === dayObj.day);
    const jumpBtnHtml =
      showJumpBtn && dayProblems.length > 0
        ? `<button class="btn btn-sm btn-primary" data-jump-day-week="${weekNum}" data-jump-day="${dayObj.day}">去刷 ${escapeHtml(dayObj.day)} 的 ${dayProblems.length} 道 Hot 100 →</button>`
        : "";

    let bodyHtml = "";
    if (dayObj.sections && dayObj.sections.length > 0) {
      bodyHtml = `
        <div class="lesson-sections">
          ${dayObj.sections
            .map(
              (sec) => `
              <div class="lesson-section-card">
                <h5 class="lesson-sec-title">${escapeHtml(sec.title)}</h5>
                <p class="lesson-sec-desc">${formatInlineCode(sec.desc)}</p>
                ${
                  sec.table
                    ? (() => {
                        const headers = sec.tableHeaders || ["Python range 写法", "实际生成的序列", "等价的 C 语言 for 循环"];
                        return `<div class="table-wrap" style="margin-bottom:12px;">
                        <table class="data-table">
                          <thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
                          <tbody>
                            ${sec.table
                              .map(
                                (r) =>
                                  `<tr><td><code>${escapeHtml(r.expr)}</code></td><td><code>${escapeHtml(r.result)}</code></td><td><code>${escapeHtml(r.cEquiv)}</code></td></tr>`
                              )
                              .join("")}
                          </tbody>
                        </table>
                      </div>`;
                      })()
                    : ""
                }
                <div class="compare-grid">
                  <div>
                    <span class="code-lang-pill lang-c">C 语言写法</span>
                    <pre class="code-box">${highlightC(sec.cCode || "")}</pre>
                  </div>
                  <div>
                    <span class="code-lang-pill lang-py">Python 3 写法</span>
                    <pre class="code-box good">${highlightPython(sec.pyCode || "")}</pre>
                  </div>
                </div>
              </div>`
            )
            .join("")}
        </div>`;
    } else {
      bodyHtml = `
        <div class="compare-grid">
          <div>
            <span class="code-lang-pill lang-c">C 语言写法</span>
            <pre class="code-box">${highlightC(dayObj.cCode || "")}</pre>
          </div>
          <div>
            <span class="code-lang-pill lang-py">Python 3 写法</span>
            <pre class="code-box good">${highlightPython(dayObj.pyCode || "")}</pre>
          </div>
        </div>`;
    }

    return `
      <div class="lesson-panel">
        <div class="lesson-head">
          <div>
            <h4>📖 ${escapeHtml(dayObj.day)} 语法精讲 · ${escapeHtml(dayObj.topic)}（C vs Python）</h4>
            <p class="panel-sub">面向零 Python 基础，结合 C 语言直觉手把手入门</p>
          </div>
          ${jumpBtnHtml}
        </div>
        ${
          dayObj.diffs && dayObj.diffs.length > 0
            ? `<ul class="lesson-diffs">${dayObj.diffs.map((line) => `<li>${formatInlineCode(line)}</li>`).join("")}</ul>`
            : ""
        }
        ${bodyHtml}
        ${dayObj.watchout ? `<div class="lesson-watchout">⚠️ <strong>C 程序员注意：</strong>${formatInlineCode(dayObj.watchout)}</div>` : ""}
      </div>`;
  }

  function autoResizeTextarea(ta) {
    if (!ta) return;
    ta.style.height = "auto";
    // +2px accounts for top+bottom border under box-sizing: border-box
    ta.style.height = `${Math.max(76, ta.scrollHeight + 2)}px`;
  }

  function resizeAllVisibleNotes() {
    document.querySelectorAll(".note-drawer:not(.hidden) textarea").forEach(autoResizeTextarea);
  }

  window.addEventListener("resize", () => {
    resizeAllVisibleNotes();
  });

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2200);
  }

  function computeStreak() {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const k = dateOffsetStr(i);
      const log = state.dailyLogs[k];
      const active = log && (log.solved > 0 || log.minutes > 0);
      if (active) {
        streak += 1;
      } else if (i === 0) {
        // Allow today not started yet without breaking yesterday's streak
        continue;
      } else {
        break;
      }
    }
    return streak;
  }

  // ---------------- Theme (Default Light Indigo matching blog) ----------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.getElementById("icon-sun").classList.toggle("hidden", theme === "light");
    document.getElementById("icon-moon").classList.toggle("hidden", theme === "dark");
  }

  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  document.getElementById("btn-theme").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // ---------------- Material Left Drawer & Scroll Effects ----------------
  const menuEl = document.getElementById("menu");
  const mainEl = document.getElementById("main");
  const maskEl = document.getElementById("menu-mask");
  const headerEl = document.getElementById("header");
  const gotopEl = document.getElementById("gotop");

  function isMobileViewport() {
    return window.innerWidth <= 1240;
  }

  function closeMobileDrawer() {
    menuEl.classList.remove("show");
    maskEl.classList.remove("show");
  }

  document.getElementById("menu-toggle").addEventListener("click", () => {
    if (isMobileViewport()) {
      const opening = !menuEl.classList.contains("show");
      menuEl.classList.toggle("show", opening);
      maskEl.classList.toggle("show", opening);
    } else {
      const hiding = !menuEl.classList.contains("hide");
      menuEl.classList.toggle("hide", hiding);
      mainEl.classList.toggle("full", hiding);
      setTimeout(resizeAllVisibleNotes, 420);
    }
  });

  document.getElementById("menu-off").addEventListener("click", () => {
    if (isMobileViewport()) {
      closeMobileDrawer();
    } else {
      menuEl.classList.add("hide");
      mainEl.classList.add("full");
      setTimeout(resizeAllVisibleNotes, 420);
    }
  });

  maskEl.addEventListener("click", closeMobileDrawer);

  window.addEventListener("scroll", () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    headerEl.classList.toggle("fixed", y > 80);
    gotopEl.classList.toggle("show", y > 260);
  });

  gotopEl.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------------- View Navigation ----------------
  let currentView = "dashboard";
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");
    document.querySelectorAll("#sidebar-nav .nav-item[data-view]").forEach((item) => {
      item.classList.toggle("active", item.dataset.view === viewName);
    });
    const meta = VIEW_BANNERS[viewName] || VIEW_BANNERS.dashboard;
    document.getElementById("banner-title").textContent = meta.title;
    document.getElementById("banner-subtitle").textContent = meta.sub;
    document.getElementById("top-header-title").textContent = meta.title;
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewName === "dashboard") renderDashboard();
    if (viewName === "plan") renderPlanView();
    if (viewName === "cheatsheet") renderCheatsheet();
    if (viewName === "timer") renderTimerSessions();
  }

  document.querySelectorAll("#sidebar-nav .nav-item[data-view]").forEach((item) => {
    item.addEventListener("click", () => switchView(item.dataset.view));
  });
  document.getElementById("hero-go-plan").addEventListener("click", () => switchView("plan"));
  document.getElementById("hero-go-timer").addEventListener("click", () => switchView("timer"));
  document.getElementById("hero-go-cheatsheet").addEventListener("click", () => switchView("cheatsheet"));
  document.getElementById("btn-see-all-plan").addEventListener("click", () => {
    filters.week = "all";
    switchView("plan");
  });
  document.getElementById("card-review-jump").addEventListener("click", () => {
    filters.week = "all";
    filters.status = "review";
    document.getElementById("filter-status").value = "review";
    switchView("plan");
  });

  // ---------------- Problem Actions ----------------
  function toggleDone(problemId) {
    const today = todayStr();
    const log = ensureDayLog(today);
    if (state.done[problemId]) {
      const prevDate = state.done[problemId];
      delete state.done[problemId];
      if (state.dailyLogs[prevDate] && state.dailyLogs[prevDate].solved > 0) {
        state.dailyLogs[prevDate].solved -= 1;
      }
      showToast(`已取消 LC ${problemId} 打卡`);
    } else {
      state.done[problemId] = today;
      log.solved += 1;
      showToast(`LC ${problemId} 打卡完成！继续保持 🔥`);
    }
    saveState();
    updateGlobalBadges();
    if (currentView === "dashboard") renderDashboard();
    if (currentView === "plan") renderPlanView();
  }

  function toggleReview(problemId) {
    if (state.review[problemId]) {
      delete state.review[problemId];
      showToast(`已将 LC ${problemId} 移出待二刷`);
    } else {
      state.review[problemId] = true;
      showToast(`已收藏 LC ${problemId} 到待二刷错题本`);
    }
    saveState();
    if (currentView === "dashboard") renderDashboard();
    if (currentView === "plan") renderPlanView();
  }

  function updateGlobalBadges() {
    const hotDone = DATA.problems.filter((p) => p.hot100 && state.done[p.id]).length;
    document.getElementById("nav-progress-badge").textContent = `${hotDone}/100`;
  }

  // ---------------- Dashboard Render ----------------
  function renderDashboard() {
    const hotProblems = DATA.problems.filter((p) => p.hot100);
    const devProblems = DATA.problems.filter((p) => !p.hot100);
    const hotDone = hotProblems.filter((p) => state.done[p.id]).length;
    const devDone = devProblems.filter((p) => state.done[p.id]).length;
    const reviewCount = Object.keys(state.review).length;

    const hotPct = Math.round((hotDone / hotProblems.length) * 100);
    const devPct = Math.round((devDone / devProblems.length) * 100);

    // Hero Ring
    const circumference = 2 * Math.PI * 50; // ~314.16
    document.getElementById("hero-ring-fill").style.strokeDashoffset =
      String(circumference * (1 - hotDone / hotProblems.length));
    document.getElementById("hero-ring-pct").textContent = `${hotPct}%`;

    // Metric Cards
    document.getElementById("stat-hot-done").textContent = hotDone;
    document.getElementById("stat-hot-pct").textContent = `${hotPct}%`;
    document.getElementById("bar-hot").style.width = `${hotPct}%`;

    document.getElementById("stat-dev-done").textContent = devDone;
    document.getElementById("stat-dev-pct").textContent = `${devPct}%`;
    document.getElementById("bar-dev").style.width = `${devPct}%`;

    document.getElementById("stat-review-count").textContent = reviewCount;

    const todayLog = state.dailyLogs[todayStr()] || { minutes: 0, solved: 0 };
    const todayMin = todayLog.minutes || 0;
    document.getElementById("stat-today-min").textContent = todayMin;
    document.getElementById("bar-today-min").style.width = `${Math.min(100, Math.round((todayMin / 180) * 100))}%`;
    document.getElementById("stat-streak").textContent = `${computeStreak()} 天连打`;

    // Next Up List (first 4 unfinished)
    const nextProblems = DATA.problems.filter((p) => !state.done[p.id]).slice(0, 4);
    const nextWrap = document.getElementById("next-up-list");
    if (nextProblems.length === 0) {
      nextWrap.innerHTML = `<div class="empty-state">🎉 全部 115 道题目已通关！去二刷错题本或参加力扣周赛吧！</div>`;
    } else {
      nextWrap.innerHTML = nextProblems
        .map(
          (p) => `
          <div class="next-item">
            <div class="next-item-info">
              <div class="next-item-top">
                <span class="badge badge-cat">W${p.week}${p.day ? " · " + p.day : ""}</span>
                <span class="badge badge-${p.diff.toLowerCase()}">${p.diff}</span>
                <a class="next-item-title" href="https://leetcode.cn/problems/${p.slug}/" target="_blank" rel="noopener">
                  ${p.id}. ${escapeHtml(p.title)}
                </a>
              </div>
              <div class="next-item-tip" title="${escapeHtml(p.tip)}">${escapeHtml(p.tip)}</div>
            </div>
            <button class="btn btn-sm btn-secondary" data-quick-done="${p.id}">打卡</button>
          </div>`
        )
        .join("");

      nextWrap.querySelectorAll("[data-quick-done]").forEach((btn) => {
        btn.addEventListener("click", () => toggleDone(Number(btn.dataset.quickDone)));
      });
    }

    // 35-Day Heatmap
    renderHeatmap();

    // 12-Week Roadmap Grid
    const roadmap = document.getElementById("roadmap-grid");
    roadmap.innerHTML = DATA.weeks
      .map((w) => {
        const wProbs = DATA.problems.filter((p) => p.week === w.week);
        const wDone = wProbs.filter((p) => state.done[p.id]).length;
        const pct = wProbs.length ? Math.round((wDone / wProbs.length) * 100) : 0;
        const ratioText = wProbs.length ? `${wDone}/${wProbs.length}` : "二刷冲刺";
        return `
          <div class="week-card" data-jump-week="${w.week}">
            <div class="week-card-head">
              <span class="week-num">WEEK ${String(w.week).padStart(2, "0")}</span>
              <span class="week-ratio">${ratioText}</span>
            </div>
            <div class="week-card-title">${escapeHtml(w.title)}</div>
            <div class="week-card-stage">${escapeHtml(w.stage)}</div>
            <div class="progress-track">
              <div class="progress-bar ${w.week <= 2 ? "sky" : "emerald"}" style="width:${pct}%"></div>
            </div>
          </div>`;
      })
      .join("");

    roadmap.querySelectorAll("[data-jump-week]").forEach((card) => {
      card.addEventListener("click", () => {
        filters.week = Number(card.dataset.jumpWeek);
        filters.status = "all";
        document.getElementById("filter-status").value = "all";
        switchView("plan");
      });
    });
  }

  function renderHeatmap() {
    const grid = document.getElementById("heatmap-grid");
    const tip = document.getElementById("heatmap-hover-tip");
    const cells = [];
    for (let i = 34; i >= 0; i--) {
      const dStr = dateOffsetStr(i);
      const log = state.dailyLogs[dStr] || { solved: 0, minutes: 0 };
      const score = (log.solved || 0) * 2 + Math.floor((log.minutes || 0) / 30);
      let lvl = 0;
      if (score >= 8) lvl = 4;
      else if (score >= 5) lvl = 3;
      else if (score >= 2) lvl = 2;
      else if (score >= 1) lvl = 1;
      const dayNum = dStr.slice(8);
      cells.push(`
        <div class="heat-box lvl-${lvl} ${i === 0 ? "today" : ""}"
             data-date="${dStr}" data-solved="${log.solved || 0}" data-min="${log.minutes || 0}">
          ${dayNum}
        </div>`);
    }
    grid.innerHTML = cells.join("");

    grid.querySelectorAll(".heat-box").forEach((box) => {
      box.addEventListener("mouseenter", () => {
        tip.textContent = `${box.dataset.date}：打卡 ${box.dataset.solved} 题 · 学习 ${box.dataset.min} 分钟`;
      });
    });
  }

  document.getElementById("btn-quick-log").addEventListener("click", () => {
    const log = ensureDayLog(todayStr());
    log.minutes += 30;
    log.sessions.unshift({
      label: "手动补录学习时长",
      minutes: 30,
      time: new Date().toTimeString().slice(0, 5)
    });
    saveState();
    renderDashboard();
    showToast("已记录 +30 分钟学习时长！");
  });

  // ---------------- Plan & Problems View ----------------
  const filters = {
    week: "all",
    scope: "all",
    diff: "all",
    status: "all",
    search: ""
  };

  let openNotes = new Set();
  let closedNotes = new Set();
  let selectedLessonByWeek = { 1: "Day 0", 2: "Day 8" };

  function renderWeekPills() {
    const wrap = document.getElementById("week-pills");
    const items = [{ key: "all", label: "全部" }];
    DATA.weeks.forEach((w) => {
      items.push({ key: w.week, label: `W${w.week}` });
    });
    wrap.innerHTML = items
      .map(
        (it) =>
          `<button class="pill ${filters.week === it.key ? "active" : ""}" data-w="${it.key}">${it.label}</button>`
      )
      .join("");

    wrap.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.week = btn.dataset.w === "all" ? "all" : Number(btn.dataset.w);
        if (/^day\s*\d/i.test(filters.search.trim())) {
          filters.search = "";
          document.getElementById("filter-search").value = "";
        }
        renderPlanView();
      });
    });
  }

  function renderWeekContext() {
    const area = document.getElementById("week-context-area");
    if (filters.week === "all") {
      area.innerHTML = "";
      return;
    }
    const wObj = DATA.weeks.find((w) => w.week === filters.week);
    if (!wObj) {
      area.innerHTML = "";
      return;
    }

    let extraHtml = "";
    if (wObj.days && wObj.days.length > 0) {
      const activeDayName = selectedLessonByWeek[wObj.week] ?? wObj.days[0].day;
      const activeDayObj = wObj.days.find((d) => d.day === activeDayName) || null;
      extraHtml = `
        <div class="day-grammar-grid">
          ${wObj.days
            .map((d) => {
              const key = `W${wObj.week}-${d.day}`;
              const checked = state.dayChecks[key] ? "checked" : "";
              const isSelected = activeDayName === d.day;
              return `
                <div class="day-grammar-card ${isSelected ? "active-lesson" : ""}">
                  <div>
                    <label class="day-grammar-head">
                      <input type="checkbox" data-day-check="${key}" ${checked} />
                      <span>${escapeHtml(d.day)} · ${escapeHtml(d.topic)}</span>
                    </label>
                    <ul>
                      ${d.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
                    </ul>
                  </div>
                  <div class="day-card-footer">
                    <button class="action-chip ${isSelected ? "has-note" : ""}" data-select-lesson="${d.day}">
                      ${isSelected ? "📖 收起讲解" : "📖 C vs Python 讲解"}
                    </button>
                  </div>
                </div>`;
            })
            .join("")}
        </div>
        ${activeDayObj ? renderLessonDetailHtml(activeDayObj, wObj.week, false) : ""}`;
    } else if (wObj.week >= 11) {
      const p3Items =
        wObj.week === 11
          ? [
              "在 CodeTop 筛选目标开发方向（后端/前端/客户端）高频 Top 50 盲写二刷",
              "清空本站「待二刷错题」中所有标记题目",
              "关掉 IDE 自动补全：Medium 限时 20 分钟、Hard 限时 35 分钟",
              "背熟速查表中的 Python list / dict / Timsort 底层八股"
            ]
          : [
              "每天完整模拟 2 道面试题：口述暴力与优化 → 写代码 → 自造 3 组边界用例走查",
              "手写一遍 LRU（LC 146）与随机化快排（LC 912）确保零 Bug",
              "周日上午 10:30 参加力扣周赛，目标稳定 AC 前 3 题",
              "导出 JSON 备份并整理一份个人高频错题清单"
            ];
      extraHtml = `
        <div class="day-grammar-grid">
          ${p3Items
            .map((txt, idx) => {
              const key = `W${wObj.week}-P3-${idx}`;
              const checked = state.phase3Checks[key] ? "checked" : "";
              return `
                <div class="day-grammar-card">
                  <label class="day-grammar-head" style="margin-bottom:0;font-weight:500;">
                    <input type="checkbox" data-p3-check="${key}" ${checked} />
                    <span>${escapeHtml(txt)}</span>
                  </label>
                </div>`;
            })
            .join("")}
        </div>`;
    }

    area.innerHTML = `
      <div class="week-banner">
        <h3>Week ${wObj.week} · ${escapeHtml(wObj.title)}</h3>
        <p>${escapeHtml(wObj.summary)}</p>
        ${extraHtml}
      </div>`;

    area.querySelectorAll("[data-day-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.dayChecks[cb.dataset.dayCheck] = true;
        else delete state.dayChecks[cb.dataset.dayCheck];
        saveState();
      });
    });

    area.querySelectorAll("[data-select-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dayName = btn.dataset.selectLesson;
        selectedLessonByWeek[wObj.week] =
          selectedLessonByWeek[wObj.week] === dayName ? "" : dayName;
        renderWeekContext();
      });
    });

    area.querySelectorAll("[data-p3-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.phase3Checks[cb.dataset.p3Check] = true;
        else delete state.phase3Checks[cb.dataset.p3Check];
        saveState();
      });
    });
  }

  function renderPlanView() {
    renderWeekPills();
    renderWeekContext();

    const kw = filters.search.trim().toLowerCase();
    const filtered = DATA.problems.filter((p) => {
      if (filters.week !== "all" && filters.week <= 10 && p.week !== filters.week) return false;
      if (filters.week >= 11) {
        // Week 11-12 shows Review-flagged problems first, or all if none flagged
        const hasReviews = Object.keys(state.review).length > 0;
        if (hasReviews && !state.review[p.id]) return false;
      }
      if (filters.scope === "hot100" && !p.hot100) return false;
      if (filters.scope === "dev" && p.hot100) return false;
      if (filters.diff !== "all" && p.diff !== filters.diff) return false;
      if (filters.status === "done" && !state.done[p.id]) return false;
      if (filters.status === "todo" && state.done[p.id]) return false;
      if (filters.status === "review" && !state.review[p.id]) return false;
      if (kw) {
        const hay = `${p.id} ${p.title} ${p.cat} ${p.tip} ${p.day || ""} week${p.week}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const doneInFiltered = filtered.filter((p) => state.done[p.id]).length;
    document.getElementById("filter-count-text").textContent =
      filters.week >= 11 && Object.keys(state.review).length > 0
        ? `阶段三二刷视图：优先展示 ${filtered.length} 道待二刷错题`
        : `当前筛选：${filtered.length} 题（已完成 ${doneInFiltered} 题）`;

    const listEl = document.getElementById("problem-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">没有匹配的题目，试试清空搜索或切换筛选条件。</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((p) => {
        const isDone = Boolean(state.done[p.id]);
        const isReview = Boolean(state.review[p.id]);
        const noteText = state.notes[p.id] || "";
        const hasNote = noteText.trim().length > 0;
        const noteOpen = (hasNote && !closedNotes.has(p.id)) || openNotes.has(p.id);
        return `
          <article class="problem-card ${isDone ? "is-done" : ""}">
            <div class="problem-row">
              <div class="problem-left">
                <button class="check-box ${isDone ? "checked" : ""}" data-toggle-done="${p.id}" aria-label="打卡 ${p.id}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </button>
                <div class="problem-meta">
                  <div class="problem-title-line">
                    <span class="problem-id">#${p.id}</span>
                    <a class="problem-link" href="https://leetcode.cn/problems/${p.slug}/" target="_blank" rel="noopener">
                      ${escapeHtml(p.title)}
                    </a>
                    <span class="badge badge-${p.diff.toLowerCase()}">${p.diff}</span>
                    <span class="badge ${p.hot100 ? "badge-hot" : "badge-dev"}">${p.hot100 ? "🔥 Hot 100" : "⭐ 开发补充"}</span>
                    <span class="badge badge-cat">${escapeHtml(p.cat)}</span>
                    <span class="badge badge-week">W${p.week}${p.day ? " · " + p.day : ""}</span>
                  </div>
                  <div class="problem-tip">💡 ${escapeHtml(p.tip)}</div>
                </div>
              </div>

              <div class="problem-actions">
                <button class="action-chip ${isReview ? "active-review" : ""}" data-toggle-review="${p.id}">
                  ${isReview ? "★ 已标二刷" : "☆ 二刷"}
                </button>
                <button class="action-chip ${hasNote ? "has-note" : ""}" data-toggle-note="${p.id}">
                  ${noteOpen ? "📝 收起笔记" : `📝 笔记${hasNote ? " ●" : ""}`}
                </button>
              </div>
            </div>

            <div class="note-drawer ${noteOpen ? "" : "hidden"}" id="note-drawer-${p.id}">
              <textarea rows="3" data-note-input="${p.id}" placeholder="记录思路、时间/空间复杂度、边界坑点或 Python 精简写法...">${escapeHtml(noteText)}</textarea>
              <div class="note-footer">
                <span>输入即自动保存并随行数自适应展开</span>
                ${isDone ? `<span>最近打卡：${state.done[p.id]}</span>` : ""}
              </div>
            </div>
          </article>`;
      })
      .join("");

    // Auto-expand all initially visible note textareas to fit their full content
    resizeAllVisibleNotes();

    listEl.querySelectorAll("[data-toggle-done]").forEach((btn) => {
      btn.addEventListener("click", () => toggleDone(Number(btn.dataset.toggleDone)));
    });
    listEl.querySelectorAll("[data-toggle-review]").forEach((btn) => {
      btn.addEventListener("click", () => toggleReview(Number(btn.dataset.toggleReview)));
    });
    listEl.querySelectorAll("[data-toggle-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.toggleNote);
        const drawer = document.getElementById(`note-drawer-${id}`);
        const ta = drawer.querySelector("textarea");
        const hasNote = (state.notes[id] || "").trim().length > 0;
        const currentlyOpen = !drawer.classList.contains("hidden");

        if (currentlyOpen) {
          drawer.classList.add("hidden");
          openNotes.delete(id);
          if (hasNote) closedNotes.add(id);
          btn.textContent = `📝 笔记${hasNote ? " ●" : ""}`;
        } else {
          drawer.classList.remove("hidden");
          closedNotes.delete(id);
          openNotes.add(id);
          btn.textContent = "📝 收起笔记";
          autoResizeTextarea(ta);
          if (!hasNote) ta.focus();
        }
      });
    });
    listEl.querySelectorAll("[data-note-input]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const id = Number(ta.dataset.noteInput);
        state.notes[id] = ta.value;
        saveState();
        autoResizeTextarea(ta);
        const hasNote = ta.value.trim().length > 0;
        const btn = listEl.querySelector(`[data-toggle-note="${id}"]`);
        if (btn) btn.classList.toggle("has-note", hasNote);
      });
    });
  }

  document.getElementById("filter-search").addEventListener("input", (e) => {
    filters.search = e.target.value;
    renderPlanView();
  });
  document.getElementById("filter-scope").addEventListener("change", (e) => {
    filters.scope = e.target.value;
    renderPlanView();
  });
  document.getElementById("filter-diff").addEventListener("change", (e) => {
    filters.diff = e.target.value;
    renderPlanView();
  });
  document.getElementById("filter-status").addEventListener("change", (e) => {
    filters.status = e.target.value;
    renderPlanView();
  });
  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    filters.week = "all";
    filters.scope = "all";
    filters.diff = "all";
    filters.status = "all";
    filters.search = "";
    document.getElementById("filter-search").value = "";
    document.getElementById("filter-scope").value = "all";
    document.getElementById("filter-diff").value = "all";
    document.getElementById("filter-status").value = "all";
    renderPlanView();
  });

  // ---------------- Cheatsheet & Templates View ----------------
  let activeSubtab = "daily";
  let activeDailyIdx = 0;
  let activeTplCat = "全部";

  function getAllDailyLessons() {
    const list = [];
    DATA.weeks.forEach((w) => {
      if (w.days && w.days.length > 0) {
        w.days.forEach((d) => list.push({ week: w.week, ...d }));
      }
    });
    return list;
  }

  document.querySelectorAll("#cheatsheet-subtabs .subtab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubtab = btn.dataset.sub;
      document.querySelectorAll("#cheatsheet-subtabs .subtab").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderCheatsheet();
    });
  });

  function renderCheatsheet() {
    const root = document.getElementById("cheatsheet-content");

    if (activeSubtab === "daily") {
      const lessons = getAllDailyLessons();
      const cur = lessons[activeDailyIdx] || lessons[0];
      root.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>Python 零基础起步 → Week 2 每日语法精讲（对照 C 语言）</h2>
              <p class="panel-sub">完全没写过 Python 请先从 <strong>Day 0（变量/分支/循环/数组/函数/哈希表）</strong> 读起，再按 Day 1 ~ Day 12 每天学一块 + 刷对应 Hot 100</p>
            </div>
          </div>
          <div class="week-pills" style="margin-bottom:6px;">
            ${lessons
              .map(
                (l, idx) =>
                  `<button class="pill ${idx === activeDailyIdx ? "active" : ""}" data-daily-idx="${idx}">${l.day === "Day 0" ? "🚀 Day 0 · 零基础必看" : `${escapeHtml(l.day)}${l.short ? " · " + escapeHtml(l.short) : ""}`}</button>`
              )
              .join("")}
          </div>
          ${renderLessonDetailHtml(cur, cur.week, true)}
        </div>
        <div class="panel">
          <div class="panel-header">
            <div>
              <h3>实战对照：把你之前写的 C 题解改写成地道 Python</h3>
              <p class="panel-sub">来自你本地仓库的 LC 27 / LC 26 原 C 代码与 Hot 100 LC 283 对比</p>
            </div>
          </div>
          ${DATA.day1Compare
            .map(
              (item) => `
              <div style="margin-bottom:18px;">
                <h4 style="margin:0 0 10px;font-size:14.5px;">${escapeHtml(item.title)}</h4>
                <div class="compare-grid">
                  <div>
                    <span class="code-lang-pill lang-c">C 原写法</span>
                    <pre class="code-box">${highlightC(item.cCode)}</pre>
                  </div>
                  <div>
                    <span class="code-lang-pill lang-py">地道 Python 3</span>
                    <pre class="code-box good">${highlightPython(item.pyCode)}</pre>
                  </div>
                </div>
              </div>`
            )
            .join("")}
        </div>`;

      root.querySelectorAll("[data-daily-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeDailyIdx = Number(btn.dataset.dailyIdx);
          renderCheatsheet();
        });
      });

      root.querySelectorAll("[data-jump-day-week]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const wNum = Number(btn.dataset.jumpDayWeek);
          const dayStr = btn.dataset.jumpDay;
          filters.week = wNum;
          filters.search = dayStr;
          filters.status = "all";
          selectedLessonByWeek[wNum] = dayStr;
          document.getElementById("filter-search").value = dayStr;
          document.getElementById("filter-status").value = "all";
          switchView("plan");
        });
      });
      return;
    }

    if (activeSubtab === "syntax") {
      root.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>C/C++ → Python 刷题语法速查对照表</h2>
              <p class="panel-sub">面向已有 C/C++ 基础的同学，只列力扣最常切换的 15 处写法</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>场景</th><th>C / C++</th><th>Python 3</th><th>避坑提示</th></tr>
              </thead>
              <tbody>
                ${DATA.syntaxCompare
                  .map(
                    (r) => `
                    <tr>
                      <td><strong>${escapeHtml(r.topic)}</strong></td>
                      <td><code>${escapeHtml(r.cpp)}</code></td>
                      <td><code>${escapeHtml(r.py)}</code></td>
                      <td style="color:var(--text-muted)">${escapeHtml(r.note)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;
      return;
    }

    if (activeSubtab === "pitfalls") {
      root.innerHTML = `
        <div class="pitfall-grid">
          ${DATA.pitfalls
            .map(
              (p) => `
              <div class="pitfall-card">
                <h3>${escapeHtml(p.title)}</h3>
                <pre class="code-box bad">${highlightPython(p.bad)}</pre>
                <pre class="code-box good">${highlightPython(p.good)}</pre>
                <p class="pitfall-why">${escapeHtml(p.why)}</p>
              </div>`
            )
            .join("")}
        </div>`;
      return;
    }

    if (activeSubtab === "templates") {
      const cats = ["全部", ...new Set(DATA.templates.map((t) => t.cat))];
      const list = activeTplCat === "全部" ? DATA.templates : DATA.templates.filter((t) => t.cat === activeTplCat);

      root.innerHTML = `
        <div class="week-pills" id="tpl-cat-pills" style="margin-bottom:16px;">
          ${cats
            .map((c) => `<button class="pill ${activeTplCat === c ? "active" : ""}" data-tcat="${c}">${c}</button>`)
            .join("")}
        </div>
        <div class="template-grid">
          ${list
            .map(
              (t) => `
              <div class="template-card">
                <div class="template-head">
                  <div>
                    <span class="badge badge-cat" style="margin-bottom:4px;display:inline-block;">${escapeHtml(t.cat)}</span>
                    <h3>${escapeHtml(t.title)}</h3>
                  </div>
                  <button class="btn btn-sm btn-secondary" data-copy-tpl="${t.id}">复制模板</button>
                </div>
                <pre class="code-box">${highlightPython(t.code)}</pre>
              </div>`
            )
            .join("")}
        </div>`;

      root.querySelectorAll("[data-tcat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTplCat = btn.dataset.tcat;
          renderCheatsheet();
        });
      });

      root.querySelectorAll("[data-copy-tpl]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const tpl = DATA.templates.find((x) => x.id === btn.dataset.copyTpl);
          if (!tpl) return;
          try {
            await navigator.clipboard.writeText(tpl.code);
            showToast(`已复制「${tpl.title}」`);
          } catch {
            showToast("复制失败，请手动选中复制");
          }
        });
      });
      return;
    }

    if (activeSubtab === "interview") {
      root.innerHTML = `
        <div class="qa-list">
          ${DATA.interviewQA
            .map(
              (item) => `
              <div class="qa-card">
                <div class="qa-q">Q: ${escapeHtml(item.q)}</div>
                <p class="qa-a">${escapeHtml(item.a)}</p>
              </div>`
            )
            .join("")}
        </div>`;
    }
  }

  // ---------------- 3-Hour Focus Timer ----------------
  const TIMER_RING_C = 2 * Math.PI * 96; // ~603.19
  let timerTotalSec = 30 * 60;
  let timerRemainSec = 30 * 60;
  let timerLabel = "01 · 热身复盘（30 分钟）";
  let timerRunning = false;
  let timerInterval = null;

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.46);
    } catch {
      // Ignore audio block
    }
  }

  function updateTimerUI() {
    const text = formatMMSS(timerRemainSec);
    document.getElementById("timer-display").textContent = text;
    document.getElementById("timer-active-label").textContent = timerLabel;
    document.getElementById("timer-status-text").textContent = timerRunning
      ? "专注进行中..."
      : timerRemainSec < timerTotalSec
      ? "已暂停"
      : "准备开始";
    document.getElementById("btn-timer-toggle").textContent = timerRunning ? "暂停专注" : "开始专注";

    const ratio = timerTotalSec > 0 ? timerRemainSec / timerTotalSec : 0;
    document.getElementById("timer-ring-fill").style.strokeDashoffset = String(TIMER_RING_C * (1 - ratio));

    const navPill = document.getElementById("nav-timer-pill");
    if (timerRunning) {
      navPill.textContent = text;
      navPill.classList.remove("hidden");
    } else {
      navPill.classList.add("hidden");
    }
  }

  function logStudyMinutes(minutes, label) {
    if (minutes <= 0) return;
    const log = ensureDayLog(todayStr());
    log.minutes += minutes;
    log.sessions.unshift({
      label,
      minutes,
      time: new Date().toTimeString().slice(0, 5)
    });
    saveState();
    renderTimerSessions();
    if (currentView === "dashboard") renderDashboard();
  }

  function stopTimer() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    updateTimerUI();
  }

  document.getElementById("btn-timer-toggle").addEventListener("click", () => {
    if (timerRunning) {
      stopTimer();
    } else {
      timerRunning = true;
      updateTimerUI();
      timerInterval = setInterval(() => {
        if (timerRemainSec > 0) {
          timerRemainSec -= 1;
          updateTimerUI();
        } else {
          stopTimer();
          playChime();
          const mins = Math.round(timerTotalSec / 60);
          logStudyMinutes(mins, timerLabel);
          showToast(`🎉 完成「${timerLabel}」，已自动计入 +${mins} 分钟！`);
          timerRemainSec = timerTotalSec;
          updateTimerUI();
        }
      }, 1000);
    }
  });

  document.getElementById("btn-timer-reset").addEventListener("click", () => {
    stopTimer();
    timerRemainSec = timerTotalSec;
    updateTimerUI();
  });

  document.getElementById("btn-timer-finish").addEventListener("click", () => {
    const elapsedMin = Math.max(1, Math.round((timerTotalSec - timerRemainSec) / 60));
    if (timerRemainSec === timerTotalSec) {
      showToast("计时器尚未运行，无需记录");
      return;
    }
    stopTimer();
    logStudyMinutes(elapsedMin, timerLabel);
    timerRemainSec = timerTotalSec;
    updateTimerUI();
    showToast(`已记录本次专注 +${elapsedMin} 分钟`);
  });

  document.querySelectorAll("#timer-presets .preset-card").forEach((card) => {
    card.addEventListener("click", () => {
      stopTimer();
      document.querySelectorAll("#timer-presets .preset-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      timerTotalSec = Number(card.dataset.minutes) * 60;
      timerRemainSec = timerTotalSec;
      timerLabel = card.dataset.label;
      updateTimerUI();
    });
  });

  function renderTimerSessions() {
    const log = state.dailyLogs[todayStr()] || { minutes: 0, sessions: [] };
    document.getElementById("timer-today-total").textContent = `${log.minutes} / 180 min`;
    document.getElementById("timer-today-bar").style.width = `${Math.min(100, Math.round((log.minutes / 180) * 100))}%`;

    const list = document.getElementById("today-sessions-list");
    if (!log.sessions || log.sessions.length === 0) {
      list.innerHTML = `<div style="color:var(--text-dim);font-size:12.5px;">今天还没有专注记录，点击左侧「开始专注」启动第一段！</div>`;
    } else {
      list.innerHTML = log.sessions
        .map(
          (s) => `
          <div class="session-item">
            <span>${escapeHtml(s.label)}</span>
            <strong>+${s.minutes}m · ${escapeHtml(s.time)}</strong>
          </div>`
        )
        .join("");
    }
  }

  // ---------------- Backup / Import Modal ----------------
  const modal = document.getElementById("backup-modal");
  document.getElementById("btn-backup").addEventListener("click", () => modal.classList.remove("hidden"));
  document.getElementById("btn-close-modal").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pylc100-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出 JSON 备份文件");
  });

  document.getElementById("input-import-json").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (typeof parsed !== "object" || !parsed.done) throw new Error("Invalid");
        state = { ...defaultState(), ...parsed };
        saveState();
        updateGlobalBadges();
        renderDashboard();
        renderPlanView();
        modal.classList.add("hidden");
        showToast("已成功恢复学习进度！");
      } catch {
        showToast("导入失败：JSON 格式不正确");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btn-reset-all").addEventListener("click", () => {
    if (!confirm("确定清空所有本地刷题进度、笔记和学习时长记录吗？（建议先导出备份）")) return;
    state = defaultState();
    saveState();
    updateGlobalBadges();
    renderDashboard();
    renderPlanView();
    renderTimerSessions();
    modal.classList.add("hidden");
    showToast("已清空本地数据");
  });

  // ---------------- Init ----------------
  updateGlobalBadges();
  renderDashboard();
  updateTimerUI();
})();
