(() => {
  'use strict';

  const STORAGE_KEY = 'design_cognition_quiz_state_v1';
  const QUIZ_VERSION = 2;
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const CHAPTER_NAMES = {
    1: '第 1 章 · 概述与研究方法',
    2: '第 2 章 · 感觉与知觉',
    3: '第 3 章 · 物体识别与阅读',
    4: '第 4 章 · 注意与记忆',
    5: '第 5 章 · 影响用户行为'
  };

  // 合并全套题库
  const ALL_QUESTIONS = [
    ...(window.QUESTIONS_PART1 || []),
    ...(window.QUESTIONS_PART2 || [])
  ];
  const QUESTION_MAP = new Map(ALL_QUESTIONS.map(q => [q.id, q]));

  // 默认状态（全部持久化至 localStorage）
  function createDefaultState() {
    return {
      mode: 'practice', // 'practice' | 'exam'
      filters: {
        type: 'all',
        chapter: 'all',
        tag: 'all',
        order: 'sequential'
      },
      shuffleSeed: [],
      currentId: ALL_QUESTIONS[0] ? ALL_QUESTIONS[0].id : null,
      drafts: {},      // { [id]: number[] (multi) | string[] (fill) }
      submitted: {},   // { [id]: { isCorrect, userAnswer, blankResults?, manualOverride?, timestamp } }
      bookmarks: {},   // { [id]: true }
      examGraded: false,
      updatedAt: Date.now()
    };
  }

  let state = loadState();
  let toastTimer = null;
  // 动态筛选（错题本 / 未提交 / 收藏）锁定当前会话题池，防止重做或提交时题目瞬间消失跳走
  let sessionPoolIds = null;
  const DYNAMIC_TAGS = new Set(['wrong', 'unanswered', 'bookmarked']);

  // DOM 引用
  const els = {
    offlineBadge: document.getElementById('offlineBadge'),
    btnModePractice: document.getElementById('btnModePractice'),
    btnModeExam: document.getElementById('btnModeExam'),
    btnStorageModal: document.getElementById('btnStorageModal'),
    btnRefreshPool: document.getElementById('btnRefreshPool'),
    btnSubmitAllExam: document.getElementById('btnSubmitAllExam'),
    btnToggleSheet: document.getElementById('btnToggleSheet'),
    statFiltered: document.getElementById('statFiltered'),
    statSubmitted: document.getElementById('statSubmitted'),
    statAccuracy: document.getElementById('statAccuracy'),
    statWrong: document.getElementById('statWrong'),
    statBookmarked: document.getElementById('statBookmarked'),
    filterType: document.getElementById('filterType'),
    filterChapter: document.getElementById('filterChapter'),
    filterTag: document.getElementById('filterTag'),
    orderMode: document.getElementById('orderMode'),
    examSummaryCard: document.getElementById('examSummaryCard'),
    questionPanel: document.getElementById('questionPanel'),
    sheetPanel: document.getElementById('sheetPanel'),
    sheetCount: document.getElementById('sheetCount'),
    sheetGrid: document.getElementById('sheetGrid'),
    storageModal: document.getElementById('storageModal'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    storageMeta: document.getElementById('storageMeta'),
    btnExportData: document.getElementById('btnExportData'),
    inputImportData: document.getElementById('inputImportData'),
    btnResetProgress: document.getElementById('btnResetProgress'),
    toast: document.getElementById('toast')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        ...parsed,
        filters: { ...createDefaultState().filters, ...(parsed.filters || {}) },
        drafts: parsed.drafts || {},
        submitted: parsed.submitted || {},
        bookmarks: parsed.bookmarks || {}
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('本地储存空间不足，建议导出 JSON 备份');
    }
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2400);
  }

  // 标准化填空字符串（去空格、全半角、大小写、常见标点）
  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[　\s]+/g, '')
      .replace(/[—–~～－﹣]/g, '-')
      .replace(/[（]/g, '(')
      .replace(/[）]/g, ')')
      .replace(/[％]/g, '%')
      .replace(/[’‘]/g, "'")
      .replace(/[·•・]/g, '·');
  }

  function checkBlankAnswer(userInput, blankSpec) {
    const normUser = normalizeText(userInput);
    if (!normUser) return false;
    const accepted = [blankSpec.canonical, ...(blankSpec.accept || [])];
    return accepted.some(ans => normalizeText(ans) === normUser);
  }

  function checkMultiAnswer(selectedArr, answerArr) {
    const a = [...new Set(selectedArr)].sort((x, y) => x - y);
    const b = [...new Set(answerArr)].sort((x, y) => x - y);
    if (a.length !== b.length) return false;
    return a.every((val, idx) => val === b[idx]);
  }

  // 生成随机乱序 ID 列表
  function ensureShuffleOrder() {
    if (state.shuffleSeed && state.shuffleSeed.length === ALL_QUESTIONS.length) {
      return state.shuffleSeed;
    }
    const ids = ALL_QUESTIONS.map(q => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.shuffleSeed = ids;
    saveState();
    return ids;
  }

  function computeLiveFilteredQuestions() {
    const { type, chapter, tag, order } = state.filters;
    let list = ALL_QUESTIONS;

    if (order === 'shuffle') {
      const orderIds = ensureShuffleOrder();
      list = orderIds.map(id => QUESTION_MAP.get(id)).filter(Boolean);
    }

    return list.filter(q => {
      if (type !== 'all' && q.type !== type) return false;
      if (chapter !== 'all' && String(q.chapter) !== String(chapter)) return false;
      if (tag === 'examFocus' && !q.isExamFocus) return false;
      if (tag === 'case' && !q.isCase) return false;
      if (tag === 'highlight' && !q.isHighlight) return false;
      if (tag === 'unanswered' && state.submitted[q.id]) return false;
      if (tag === 'wrong') {
        const sub = state.submitted[q.id];
        if (!sub || sub.isCorrect) return false;
      }
      if (tag === 'bookmarked' && !state.bookmarks[q.id]) return false;
      return true;
    });
  }

  function rebuildSessionPool() {
    if (DYNAMIC_TAGS.has(state.filters.tag)) {
      sessionPoolIds = computeLiveFilteredQuestions().map(q => q.id);
    } else {
      sessionPoolIds = null;
    }
  }

  function getFilteredQuestions() {
    if (DYNAMIC_TAGS.has(state.filters.tag)) {
      if (sessionPoolIds === null) {
        rebuildSessionPool();
      }
      return sessionPoolIds.map(id => QUESTION_MAP.get(id)).filter(Boolean);
    }
    return computeLiveFilteredQuestions();
  }

  function hasValidDraft(q) {
    const d = state.drafts[q.id];
    if (!d) return false;
    if (q.type === 'multi') return Array.isArray(d) && d.length > 0;
    if (q.type === 'fill') return Array.isArray(d) && d.some(v => String(v || '').trim().length > 0);
    return false;
  }

  // 判分单题
  function gradeQuestion(q) {
    if (q.type === 'multi') {
      const selected = Array.isArray(state.drafts[q.id]) ? [...state.drafts[q.id]].sort((a, b) => a - b) : [];
      if (selected.length === 0) return null;
      const isCorrect = checkMultiAnswer(selected, q.answer);
      state.submitted[q.id] = {
        isCorrect,
        userAnswer: selected,
        timestamp: Date.now()
      };
      return state.submitted[q.id];
    } else {
      const inputs = q.blanks.map((_, i) => (state.drafts[q.id] && state.drafts[q.id][i]) ? String(state.drafts[q.id][i]).trim() : '');
      if (inputs.every(v => !v)) return null;
      const blankResults = q.blanks.map((b, i) => checkBlankAnswer(inputs[i], b));
      const isCorrect = blankResults.every(Boolean);
      state.submitted[q.id] = {
        isCorrect,
        userAnswer: inputs,
        blankResults,
        timestamp: Date.now()
      };
      return state.submitted[q.id];
    }
  }

  // 主渲染入口
  function render() {
    // 同步控件状态
    els.btnModePractice.classList.toggle('active', state.mode === 'practice');
    els.btnModeExam.classList.toggle('active', state.mode === 'exam');
    els.filterType.value = state.filters.type;
    els.filterChapter.value = state.filters.chapter;
    els.filterTag.value = state.filters.tag;
    els.orderMode.value = state.filters.order;

    const filtered = getFilteredQuestions();
    if (filtered.length > 0 && !filtered.some(q => q.id === state.currentId)) {
      state.currentId = filtered[0].id;
    }

    // 整卷模拟交卷按钮显示控制
    const showExamSubmitBtn = state.mode === 'exam' && !state.examGraded && filtered.length > 0;
    els.btnSubmitAllExam.classList.toggle('hidden', !showExamSubmitBtn);

    // 动态筛选模式下，若锁定列表与实时状态有变化，显示“刷新当前列表”按钮
    if (DYNAMIC_TAGS.has(state.filters.tag) && sessionPoolIds !== null) {
      const liveIds = computeLiveFilteredQuestions().map(q => q.id);
      const isDiff = liveIds.length !== sessionPoolIds.length || liveIds.some((id, idx) => id !== sessionPoolIds[idx]);
      els.btnRefreshPool.classList.toggle('hidden', !isDiff);
    } else {
      els.btnRefreshPool.classList.add('hidden');
    }

    renderStats(filtered);
    renderExamSummary(filtered);
    renderSheet(filtered);
    renderCurrentQuestion(filtered);
  }

  function renderStats(filtered) {
    const allSubmittedIds = Object.keys(state.submitted).filter(id => QUESTION_MAP.has(id));
    const totalSub = allSubmittedIds.length;
    const totalCorrect = allSubmittedIds.filter(id => state.submitted[id].isCorrect).length;
    const totalWrong = totalSub - totalCorrect;
    const totalBookmarks = Object.keys(state.bookmarks).filter(id => state.bookmarks[id] && QUESTION_MAP.has(id)).length;

    els.statFiltered.textContent = `${filtered.length} / ${ALL_QUESTIONS.length}`;
    els.statSubmitted.textContent = `${totalSub}`;
    els.statAccuracy.textContent = totalSub > 0 ? `${Math.round((totalCorrect / totalSub) * 100)}%` : '--';
    els.statWrong.textContent = `${totalWrong}`;
    els.statBookmarked.textContent = `${totalBookmarks}`;
  }

  function renderExamSummary(filtered) {
    if (state.mode !== 'exam' || !state.examGraded) {
      els.examSummaryCard.classList.add('hidden');
      return;
    }
    const total = filtered.length;
    const correct = filtered.filter(q => state.submitted[q.id] && state.submitted[q.id].isCorrect).length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;

    // 分章统计
    const chapterHtml = [1, 2, 3, 4, 5].map(ch => {
      const chQs = filtered.filter(q => q.chapter === ch);
      if (chQs.length === 0) return '';
      const chOk = chQs.filter(q => state.submitted[q.id] && state.submitted[q.id].isCorrect).length;
      const pct = Math.round((chOk / chQs.length) * 100);
      return `
        <div class="chapter-bar-card">
          <div class="chapter-bar-head">
            <span>第 ${ch} 章</span>
            <span>${chOk}/${chQs.length} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');

    els.examSummaryCard.innerHTML = `
      <div class="exam-summary-top">
        <div>
          <div style="font-size:13px;color:var(--text-muted);font-weight:600;">整卷模拟成绩单（当前题池 ${total} 题）</div>
          <div class="exam-score-big">${score} 分 <span style="font-size:15px;font-weight:600;color:var(--text-secondary);">（答对 ${correct} / ${total} 题）</span></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="btnReviewWrong" class="btn btn-outline btn-sm" type="button">只看错题复盘</button>
          <button id="btnRestartExam" class="btn btn-primary btn-sm" type="button">重新开始模拟</button>
        </div>
      </div>
      <div class="chapter-bars">${chapterHtml}</div>
    `;
    els.examSummaryCard.classList.remove('hidden');

    document.getElementById('btnReviewWrong').addEventListener('click', () => {
      state.filters.tag = 'wrong';
      rebuildSessionPool();
      saveState();
      render();
    });
    document.getElementById('btnRestartExam').addEventListener('click', () => {
      if (!confirm('确定清空当前题池的作答并重新开始整卷模拟吗？')) return;
      filtered.forEach(q => {
        delete state.drafts[q.id];
        delete state.submitted[q.id];
      });
      state.examGraded = false;
      saveState();
      render();
      showToast('已重置当前题池，可以重新模拟考试');
    });
  }

  function renderSheet(filtered) {
    els.sheetCount.textContent = `共 ${filtered.length} 题`;
    const frag = document.createDocumentFragment();
    filtered.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sheet-cell';
      btn.textContent = String(idx + 1);
      btn.title = `${q.id}（${q.type === 'multi' ? '不定项选择' : '填空题'}）`;

      const sub = state.submitted[q.id];
      const reveal = state.mode === 'practice' ? Boolean(sub) : (state.examGraded && Boolean(sub));

      if (reveal) {
        btn.classList.add(sub.isCorrect ? 'is-correct' : 'is-wrong');
      } else if (hasValidDraft(q)) {
        btn.classList.add('has-draft');
      }
      if (q.id === state.currentId) {
        btn.classList.add('is-current');
      }

      btn.addEventListener('click', () => {
        state.currentId = q.id;
        saveState();
        render();
      });
      frag.appendChild(btn);
    });
    els.sheetGrid.innerHTML = '';
    els.sheetGrid.appendChild(frag);
  }

  function renderCurrentQuestion(filtered) {
    if (filtered.length === 0) {
      els.questionPanel.innerHTML = `
        <div class="empty-state">
          <h3>当前筛选条件下暂无题目</h3>
          <p>可以切换筛选条件，或先去练习几道题吧。</p>
          <button id="btnClearFilters" class="btn btn-primary" type="button">显示全部题目</button>
        </div>
      `;
      document.getElementById('btnClearFilters').addEventListener('click', () => {
        state.filters = { type: 'all', chapter: 'all', tag: 'all', order: state.filters.order };
        rebuildSessionPool();
        saveState();
        render();
      });
      return;
    }

    const currentIdx = filtered.findIndex(q => q.id === state.currentId);
    const q = filtered[currentIdx >= 0 ? currentIdx : 0];
    const sub = state.submitted[q.id];
    const isRevealed = state.mode === 'practice' ? Boolean(sub) : (state.examGraded && Boolean(sub));
    const isBookmarked = Boolean(state.bookmarks[q.id]);

    const badgesHtml = [
      `<span class="badge ${q.type === 'multi' ? 'badge-type-multi' : 'badge-type-fill'}">${q.type === 'multi' ? '不定项选择' : '填空题'}</span>`,
      `<span class="badge badge-chapter">${CHAPTER_NAMES[q.chapter]}</span>`,
      q.isExamFocus ? '<span class="badge badge-focus">考前重点</span>' : '',
      q.isCase ? '<span class="badge badge-case">设计案例</span>' : '',
      q.isHighlight ? '<span class="badge badge-highlight">高亮薄弱点</span>' : ''
    ].join('');

    let bodyHtml = '';

    if (q.type === 'multi') {
      const selected = Array.isArray(state.drafts[q.id]) ? state.drafts[q.id] : [];
      const optionsHtml = q.options.map((opt, idx) => {
        const isSel = selected.includes(idx);
        const isAns = q.answer.includes(idx);
        let stateClass = isSel ? 'selected' : '';
        let tagHtml = '';

        if (isRevealed) {
          stateClass = '';
          if (isSel && isAns) {
            stateClass = 'state-correct';
            tagHtml = '<span class="option-tag">✓ 正确</span>';
          } else if (!isSel && isAns) {
            stateClass = 'state-missed';
            tagHtml = '<span class="option-tag">漏选</span>';
          } else if (isSel && !isAns) {
            stateClass = 'state-wrong';
            tagHtml = '<span class="option-tag">✗ 错选</span>';
          }
        }

        return `
          <button type="button" class="option-card ${stateClass}" data-opt-idx="${idx}" ${isRevealed ? 'disabled' : ''}>
            <span class="option-box">${LETTERS[idx]}</span>
            <span class="option-text">${escapeHtml(opt)}</span>
            ${tagHtml}
          </button>
        `;
      }).join('');

      bodyHtml = `
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        <p class="q-hint">不定项选择：可能包含 1–4 个正确选项，可反复修改，点击“${state.mode === 'practice' ? '确认提交' : '全部交卷判分'}”后验证正误。</p>
        <div class="options-list">${optionsHtml}</div>
      `;
    } else {
      // 填空题：将 {0}, {1} 渲染为带编号的填空占位
      const draftArr = Array.isArray(state.drafts[q.id]) ? state.drafts[q.id] : [];
      const renderedPrompt = escapeHtml(q.prompt).replace(/\{(\d+)\}/g, (_, numStr) => {
        const idx = Number(numStr);
        const val = draftArr[idx] ? escapeHtml(draftArr[idx]) : `（${idx + 1}）`;
        return `<span class="blank-pill">${val}</span>`;
      });

      const inputsHtml = q.blanks.map((b, idx) => {
        const val = draftArr[idx] || '';
        let inputCls = '';
        let stdHtml = '';
        if (isRevealed) {
          const ok = sub.blankResults ? sub.blankResults[idx] : checkBlankAnswer(val, b);
          inputCls = ok ? 'input-correct' : 'input-wrong';
          stdHtml = `<span class="fill-standard">标准答案：${escapeHtml(b.canonical)}</span>`;
        }
        return `
          <div class="fill-row">
            <label class="fill-label" for="fillInput_${idx}">${escapeHtml(b.label)}</label>
            <input
              id="fillInput_${idx}"
              class="fill-input ${inputCls}"
              type="text"
              data-blank-idx="${idx}"
              value="${escapeHtml(val)}"
              placeholder="请输入答案（支持中英文）"
              autocomplete="off"
              ${isRevealed ? 'disabled' : ''}
            />
            ${stdHtml}
          </div>
        `;
      }).join('');

      bodyHtml = `
        <p class="q-prompt">${renderedPrompt}</p>
        <p class="q-hint">纯填空题：填写完毕并点击“${state.mode === 'practice' ? '确认提交' : '全部交卷判分'}”后验证正误。</p>
        <div class="fill-inputs">${inputsHtml}</div>
      `;
    }

    // 判分与解析区域（仅在确认提交后展示！）
    let resultHtml = '';
    if (isRevealed) {
      let answerSummary = '';
      if (q.type === 'multi') {
        const correctLetters = q.answer.map(i => LETTERS[i]).join('、');
        const userLetters = (sub.userAnswer || []).map(i => LETTERS[i]).join('、') || '未作答';
        answerSummary = `正确答案：${correctLetters}　｜　你的选择：${userLetters}`;
      } else {
        const stdList = q.blanks.map((b, i) => `(${i + 1}) ${b.canonical}`).join('；');
        answerSummary = `参考答案：${stdList}`;
      }

      const overrideBtnHtml = (q.type === 'fill' && !sub.isCorrect)
        ? `<button id="btnManualCorrect" class="btn btn-outline btn-sm" type="button">表述等价，标为答对</button>`
        : '';

      resultHtml = `
        <div class="result-box ${sub.isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="result-header">
            <span class="result-title">${sub.isCorrect ? '✓ 回答正确！' : '✗ 回答有误'}</span>
            ${overrideBtnHtml}
          </div>
          <p class="result-answer-summary">${escapeHtml(answerSummary)}</p>
          <p class="result-explanation"><strong>解析：</strong>${escapeHtml(q.explanation)}</p>
          <div class="result-source">题号：${q.id}　｜　对应课件小节：${q.section}</div>
        </div>
      `;
    }

    // 底部按钮区
    const canSubmitPractice = state.mode === 'practice' && !isRevealed;
    const canRetry = isRevealed && state.mode === 'practice';

    els.questionPanel.innerHTML = `
      <div class="q-header">
        <div class="q-meta">
          <span class="q-index">第 ${currentIdx + 1} / ${filtered.length} 题</span>
          ${badgesHtml}
        </div>
        <button id="btnBookmark" class="bookmark-btn ${isBookmarked ? 'active' : ''}" type="button">
          ${isBookmarked ? '★ 已收藏' : '☆ 收藏'}
        </button>
      </div>

      ${bodyHtml}
      ${resultHtml}

      <div class="q-actions">
        <div class="q-actions-left">
          <button id="btnPrev" class="btn btn-outline" type="button" ${currentIdx <= 0 ? 'disabled' : ''}>← 上一题</button>
          <button id="btnNext" class="btn btn-outline" type="button" ${currentIdx >= filtered.length - 1 ? 'disabled' : ''}>下一题 →</button>
        </div>
        <div class="q-actions-right">
          ${canSubmitPractice ? `<button id="btnConfirmSubmit" class="btn btn-primary" type="button">确认提交</button>` : ''}
          ${canRetry ? `<button id="btnRetryQuestion" class="btn btn-outline" type="button">重做本题</button>` : ''}
        </div>
      </div>
    `;

    // 绑定本题事件
    document.getElementById('btnBookmark').addEventListener('click', () => {
      if (state.bookmarks[q.id]) {
        delete state.bookmarks[q.id];
      } else {
        state.bookmarks[q.id] = true;
      }
      saveState();
      render();
    });

    document.getElementById('btnPrev').addEventListener('click', () => {
      if (currentIdx > 0) {
        state.currentId = filtered[currentIdx - 1].id;
        saveState();
        render();
      }
    });

    document.getElementById('btnNext').addEventListener('click', () => {
      if (currentIdx < filtered.length - 1) {
        state.currentId = filtered[currentIdx + 1].id;
        saveState();
        render();
      }
    });

    if (q.type === 'multi' && !isRevealed) {
      els.questionPanel.querySelectorAll('.option-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.optIdx);
          const cur = Array.isArray(state.drafts[q.id]) ? [...state.drafts[q.id]] : [];
          const pos = cur.indexOf(idx);
          if (pos >= 0) cur.splice(pos, 1);
          else cur.push(idx);
          cur.sort((a, b) => a - b);
          state.drafts[q.id] = cur;
          saveState();
          // 仅更新选中样式与答题卡草稿态，绝不提前出答案
          btn.classList.toggle('selected', pos < 0);
          renderSheet(filtered);
        });
      });
    }

    if (q.type === 'fill' && !isRevealed) {
      const inputs = els.questionPanel.querySelectorAll('.fill-input');
      inputs.forEach(input => {
        input.addEventListener('input', () => {
          const bIdx = Number(input.dataset.blankIdx);
          const cur = Array.isArray(state.drafts[q.id]) ? [...state.drafts[q.id]] : q.blanks.map(() => '');
          cur[bIdx] = input.value;
          state.drafts[q.id] = cur;
          saveState();
          // 实时同步题干里的占位文字
          const pills = els.questionPanel.querySelectorAll('.blank-pill');
          if (pills[bIdx]) {
            pills[bIdx].textContent = input.value.trim() ? input.value.trim() : `（${bIdx + 1}）`;
          }
          renderSheet(filtered);
        });
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const bIdx = Number(input.dataset.blankIdx);
            if (bIdx < inputs.length - 1) {
              inputs[bIdx + 1].focus();
            } else if (state.mode === 'practice') {
              const confirmBtn = document.getElementById('btnConfirmSubmit');
              if (confirmBtn) confirmBtn.click();
            }
          }
        });
      });
    }

    const confirmBtn = document.getElementById('btnConfirmSubmit');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        const res = gradeQuestion(q);
        if (!res) {
          showToast(q.type === 'multi' ? '请至少勾选一个选项后再确认提交' : '请至少填写一个空后再确认提交');
          return;
        }
        saveState();
        render();
      });
    }

    const retryBtn = document.getElementById('btnRetryQuestion');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        delete state.submitted[q.id];
        delete state.drafts[q.id];
        saveState();
        render();
      });
    }

    const manualBtn = document.getElementById('btnManualCorrect');
    if (manualBtn) {
      manualBtn.addEventListener('click', () => {
        if (state.submitted[q.id]) {
          state.submitted[q.id].isCorrect = true;
          state.submitted[q.id].manualOverride = true;
          if (Array.isArray(state.submitted[q.id].blankResults)) {
            state.submitted[q.id].blankResults = state.submitted[q.id].blankResults.map(() => true);
          }
          saveState();
          render();
          showToast('已标记本题为答对');
        }
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 全局控件事件
  els.btnModePractice.addEventListener('click', () => {
    state.mode = 'practice';
    saveState();
    render();
    showToast('已切换为「逐题精练模式」');
  });

  els.btnModeExam.addEventListener('click', () => {
    state.mode = 'exam';
    saveState();
    render();
    showToast('已切换为「整卷模拟模式」，做完后点“全部交卷判分”');
  });

  els.btnSubmitAllExam.addEventListener('click', () => {
    const filtered = getFilteredQuestions();
    const answeredCount = filtered.filter(q => hasValidDraft(q) || state.submitted[q.id]).length;
    if (answeredCount < filtered.length) {
      if (!confirm(`当前题池共有 ${filtered.length} 题，你已作答 ${answeredCount} 题，仍有 ${filtered.length - answeredCount} 题未作答。确定现在交卷判分吗？`)) {
        return;
      }
    }
    filtered.forEach(q => {
      if (state.submitted[q.id]) return;
      const res = gradeQuestion(q);
      if (!res) {
        // 未作答记为错题
        state.submitted[q.id] = {
          isCorrect: false,
          userAnswer: q.type === 'multi' ? [] : q.blanks.map(() => ''),
          blankResults: q.type === 'fill' ? q.blanks.map(() => false) : undefined,
          timestamp: Date.now()
        };
      }
    });
    state.examGraded = true;
    saveState();
    render();
    showToast('整卷交卷完成！已生成成绩单与全题解析');
  });

  els.btnRefreshPool.addEventListener('click', () => {
    rebuildSessionPool();
    render();
    showToast('已按最新答题状态刷新当前列表');
  });

  els.filterType.addEventListener('change', () => {
    state.filters.type = els.filterType.value;
    rebuildSessionPool();
    saveState();
    render();
  });

  els.filterChapter.addEventListener('change', () => {
    state.filters.chapter = els.filterChapter.value;
    rebuildSessionPool();
    saveState();
    render();
  });

  els.filterTag.addEventListener('change', () => {
    state.filters.tag = els.filterTag.value;
    rebuildSessionPool();
    saveState();
    render();
  });

  els.orderMode.addEventListener('change', () => {
    state.filters.order = els.orderMode.value;
    if (state.filters.order === 'shuffle') {
      state.shuffleSeed = [];
      ensureShuffleOrder();
    }
    rebuildSessionPool();
    saveState();
    render();
  });

  els.btnToggleSheet.addEventListener('click', () => {
    els.sheetPanel.classList.toggle('mobile-collapsed');
  });

  // 离线存档弹窗
  function openStorageModal() {
    const subCount = Object.keys(state.submitted).length;
    const draftCount = Object.keys(state.drafts).length;
    const bmCount = Object.keys(state.bookmarks).length;
    const lastTime = state.updatedAt ? new Date(state.updatedAt).toLocaleString('zh-CN') : '尚无记录';
    els.storageMeta.innerHTML = `
      <div>本地已保存提交记录：<strong>${subCount}</strong> 题 ｜ 未提交草稿：<strong>${draftCount}</strong> 题 ｜ 收藏：<strong>${bmCount}</strong> 题</div>
      <div style="margin-top:4px;">最近自动保存时间：${lastTime}</div>
    `;
    els.storageModal.classList.remove('hidden');
  }

  els.btnStorageModal.addEventListener('click', openStorageModal);
  els.btnCloseModal.addEventListener('click', () => els.storageModal.classList.add('hidden'));
  els.storageModal.addEventListener('click', (e) => {
    if (e.target === els.storageModal) els.storageModal.classList.add('hidden');
  });

  els.btnExportData.addEventListener('click', () => {
    const payload = {
      app: 'design-cognition-quiz',
      version: 1,
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `设计认知模拟题存档_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('本地存档 JSON 已导出');
  });

  els.inputImportData.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const importedState = parsed.state || parsed;
        if (!importedState || typeof importedState !== 'object') throw new Error('invalid');
        state = {
          ...createDefaultState(),
          ...importedState,
          filters: { ...createDefaultState().filters, ...(importedState.filters || {}) }
        };
        rebuildSessionPool();
        saveState();
        render();
        els.storageModal.classList.add('hidden');
        showToast('存档导入成功，已恢复全部进度');
      } catch (err) {
        showToast('存档文件格式无效，请检查后重试');
      } finally {
        els.inputImportData.value = '';
      }
    };
    reader.readAsText(file);
  });

  els.btnResetProgress.addEventListener('click', () => {
    if (!confirm('确定清空全部答题记录、草稿、错题本和收藏夹吗？此操作无法撤销。')) return;
    state = createDefaultState();
    rebuildSessionPool();
    saveState();
    render();
    els.storageModal.classList.add('hidden');
    showToast('已清空全部本地记录');
  });

  // 离线状态监测 + Service Worker 注册
  function updateOnlineBadge(swReady) {
    if (!navigator.onLine) {
      els.offlineBadge.textContent = '离线模式运行中';
      els.offlineBadge.className = 'status-pill status-offline';
    } else if (swReady) {
      els.offlineBadge.textContent = '离线可用';
      els.offlineBadge.className = 'status-pill status-ready';
    } else {
      els.offlineBadge.textContent = '本地储存已开启';
      els.offlineBadge.className = 'status-pill status-ready';
    }
  }

  window.addEventListener('online', () => updateOnlineBadge(true));
  window.addEventListener('offline', () => updateOnlineBadge(true));

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    let refreshedForSw = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshedForSw) return;
      refreshedForSw = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      reg.update().catch(() => {});
      updateOnlineBadge(true);
    }).catch(() => {
      updateOnlineBadge(false);
    });
  } else {
    updateOnlineBadge(false);
  }

  // 若检测到旧版 v1 存档，友好提示已升级至 v2.0（保留原有收藏与进度）
  if (state.quizVersion !== QUIZ_VERSION) {
    const hadOldProgress = Object.keys(state.submitted || {}).length > 0;
    state.quizVersion = QUIZ_VERSION;
    saveState();
    if (hadOldProgress) {
      setTimeout(() => showToast('已更新至 v2.0 高辨析新版题库，可在“离线存档”按需重置重刷'), 400);
    }
  }

  // 首次渲染
  render();
})();
