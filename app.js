(function () {
  "use strict";

  const DATA = window.HANZI_DATA;
  const STORAGE_KEY = "hanzi_lookalikes_v1";

  const defaultState = {
    stars: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    visitedFamilies: [],
    wrongIds: [],
    ttsEnabled: true
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        visitedFamilies: Array.isArray(parsed.visitedFamilies) ? parsed.visitedFamilies : [],
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Audio feedback (Web Audio API)
  let audioCtx = null;
  function playTone(type) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const playNote = (freq, start, dur, gainVal = 0.08, wave = "sine") => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(gainVal, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur);
      };

      if (type === "correct") {
        playNote(523.25, 0, 0.14);
        playNote(659.25, 0.09, 0.18);
      } else if (type === "wrong") {
        playNote(260, 0, 0.16, 0.06, "triangle");
        playNote(210, 0.11, 0.2, 0.06, "triangle");
      } else if (type === "win") {
        playNote(523.25, 0, 0.12);
        playNote(659.25, 0.1, 0.12);
        playNote(783.99, 0.2, 0.15);
        playNote(1046.5, 0.32, 0.3);
      }
    } catch {
      // Audio optional
    }
  }

  // Speech synthesis (zh-TW)
  function speak(text) {
    if (!state.ttsEnabled) return;
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-TW";
      utter.rate = 0.88;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    } catch {
      // Speech synthesis optional
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCategoryName(catId) {
    const found = DATA.CATEGORIES.find((c) => c.id === catId);
    return found ? found.name : "形近字練習";
  }

  // Header & Stats Sync
  function updateGlobalStats() {
    document.getElementById("total-stars").textContent = state.stars;
    document.getElementById("best-streak").textContent = state.bestStreak;
    document.getElementById("stat-answered").textContent = state.totalAnswered;
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    document.getElementById("stat-accuracy").textContent = acc + "%";
    document.getElementById("stat-families").textContent = `${state.visitedFamilies.length} / ${DATA.FAMILIES.length}`;
    document.getElementById("stat-notebook").textContent = state.wrongIds.length;

    const nbBadge = document.getElementById("notebook-count");
    if (state.wrongIds.length > 0) {
      nbBadge.textContent = state.wrongIds.length;
      nbBadge.hidden = false;
    } else {
      nbBadge.hidden = true;
    }

    const ttsBtn = document.getElementById("btn-tts-toggle");
    ttsBtn.setAttribute("aria-pressed", String(state.ttsEnabled));
    document.getElementById("tts-icon").textContent = state.ttsEnabled ? "🔊" : "🔇";
    ttsBtn.querySelector(".tts-text").textContent = state.ttsEnabled ? "語音開" : "語音關";
  }

  // Navigation
  function switchView(viewId) {
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewId}`);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === viewId);
    });
    if (viewId === "gallery") renderGallery();
    if (viewId === "notebook") renderNotebook();
    if (viewId === "match" && !matchState.initialized) initMatchRound(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => switchView(el.dataset.goto));
  });

  const brandBtn = document.getElementById("btn-home");
  brandBtn.addEventListener("click", () => switchView("home"));
  brandBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      switchView("home");
    }
  });

  document.getElementById("btn-tts-toggle").addEventListener("click", () => {
    state.ttsEnabled = !state.ttsEnabled;
    if (!state.ttsEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    saveState();
    updateGlobalStats();
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (confirm("確定要重設所有的星星、連對紀錄和錯題本嗎？")) {
      state = { ...defaultState, ttsEnabled: state.ttsEnabled };
      saveState();
      updateGlobalStats();
      renderNotebook();
    }
  });

  // ==========================================
  // 1. 字形比對館 (Gallery)
  // ==========================================
  let galleryCategory = "all";
  let selectedFamilyId = DATA.FAMILIES[0].id;

  function renderGalleryFilters() {
    const container = document.getElementById("gallery-filters");
    container.innerHTML = DATA.CATEGORIES.map(
      (cat) => `
      <button class="chip ${galleryCategory === cat.id ? "active" : ""}" data-cat="${cat.id}" type="button">
        ${cat.id === "all" ? "全部字族" : cat.name}
      </button>
    `
    ).join("");

    container.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        galleryCategory = btn.dataset.cat;
        const filtered = getFilteredFamilies();
        if (filtered.length > 0 && !filtered.some((f) => f.id === selectedFamilyId)) {
          selectedFamilyId = filtered[0].id;
        }
        renderGallery();
      });
    });
  }

  function getFilteredFamilies() {
    if (galleryCategory === "all") return DATA.FAMILIES;
    return DATA.FAMILIES.filter((f) => f.category === galleryCategory);
  }

  function markFamilyVisited(familyId) {
    if (!state.visitedFamilies.includes(familyId)) {
      state.visitedFamilies.push(familyId);
      saveState();
      updateGlobalStats();
    }
  }

  function renderGallery() {
    renderGalleryFilters();
    const listEl = document.getElementById("family-list");
    const detailEl = document.getElementById("family-detail");
    const families = getFilteredFamilies();

    listEl.innerHTML = families
      .map((f) => {
        const visited = state.visitedFamilies.includes(f.id);
        const charsStr = f.chars.map((c) => c.char).join("・");
        return `
        <button class="family-item ${f.id === selectedFamilyId ? "active" : ""}" data-id="${f.id}" type="button">
          <div>
            <div class="family-chars-preview">${escapeHtml(charsStr)}</div>
            <div class="family-item-meta">${escapeHtml(f.grade)} ${visited ? "✅ 已看過" : ""}</div>
          </div>
          <span>›</span>
        </button>
      `;
      })
      .join("");

    listEl.querySelectorAll(".family-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedFamilyId = btn.dataset.id;
        renderGallery();
      });
    });

    const family = families.find((f) => f.id === selectedFamilyId) || families[0];
    if (!family) {
      detailEl.innerHTML = "<p>找不到符合條件的字族。</p>";
      return;
    }

    markFamilyVisited(family.id);

    detailEl.innerHTML = `
      <div class="detail-header">
        <div>
          <h3>${escapeHtml(family.title)}</h3>
          <div class="q-tags">
            <span class="q-cat-tag">${escapeHtml(getCategoryName(family.category))}</span>
            <span class="q-grade-tag">${escapeHtml(family.grade)}</span>
          </div>
        </div>
        <button class="btn btn-soft" id="btn-speak-mnemonic" type="button">🔊 唸出記憶口訣</button>
      </div>

      <div class="mnemonic-banner">💡 ${escapeHtml(family.mnemonic)}</div>

      <div class="compare-cards">
        ${family.chars
          .map(
            (c) => `
          <div class="compare-card">
            <div class="compare-top">
              <div class="mizi-grid lg">
                <span class="diag-1"></span>
                <span class="diag-2"></span>
                <span class="char">${escapeHtml(c.char)}</span>
              </div>
              <div class="compare-meta">
                <div class="compare-zhuyin">${escapeHtml(c.zhuyin)}</div>
                <div class="compare-radical">${escapeHtml(c.radical)}</div>
                <button class="btn btn-soft btn-speak-char" data-speak="${escapeHtml(c.char)}，${escapeHtml(c.words[0] || "")}" type="button" style="margin-top:6px;padding:4px 10px;font-size:0.8rem;">
                  🔊 讀音
                </button>
              </div>
            </div>
            <div class="compare-diff">🔍 ${escapeHtml(c.diff)}</div>
            <div class="compare-words">${c.words.map(escapeHtml).join(" ／ ")}</div>
            <p class="compare-sentence">例句：${escapeHtml(c.sentence)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="detail-footer-actions">
        <button class="btn btn-primary" id="btn-practice-this-cat" type="button">🎯 練習「${escapeHtml(getCategoryName(family.category))}」題目</button>
      </div>
    `;

    document.getElementById("btn-speak-mnemonic").addEventListener("click", () => speak(family.mnemonic));
    detailEl.querySelectorAll(".btn-speak-char").forEach((btn) => {
      btn.addEventListener("click", () => speak(btn.dataset.speak));
    });
    document.getElementById("btn-practice-this-cat").addEventListener("click", () => {
      quizSetup.category = family.category;
      renderQuizSetup();
      switchView("quiz");
    });
  }

  // ==========================================
  // 2. 選字填空大挑戰 (Quiz)
  // ==========================================
  const quizSetup = {
    category: "all",
    count: 5
  };

  let quizSession = {
    questions: [],
    index: 0,
    correctCount: 0,
    streak: 0,
    starsEarned: 0,
    answered: false,
    notebookMode: false
  };

  function renderQuizSetup() {
    const catGrid = document.getElementById("quiz-category-grid");
    catGrid.innerHTML = DATA.CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? DATA.QUIZ_QUESTIONS.length
          : DATA.QUIZ_QUESTIONS.filter((q) => q.category === cat.id).length;
      return `
        <button class="cat-option ${quizSetup.category === cat.id ? "active" : ""}" data-cat="${cat.id}" type="button">
          <strong>${escapeHtml(cat.name)}</strong>
          <span>${escapeHtml(cat.desc)}（${count} 題）</span>
        </button>
      `;
    }).join("");

    catGrid.querySelectorAll(".cat-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizSetup.category = btn.dataset.cat;
        renderQuizSetup();
      });
    });

    document.querySelectorAll("#quiz-count-pills .pill").forEach((pill) => {
      pill.classList.toggle("active", Number(pill.dataset.count) === quizSetup.count);
    });
  }

  document.querySelectorAll("#quiz-count-pills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      quizSetup.count = Number(pill.dataset.count);
      renderQuizSetup();
    });
  });

  function startQuiz(options = {}) {
    const notebookMode = Boolean(options.notebookMode);
    let pool = notebookMode
      ? DATA.QUIZ_QUESTIONS.filter((q) => state.wrongIds.includes(q.id))
      : quizSetup.category === "all"
        ? DATA.QUIZ_QUESTIONS
        : DATA.QUIZ_QUESTIONS.filter((q) => q.category === quizSetup.category);

    if (pool.length === 0) return;

    const targetCount = notebookMode ? pool.length : Math.min(quizSetup.count, pool.length);
    quizSession = {
      questions: shuffle(pool).slice(0, targetCount),
      index: 0,
      correctCount: 0,
      streak: 0,
      starsEarned: 0,
      answered: false,
      notebookMode
    };

    document.getElementById("quiz-setup").hidden = true;
    document.getElementById("quiz-summary").hidden = true;
    document.getElementById("quiz-stage").hidden = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quizSession.questions[quizSession.index];
    quizSession.answered = false;

    const total = quizSession.questions.length;
    document.getElementById("quiz-counter").textContent = `${quizSession.index + 1} / ${total}`;
    document.getElementById("quiz-streak").textContent = `🔥 ${quizSession.streak}`;
    document.getElementById("quiz-progress-fill").style.width = `${(quizSession.index / total) * 100}%`;

    document.getElementById("quiz-cat-tag").textContent = quizSession.notebookMode
      ? "📓 錯題複習重練"
      : getCategoryName(q.category);
    document.getElementById("quiz-grade-tag").textContent = q.grade;

    const parts = q.sentence.split("___");
    document.getElementById("quiz-sentence").innerHTML = `${escapeHtml(parts[0])}<span class="blank-slot" id="quiz-blank">？</span>${escapeHtml(parts[1] || "")}`;

    const hintBox = document.getElementById("quiz-hint-box");
    hintBox.hidden = true;
    hintBox.textContent = `💡 小提示：${q.hint}`;

    const feedbackEl = document.getElementById("quiz-feedback");
    feedbackEl.hidden = true;
    feedbackEl.className = "feedback-panel";

    const optionsEl = document.getElementById("quiz-options");
    const shuffledOptions = shuffle(q.options);
    optionsEl.innerHTML = shuffledOptions
      .map(
        (opt) => `
      <button class="option-btn" data-opt="${escapeHtml(opt)}" type="button">
        <span class="option-char">${escapeHtml(opt)}</span>
      </button>
    `
      )
      .join("");

    optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleQuizAnswer(btn.dataset.opt, btn));
    });
  }

  function handleQuizAnswer(chosen, clickedBtn) {
    if (quizSession.answered) return;
    quizSession.answered = true;

    const q = quizSession.questions[quizSession.index];
    const isCorrect = chosen === q.answer;

    const blankEl = document.getElementById("quiz-blank");
    blankEl.textContent = q.answer;
    blankEl.classList.add(isCorrect ? "filled-correct" : "filled-wrong");

    const optionsEl = document.getElementById("quiz-options");
    optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.opt === q.answer) btn.classList.add("correct");
      else if (btn === clickedBtn && !isCorrect) btn.classList.add("wrong");
    });

    state.totalAnswered += 1;
    if (isCorrect) {
      state.totalCorrect += 1;
      quizSession.correctCount += 1;
      quizSession.streak += 1;
      if (quizSession.streak > state.bestStreak) state.bestStreak = quizSession.streak;

      const bonus = quizSession.streak > 0 && quizSession.streak % 3 === 0 ? 2 : 0;
      const gained = 1 + bonus;
      state.stars += gained;
      quizSession.starsEarned += gained;

      // Graduate from wrong notebook if answered right
      if (state.wrongIds.includes(q.id)) {
        state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
      }
      playTone("correct");
    } else {
      quizSession.streak = 0;
      if (!state.wrongIds.includes(q.id)) {
        state.wrongIds.push(q.id);
      }
      playTone("wrong");
    }

    saveState();
    updateGlobalStats();
    document.getElementById("quiz-streak").textContent = `🔥 ${quizSession.streak}`;

    const feedbackEl = document.getElementById("quiz-feedback");
    feedbackEl.className = `feedback-panel ${isCorrect ? "correct" : "wrong"}`;
    feedbackEl.hidden = false;

    const isLast = quizSession.index === quizSession.questions.length - 1;
    feedbackEl.innerHTML = `
      <h4 class="feedback-title">${isCorrect ? "🎉 答對了！太棒了！" : `💪 差一點點！正確答案是「${escapeHtml(q.answer)}」`}</h4>
      <p class="feedback-explain">${escapeHtml(q.explain)}</p>
      <div class="feedback-tip">🌟 記憶小口訣：${escapeHtml(q.tip)}</div>
      <div class="feedback-actions">
        <button class="btn btn-primary" id="btn-quiz-next" type="button">
          ${isLast ? "看成績結算 🏆" : "下一題 →"}
        </button>
      </div>
    `;

    document.getElementById("btn-quiz-next").addEventListener("click", () => {
      if (isLast) {
        showQuizSummary();
      } else {
        quizSession.index += 1;
        renderQuizQuestion();
      }
    });
  }

  function showQuizSummary() {
    playTone("win");
    document.getElementById("quiz-stage").hidden = true;
    const summaryEl = document.getElementById("quiz-summary");
    summaryEl.hidden = false;

    const total = quizSession.questions.length;
    const acc = Math.round((quizSession.correctCount / total) * 100);
    const emoji = acc === 100 ? "🏆" : acc >= 80 ? "🌟" : "👏";
    const msg =
      acc === 100
        ? "滿分小博士！雙胞胎國字完全難不倒你！"
        : acc >= 80
          ? "表現超棒！再多練習一次就能拿到滿分喔！"
          : "辛苦了！把答錯的字放進錯題本再看一遍，下次一定更厲害！";

    summaryEl.innerHTML = `
      <div class="summary-emoji">${emoji}</div>
      <h3>挑戰完成！</h3>
      <p>${msg}</p>
      <div class="summary-stats">
        <div class="summary-stat"><strong>${quizSession.correctCount} / ${total}</strong><span>答對題數</span></div>
        <div class="summary-stat"><strong>${acc}%</strong><span>正確率</span></div>
        <div class="summary-stat"><strong>+${quizSession.starsEarned} ⭐</strong><span>獲得星星</span></div>
      </div>
      <div class="summary-actions">
        <button class="btn btn-primary" id="btn-quiz-retry" type="button">再挑戰一次 ↻</button>
        <button class="btn btn-secondary" id="btn-quiz-choose" type="button">換別的主題</button>
        ${state.wrongIds.length > 0 ? '<button class="btn btn-soft" id="btn-quiz-go-nb" type="button">📓 去錯題本復習</button>' : ""}
      </div>
    `;

    document.getElementById("btn-quiz-retry").addEventListener("click", () => startQuiz({ notebookMode: quizSession.notebookMode }));
    document.getElementById("btn-quiz-choose").addEventListener("click", () => {
      summaryEl.hidden = true;
      document.getElementById("quiz-setup").hidden = false;
    });
    const goNb = document.getElementById("btn-quiz-go-nb");
    if (goNb) goNb.addEventListener("click", () => switchView("notebook"));
  }

  document.getElementById("btn-start-quiz").addEventListener("click", () => startQuiz());
  document.getElementById("btn-quiz-back").addEventListener("click", () => {
    document.getElementById("quiz-stage").hidden = true;
    document.getElementById("quiz-setup").hidden = false;
  });
  document.getElementById("btn-quiz-hint").addEventListener("click", () => {
    const hintBox = document.getElementById("quiz-hint-box");
    hintBox.hidden = !hintBox.hidden;
  });
  document.getElementById("btn-quiz-speak").addEventListener("click", () => {
    const q = quizSession.questions[quizSession.index];
    if (!q) return;
    const textToSpeak = quizSession.answered ? q.sentence.replace("___", q.answer) : q.sentence.replace("___", "什麼字");
    speak(textToSpeak);
  });

  // ==========================================
  // 3. 錯字小偵探 (Detective)
  // ==========================================
  let detectiveCount = 5;
  let detectiveSession = {
    questions: [],
    index: 0,
    foundTypo: false,
    solved: false,
    perfectCount: 0,
    hadMistakeInRound: false,
    starsEarned: 0
  };

  document.querySelectorAll("#detective-count-pills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      detectiveCount = Number(pill.dataset.count);
      document.querySelectorAll("#detective-count-pills .pill").forEach((p) => {
        p.classList.toggle("active", Number(p.dataset.count) === detectiveCount);
      });
    });
  });

  function startDetective() {
    const count = Math.min(detectiveCount, DATA.TYPO_QUESTIONS.length);
    detectiveSession = {
      questions: shuffle(DATA.TYPO_QUESTIONS).slice(0, count),
      index: 0,
      foundTypo: false,
      solved: false,
      perfectCount: 0,
      hadMistakeInRound: false,
      starsEarned: 0
    };
    document.getElementById("detective-setup").hidden = true;
    document.getElementById("detective-summary").hidden = true;
    document.getElementById("detective-stage").hidden = false;
    renderDetectiveQuestion();
  }

  function renderDetectiveQuestion() {
    const q = detectiveSession.questions[detectiveSession.index];
    detectiveSession.foundTypo = false;
    detectiveSession.solved = false;
    detectiveSession.hadMistakeInRound = false;

    const total = detectiveSession.questions.length;
    document.getElementById("detective-counter").textContent = `${detectiveSession.index + 1} / ${total}`;
    document.getElementById("detective-progress-fill").style.width = `${(detectiveSession.index / total) * 100}%`;
    document.getElementById("detective-step-label").textContent = "步驟 1：請點選句子中寫錯的那一個字！";
    document.getElementById("detective-fix-area").hidden = true;
    document.getElementById("detective-feedback").hidden = true;

    const fullText = q.before + q.wrongChar + q.after;
    const chars = Array.from(fullText);
    const typoIndex = Array.from(q.before).length;
    const punctRegex = /^[，。！？、：「」『』（）\sA-Za-z0-9]$/;

    const sentenceEl = document.getElementById("detective-sentence");
    sentenceEl.innerHTML = chars
      .map((ch, idx) => {
        const isPunct = punctRegex.test(ch) && idx !== typoIndex;
        return `<button class="char-token ${isPunct ? "punct" : ""}" data-idx="${idx}" ${isPunct ? "disabled" : ""} type="button">${escapeHtml(ch)}</button>`;
      })
      .join("");

    sentenceEl.querySelectorAll(".char-token:not(.punct)").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (detectiveSession.foundTypo) return;
        const idx = Number(btn.dataset.idx);
        if (idx === typoIndex) {
          detectiveSession.foundTypo = true;
          btn.classList.add("found-typo");
          playTone("correct");
          document.getElementById("detective-step-label").textContent = "太厲害了！成功抓到錯字！請完成步驟 2：";
          document.getElementById("detective-picked-char").textContent = q.wrongChar;
          showDetectiveFixOptions(q, btn);
        } else {
          detectiveSession.hadMistakeInRound = true;
          btn.classList.remove("shake");
          void btn.offsetWidth;
          btn.classList.add("shake");
          playTone("wrong");
          document.getElementById("detective-step-label").textContent = `「${btn.textContent}」沒有寫錯喔，再找找看別的字！`;
        }
      });
    });
  }

  function showDetectiveFixOptions(q, typoTokenBtn) {
    const fixArea = document.getElementById("detective-fix-area");
    fixArea.hidden = false;
    const optionsEl = document.getElementById("detective-options");
    optionsEl.innerHTML = shuffle(q.options)
      .map(
        (opt) => `
      <button class="option-btn" data-opt="${escapeHtml(opt)}" type="button">
        <span class="option-char">${escapeHtml(opt)}</span>
      </button>
    `
      )
      .join("");

    optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (detectiveSession.solved) return;
        detectiveSession.solved = true;
        const chosen = btn.dataset.opt;
        const isCorrect = chosen === q.correctChar;

        optionsEl.querySelectorAll(".option-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.opt === q.correctChar) b.classList.add("correct");
          else if (b === btn && !isCorrect) b.classList.add("wrong");
        });

        typoTokenBtn.classList.remove("found-typo");
        typoTokenBtn.classList.add("fixed-typo");
        typoTokenBtn.textContent = q.correctChar;

        state.totalAnswered += 1;
        if (isCorrect) {
          state.totalCorrect += 1;
          if (!detectiveSession.hadMistakeInRound) detectiveSession.perfectCount += 1;
          state.stars += 2;
          detectiveSession.starsEarned += 2;
          playTone("correct");
        } else {
          playTone("wrong");
        }
        saveState();
        updateGlobalStats();

        const feedbackEl = document.getElementById("detective-feedback");
        feedbackEl.className = `feedback-panel ${isCorrect ? "correct" : "wrong"}`;
        feedbackEl.hidden = false;

        const isLast = detectiveSession.index === detectiveSession.questions.length - 1;
        feedbackEl.innerHTML = `
          <h4 class="feedback-title">${isCorrect ? "🕵️ 破案成功！改對了！" : `🔍 正確的字是「${escapeHtml(q.correctChar)}」喔！`}</h4>
          <p class="feedback-explain">${escapeHtml(q.explain)}</p>
          <div class="feedback-tip">🌟 記憶小口訣：${escapeHtml(q.tip)}</div>
          <div class="feedback-actions">
            <button class="btn btn-primary" id="btn-detective-next" type="button">
              ${isLast ? "看偵探報告 🏆" : "下一個案件 →"}
            </button>
          </div>
        `;

        document.getElementById("btn-detective-next").addEventListener("click", () => {
          if (isLast) showDetectiveSummary();
          else {
            detectiveSession.index += 1;
            renderDetectiveQuestion();
          }
        });
      });
    });
  }

  function showDetectiveSummary() {
    playTone("win");
    document.getElementById("detective-stage").hidden = true;
    const summaryEl = document.getElementById("detective-summary");
    summaryEl.hidden = false;

    const total = detectiveSession.questions.length;
    summaryEl.innerHTML = `
      <div class="summary-emoji">🕵️‍♂️</div>
      <h3>全部案件偵破！</h3>
      <p>小偵探辛苦了！一次就抓出錯字並改對的本領越來越強囉！</p>
      <div class="summary-stats">
        <div class="summary-stat"><strong>${total} 案</strong><span>完成案件</span></div>
        <div class="summary-stat"><strong>${detectiveSession.perfectCount} 案</strong><span>一次完美破案</span></div>
        <div class="summary-stat"><strong>+${detectiveSession.starsEarned} ⭐</strong><span>偵探星星獎勵</span></div>
      </div>
      <div class="summary-actions">
        <button class="btn btn-primary" id="btn-detective-retry" type="button">再玩一輪 ↻</button>
        <button class="btn btn-secondary" id="btn-detective-home" type="button">回首頁</button>
      </div>
    `;
    document.getElementById("btn-detective-retry").addEventListener("click", startDetective);
    document.getElementById("btn-detective-home").addEventListener("click", () => switchView("home"));
  }

  document.getElementById("btn-start-detective").addEventListener("click", startDetective);
  document.getElementById("btn-detective-back").addEventListener("click", () => {
    document.getElementById("detective-stage").hidden = true;
    document.getElementById("detective-setup").hidden = false;
  });
  document.getElementById("btn-detective-speak").addEventListener("click", () => {
    const q = detectiveSession.questions[detectiveSession.index];
    if (!q) return;
    speak(q.before + q.correctChar + q.after);
  });

  // ==========================================
  // 4. 詞語連連看 (Match)
  // ==========================================
  const matchState = {
    initialized: false,
    roundIndex: 0,
    selectedChar: null,
    solvedChars: new Set(),
    mistakes: 0
  };

  function initMatchRound(roundIndex) {
    matchState.initialized = true;
    matchState.roundIndex = roundIndex % DATA.MATCH_SETS.length;
    matchState.selectedChar = null;
    matchState.solvedChars = new Set();
    matchState.mistakes = 0;

    const currentSet = DATA.MATCH_SETS[matchState.roundIndex];
    document.getElementById("match-round-badge").textContent = `第 ${matchState.roundIndex + 1} 關：${currentSet.title}`;
    document.getElementById("match-solved-count").textContent = "0";
    document.getElementById("match-total-count").textContent = currentSet.pairs.length;
    document.getElementById("match-mistakes").textContent = "0";
    document.getElementById("match-feedback").hidden = true;

    const leftChars = shuffle(currentSet.pairs);
    const rightWords = shuffle(currentSet.pairs);

    const leftEl = document.getElementById("match-left");
    const rightEl = document.getElementById("match-right");

    leftEl.innerHTML = leftChars
      .map(
        (p) => `
      <button class="match-tile char-tile" data-char="${escapeHtml(p.char)}" type="button">${escapeHtml(p.char)}</button>
    `
      )
      .join("");

    rightEl.innerHTML = rightWords
      .map(
        (p) => `
      <button class="match-tile word-tile" data-char="${escapeHtml(p.char)}" data-full="${escapeHtml(p.fullWord)}" type="button">${escapeHtml(p.pattern)}</button>
    `
      )
      .join("");

    leftEl.querySelectorAll(".match-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (matchState.solvedChars.has(btn.dataset.char)) return;
        leftEl.querySelectorAll(".match-tile").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        matchState.selectedChar = btn.dataset.char;
        speak(btn.dataset.char);
      });
    });

    rightEl.querySelectorAll(".match-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!matchState.selectedChar || matchState.solvedChars.has(btn.dataset.char)) return;
        const targetChar = btn.dataset.char;
        const leftBtn = leftEl.querySelector(`.match-tile[data-char="${CSS.escape(matchState.selectedChar)}"]`);

        if (matchState.selectedChar === targetChar) {
          matchState.solvedChars.add(targetChar);
          if (leftBtn) {
            leftBtn.classList.remove("selected");
            leftBtn.classList.add("matched");
            leftBtn.disabled = true;
          }
          btn.classList.add("matched");
          btn.textContent = btn.dataset.full;
          btn.disabled = true;
          matchState.selectedChar = null;

          document.getElementById("match-solved-count").textContent = matchState.solvedChars.size;
          playTone("correct");
          speak(btn.dataset.full);

          if (matchState.solvedChars.size === currentSet.pairs.length) {
            state.stars += 3;
            saveState();
            updateGlobalStats();
            playTone("win");
            const fb = document.getElementById("match-feedback");
            fb.hidden = false;
            fb.innerHTML = `🎉 太棒了！這一關全部配對成功，獲得 +3 ⭐！<br><button class="btn btn-primary" id="btn-match-continue" style="margin-top:10px;" type="button">挑戰下一關 →</button>`;
            document.getElementById("btn-match-continue").addEventListener("click", () => {
              initMatchRound(matchState.roundIndex + 1);
            });
          }
        } else {
          matchState.mistakes += 1;
          document.getElementById("match-mistakes").textContent = matchState.mistakes;
          btn.classList.add("error");
          if (leftBtn) leftBtn.classList.add("error");
          playTone("wrong");
          setTimeout(() => {
            btn.classList.remove("error");
            if (leftBtn) leftBtn.classList.remove("error", "selected");
            matchState.selectedChar = null;
          }, 420);
        }
      });
    });
  }

  document.getElementById("btn-match-next").addEventListener("click", () => {
    initMatchRound(matchState.roundIndex + 1);
  });

  // ==========================================
  // 5. 錯題複習本 (Notebook)
  // ==========================================
  function renderNotebook() {
    const listEl = document.getElementById("notebook-list");
    const practiceBtn = document.getElementById("btn-practice-notebook");
    const clearBtn = document.getElementById("btn-clear-notebook");

    const wrongQuestions = DATA.QUIZ_QUESTIONS.filter((q) => state.wrongIds.includes(q.id));
    practiceBtn.disabled = wrongQuestions.length === 0;
    clearBtn.disabled = wrongQuestions.length === 0;

    if (wrongQuestions.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-emoji">✨</div>
          <h3>太棒了！錯題本目前空空的！</h3>
          <p>你已經把所有題目都弄懂了，繼續去挑戰更多關卡收集星星吧！</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = wrongQuestions
      .map((q) => {
        const filledSentence = q.sentence.replace("___", `【${q.answer}】`);
        return `
        <article class="notebook-card">
          <div class="notebook-card-head">
            <span class="q-cat-tag">${escapeHtml(getCategoryName(q.category))}</span>
            <span class="notebook-answer">${escapeHtml(q.answer)}</span>
          </div>
          <p style="margin:4px 0;font-weight:700;">${escapeHtml(filledSentence)}</p>
          <p style="margin:0;font-size:0.88rem;color:var(--ink-muted);">${escapeHtml(q.explain)}</p>
          <div class="feedback-tip" style="margin:4px 0 0;">💡 ${escapeHtml(q.tip)}</div>
        </article>
      `;
      })
      .join("");
  }

  document.getElementById("btn-practice-notebook").addEventListener("click", () => {
    if (state.wrongIds.length === 0) return;
    switchView("quiz");
    startQuiz({ notebookMode: true });
  });

  document.getElementById("btn-clear-notebook").addEventListener("click", () => {
    if (state.wrongIds.length === 0) return;
    if (confirm("確定要清空所有錯題紀錄嗎？")) {
      state.wrongIds = [];
      saveState();
      updateGlobalStats();
      renderNotebook();
    }
  });

  // Init
  updateGlobalStats();
  renderQuizSetup();
})();
