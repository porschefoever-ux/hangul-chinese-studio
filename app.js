// 韓文漢字橋 — 真人韓語發音引擎（MP3 優先 + 本機 TTS API + Web Speech 備援）與互動學習

(function () {
  const STORAGE_KEY = "hangul_chinese_bridge_mastered_v1";
  const manifest = typeof AUDIO_MANIFEST !== "undefined" ? AUDIO_MANIFEST : {};

  const state = {
    slowSpeed: true,
    mastered: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")),
    consonantGroup: "all",
    hanjaCategory: "全部",
    hanjaSearch: "",
    activeRootIndex: 0,
    lastSpoken: { text: "안녕하세요", label: "安寧嗎 / 你好" },
    composer: {
      initial: "ㅎ",
      vowel: "ㅏ",
      final: "ㄴ"
    },
    quiz: {
      mode: "hanja-guess",
      questions: [],
      index: 0,
      score: 0,
      streak: 0,
      answered: false
    }
  };

  // --- Multi-tier Korean Audio Engine ---
  let currentAudio = null;
  let currentTriggerEl = null;
  let koVoice = null;
  let sequenceToken = 0;

  function loadSpeechVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    koVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ko") && /yuna|sora|google|apple/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ko")) ||
      null;
  }

  function setDockState(playing, text, label) {
    const dock = document.getElementById("audioDock");
    if (!dock) return;
    dock.classList.toggle("playing", playing);
    if (text) document.getElementById("dockKr").textContent = text;
    if (label) document.getElementById("dockLabel").textContent = label;
  }

  function stopAudio() {
    sequenceToken++;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (currentTriggerEl) {
      currentTriggerEl.classList.remove("speaking");
      currentTriggerEl = null;
    }
    setDockState(false);
  }

  function lookupAudioSrc(text) {
    if (!text) return null;
    const clean = text.trim();
    if (manifest[clean]) return manifest[clean];
    const stripped = clean.replace(/[?!.\s]+$/g, "");
    if (manifest[stripped]) return manifest[stripped];
    // If served via our optional local Python server, dynamically synthesize any Hangul combo!
    const host = window.location.hostname;
    if (window.location.protocol.startsWith("http") && (host === "127.0.0.1" || host === "localhost")) {
      return `/api/tts?text=${encodeURIComponent(stripped)}`;
    }
    return null;
  }

  function speakKorean(text, opts = {}) {
    if (!text) return Promise.resolve();
    const { triggerEl = null, label = "", rateOverride = null, keepSequence = false } = opts;

    if (!keepSequence) {
      stopAudio();
    } else {
      if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
      }
      if (currentTriggerEl) {
        currentTriggerEl.classList.remove("speaking");
        currentTriggerEl = null;
      }
    }

    const displayLabel = label || text;
    state.lastSpoken = { text, label: displayLabel };
    const rate = rateOverride !== null ? rateOverride : state.slowSpeed ? 0.78 : 1.0;

    if (triggerEl) {
      currentTriggerEl = triggerEl;
      triggerEl.classList.add("speaking");
    }
    setDockState(true, text, `${displayLabel}（${rate < 0.95 ? "慢速" : "正常"}）`);

    const src = lookupAudioSrc(text);
    if (src) {
      return new Promise((resolve) => {
        const audio = new Audio(src);
        audio.preload = "auto";
        audio.setAttribute("playsinline", "");
        audio.playbackRate = rate;
        if ("preservesPitch" in audio) audio.preservesPitch = true;
        currentAudio = audio;

        const finish = () => {
          if (currentTriggerEl === triggerEl && triggerEl) {
            triggerEl.classList.remove("speaking");
            currentTriggerEl = null;
          }
          if (currentAudio === audio) {
            currentAudio = null;
            setDockState(false);
          }
          resolve();
        };

        audio.addEventListener("ended", finish);
        audio.addEventListener("error", () => {
          // Graceful fallback to browser speech synthesis if MP3 unavailable
          speakWithWebSpeech(text, rate, triggerEl).then(resolve);
        });

        audio.play().catch(() => {
          speakWithWebSpeech(text, rate, triggerEl).then(resolve);
        });
      });
    }

    return speakWithWebSpeech(text, rate, triggerEl);
  }

  function speakWithWebSpeech(text, rate, triggerEl) {
    return new Promise((resolve) => {
      if (!("speechSynthesis" in window)) {
        if (triggerEl) triggerEl.classList.remove("speaking");
        setDockState(false);
        resolve();
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ko-KR";
      if (koVoice) utter.voice = koVoice;
      utter.rate = rate;
      const done = () => {
        if (triggerEl) triggerEl.classList.remove("speaking");
        setDockState(false);
        resolve();
      };
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
    });
  }

  async function playSequence(items) {
    stopAudio();
    const myToken = ++sequenceToken;
    for (const item of items) {
      if (myToken !== sequenceToken) return;
      await speakKorean(item.text, {
        triggerEl: item.el || null,
        label: item.label || item.text,
        rateOverride: item.rate ?? null,
        keepSequence: true
      });
      if (myToken !== sequenceToken) return;
      await new Promise((r) => setTimeout(r, item.pause ?? 260));
    }
    setDockState(false);
  }

  // --- Mastery Persistence ---
  function saveMastered() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.mastered]));
    updateMasteredCounter();
  }

  function toggleMastered(id, cardEl) {
    if (state.mastered.has(id)) {
      state.mastered.delete(id);
      cardEl.classList.remove("mastered");
    } else {
      state.mastered.add(id);
      cardEl.classList.add("mastered");
    }
    saveMastered();
  }

  function updateMasteredCounter() {
    const total =
      HANGUL_DATA.basicVowels.length +
      HANGUL_DATA.yVowels.length +
      HANGUL_DATA.consonants.length +
      HANGUL_DATA.hanjaWords.length +
      HANGUL_DATA.mnemonicWords.length;
    const count = state.mastered.size;
    document.getElementById("masteredCount").textContent = count;
    document.getElementById("totalCardsCount").textContent = total;
    const pct = total > 0 ? Math.min(100, Math.round((count / total) * 100)) : 0;
    const bar = document.getElementById("masteryBarFill");
    if (bar) bar.style.width = `${pct}%`;
  }

  // --- Speed Sync ---
  function syncSpeedUI() {
    const label = state.slowSpeed ? "慢速 0.78x" : "正常 1.0x";
    document.getElementById("speedLabel").textContent = label;
    document.getElementById("dockSpeed").textContent = state.slowSpeed ? "0.78x" : "1.0x";
  }

  // --- Render Letter Cards ---
  function createLetterCard(item, kind) {
    const card = document.createElement("article");
    card.className = "letter-card" + (state.mastered.has(item.id) ? " mastered" : "");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    if (item.group) card.dataset.group = item.group;
    if (kind) card.dataset.kind = kind;

    const tagClass = item.aspirated ? "mini-tag aspirated" : "mini-tag";
    card.innerHTML = `
      <div class="letter-top">
        <div class="letter-glyph-wrap">
          <span class="letter-glyph">${item.glyph}</span>
          <span class="card-play-btn" aria-hidden="true">🔊</span>
        </div>
        <div class="letter-meta">
          <span class="${tagClass}">${item.tag}</span>
          <button class="master-btn" type="button" title="標記為已學會" aria-label="標記 ${item.glyph} 為已學會">✓</button>
        </div>
      </div>
      <div class="letter-sound">
        <span class="zh-anchor">${item.zh}</span>
        <span class="rom-anchor">${item.rom}</span>
      </div>
      <p class="mnemonic-text">${item.mnemonic}</p>
      <div class="example-mini" title="點擊聽例詞發音">
        <span>例：${item.example}</span>
        <span>🔊</span>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".master-btn")) {
        e.stopPropagation();
        toggleMastered(item.id, card);
        return;
      }
      if (e.target.closest(".example-mini") && item.exampleSpeak) {
        speakKorean(item.exampleSpeak, { triggerEl: card, label: item.example });
        return;
      }
      speakKorean(item.speak, { triggerEl: card, label: `${item.glyph} · ${item.zh}` });
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        speakKorean(item.speak, { triggerEl: card, label: `${item.glyph} · ${item.zh}` });
      }
    });

    return card;
  }

  function renderLetters() {
    const basicGrid = document.getElementById("basicVowelsGrid");
    const yGrid = document.getElementById("yVowelsGrid");
    const compGrid = document.getElementById("compoundVowelsGrid");
    const dblGrid = document.getElementById("doubleConsonantsGrid");

    basicGrid.innerHTML = "";
    HANGUL_DATA.basicVowels.forEach((v) => basicGrid.appendChild(createLetterCard(v, "vowel")));

    yGrid.innerHTML = "";
    HANGUL_DATA.yVowels.forEach((v) => yGrid.appendChild(createLetterCard(v, "vowel")));

    compGrid.innerHTML = "";
    HANGUL_DATA.compoundVowels.forEach((v) => compGrid.appendChild(createLetterCard(v, "vowel")));

    dblGrid.innerHTML = "";
    HANGUL_DATA.doubleConsonants.forEach((c) => dblGrid.appendChild(createLetterCard(c, "consonant")));

    renderConsonants();
  }

  function renderConsonants() {
    const grid = document.getElementById("consonantsGrid");
    grid.innerHTML = "";
    const filtered =
      state.consonantGroup === "all"
        ? HANGUL_DATA.consonants
        : HANGUL_DATA.consonants.filter((c) => c.group === state.consonantGroup);
    filtered.forEach((c) => grid.appendChild(createLetterCard(c, "consonant")));
  }

  // --- Stage 4: Syllable Composer & Blueprint ---
  const HORIZONTAL_VOWELS = new Set(["ㅗ", "ㅛ", "ㅜ", "ㅠ", "ㅡ"]);

  function composeHangul(L, V, T) {
    const c = HANGUL_DATA.composer;
    const li = c.choseong.indexOf(L);
    const vi = c.jungseong.indexOf(V);
    const ti = c.jongseong.indexOf(T);
    if (li < 0 || vi < 0 || ti < 0) return "";
    return String.fromCharCode(0xac00 + (li * 21 + vi) * 28 + ti);
  }

  function decomposeHangul(char) {
    const code = char.charCodeAt(0) - 0xac00;
    if (code < 0 || code > 11171) return null;
    const c = HANGUL_DATA.composer;
    const ti = code % 28;
    const vi = ((code - ti) / 28) % 21;
    const li = Math.floor((code - ti) / 28 / 21);
    return {
      initial: c.choseong[li],
      vowel: c.jungseong[vi],
      final: c.jongseong[ti]
    };
  }

  function renderBlueprint(initial, vowel, final) {
    const bp = document.getElementById("liveBlueprint");
    const isHoriz = HORIZONTAL_VOWELS.has(vowel);
    let layoutClass = "";
    if (!final) {
      layoutClass = isHoriz ? "layout-tb" : "layout-lr";
    } else {
      layoutClass = isHoriz ? "layout-tbb" : "layout-lrb";
    }
    bp.className = `live-blueprint ${layoutClass}`;
    bp.innerHTML = `
      <span class="bp-cell part-c">${initial}</span>
      <span class="bp-cell part-v">${vowel}</span>
      ${final ? `<span class="bp-cell part-f bp-f">${final}</span>` : ""}
    `;
  }

  function renderComposerPickers() {
    const c = HANGUL_DATA.composer;
    const pInit = document.getElementById("pickerInitial");
    const pVow = document.getElementById("pickerVowel");
    const pFin = document.getElementById("pickerFinal");

    pInit.innerHTML = "";
    c.pickInitials.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pick-btn" + (state.composer.initial === item.ch ? " selected" : "");
      btn.innerHTML = `<strong>${item.ch}</strong><small>${item.hint}</small>`;
      btn.addEventListener("click", () => {
        state.composer.initial = item.ch;
        renderComposerPickers();
        updateComposedDisplay(true);
      });
      pInit.appendChild(btn);
    });

    pVow.innerHTML = "";
    c.pickVowels.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pick-btn" + (state.composer.vowel === item.ch ? " selected" : "");
      btn.innerHTML = `<strong>${item.ch}</strong><small>${item.hint}</small>`;
      btn.addEventListener("click", () => {
        state.composer.vowel = item.ch;
        renderComposerPickers();
        updateComposedDisplay(true);
      });
      pVow.appendChild(btn);
    });

    pFin.innerHTML = "";
    c.pickFinals.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pick-btn" + (state.composer.final === item.ch ? " selected" : "");
      btn.innerHTML = `<strong>${item.label}</strong><small>${item.hint}</small>`;
      btn.addEventListener("click", () => {
        state.composer.final = item.ch;
        renderComposerPickers();
        updateComposedDisplay(true);
      });
      pFin.appendChild(btn);
    });
  }

  function updateComposedDisplay(autoSpeak) {
    const { initial, vowel, final } = state.composer;
    const c = HANGUL_DATA.composer;
    const char = composeHangul(initial, vowel, final);

    const initObj = c.pickInitials.find((x) => x.ch === initial) || { rom: "", zh: "" };
    const vowObj = c.pickVowels.find((x) => x.ch === vowel) || { rom: "", zh: "" };
    const finObj = c.pickFinals.find((x) => x.ch === final) || { rom: "", zh: "" };

    document.getElementById("composedChar").textContent = char;
    document.getElementById("composedFormula").textContent = final
      ? `${initial} + ${vowel} + ${final}`
      : `${initial} + ${vowel}`;

    const rom = `${initObj.rom}${vowObj.rom}${finObj.rom}`;
    const zhApprox = `${initObj.zh}${vowObj.zh}${finObj.zh ? " + " + finObj.zh : ""}`;
    document.getElementById("composedRom").textContent = rom;
    document.getElementById("composedZh").textContent = zhApprox;
    renderBlueprint(initial, vowel, final);

    const noteEl = document.getElementById("composedHanjaNote");
    if (c.hanjaDict[char]) {
      noteEl.textContent = `✨ 漢字線索：${c.hanjaDict[char]}`;
    } else {
      noteEl.textContent = "💡 試試按上方的「漢字試拼」，聽聽中文漢字在韓文怎麼拼！";
    }

    if (autoSpeak) {
      const btn = document.getElementById("composedCharBtn");
      speakKorean(char, { triggerEl: btn, label: `${char} (${rom})` });
    }
  }

  function renderBatchim() {
    const grid = document.getElementById("batchimGrid");
    grid.innerHTML = "";
    HANGUL_DATA.batchimRules.forEach((b) => {
      const card = document.createElement("article");
      card.className = "batchim-card";
      // Parse individual examples like "안 (安)、한 (韓)、산 (山)"
      const parts = b.example.split("、").map((s) => s.trim());
      const chipsHtml = parts
        .map((p) => {
          const kr = p.split(/\s+/)[0];
          return `<button type="button" class="batchim-chip" data-kr="${kr}" data-label="${p}">🔊 ${p}</button>`;
        })
        .join("");

      card.innerHTML = `
        <div class="batchim-head">
          <span class="batchim-rep">${b.rep}</span>
          <span class="batchim-sound">${b.sound}</span>
        </div>
        <p class="batchim-tip">${b.tip}</p>
        <div class="batchim-chips">${chipsHtml}</div>
      `;

      card.querySelectorAll(".batchim-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          speakKorean(chip.dataset.kr, { triggerEl: chip, label: chip.dataset.label });
        });
      });

      grid.appendChild(card);
    });
  }

  // --- Stage 5: Hanja Words (with per-syllable audio chips), Root Trees, Mnemonic Words ---
  function renderHanjaCategories() {
    const cats = ["全部", ...new Set(HANGUL_DATA.hanjaWords.map((w) => w.cat))];
    const container = document.getElementById("hanjaCatFilter");
    container.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (state.hanjaCategory === cat ? " active" : "");
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        state.hanjaCategory = cat;
        renderHanjaCategories();
        renderHanjaWords();
      });
      container.appendChild(btn);
    });
  }

  function renderHanjaWords() {
    const grid = document.getElementById("hanjaWordGrid");
    grid.innerHTML = "";
    const q = state.hanjaSearch.trim().toLowerCase();

    const list = HANGUL_DATA.hanjaWords.filter((w) => {
      const matchCat = state.hanjaCategory === "全部" || w.cat === state.hanjaCategory;
      const matchQ =
        !q ||
        w.kr.includes(q) ||
        w.hanja.includes(q) ||
        w.zhMeaning.includes(q) ||
        w.pron.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (list.length === 0) {
      grid.innerHTML = `<p class="mini-desc">找不到符合「${state.hanjaSearch}」的漢字詞，換個關鍵字試試！</p>`;
      return;
    }

    list.forEach((w) => {
      const card = document.createElement("article");
      card.className = "word-card" + (state.mastered.has(w.id) ? " mastered" : "");

      const krChars = [...w.kr];
      const hanjaChars = [...w.hanja];
      const chipsHtml =
        krChars.length === hanjaChars.length
          ? `<div class="syl-chips">
              ${krChars
                .map(
                  (ch, i) =>
                    `<button type="button" class="syl-chip" data-syl="${ch}" data-hj="${hanjaChars[i]}" title="單獨聽「${ch}」的發音"><b>${ch}</b><span>${hanjaChars[i]}</span></button>`
                )
                .join("")}
            </div>`
          : "";

      card.innerHTML = `
        <div class="word-top">
          <div>
            <div class="word-kr-row">
              <div class="word-kr">${w.kr}</div>
              <span class="card-play-btn" aria-hidden="true">🔊</span>
            </div>
            <div class="word-pron">${w.pron}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="word-hanja">${w.hanja}</span>
            <button class="master-btn" type="button" title="標記為已記住">✓</button>
          </div>
        </div>
        ${chipsHtml}
        <div class="word-meaning">${w.zhMeaning}</div>
        <div class="reveal-hint">👆 點卡片聽發音並揭曉中文</div>
        <div class="word-breakdown">${w.breakdown}</div>
      `;

      card.addEventListener("click", (e) => {
        if (e.target.closest(".master-btn")) {
          e.stopPropagation();
          toggleMastered(w.id, card);
          return;
        }
        const chip = e.target.closest(".syl-chip");
        if (chip) {
          e.stopPropagation();
          speakKorean(chip.dataset.syl, {
            triggerEl: chip,
            label: `${chip.dataset.syl} ＝ ${chip.dataset.hj}`
          });
          return;
        }
        if (document.body.classList.contains("mask-active")) {
          card.classList.toggle("revealed");
        }
        speakKorean(w.kr, { triggerEl: card, label: `${w.hanja} · ${w.zhMeaning}` });
      });

      grid.appendChild(card);
    });
  }

  function renderRootTrees() {
    const selector = document.getElementById("rootSelector");
    const display = document.getElementById("rootDisplay");

    selector.innerHTML = "";
    HANGUL_DATA.hanjaRoots.forEach((r, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "root-btn" + (idx === state.activeRootIndex ? " active" : "");
      btn.innerHTML = `<strong>${r.hanja}</strong><span>${r.kr}</span>`;
      btn.addEventListener("click", () => {
        state.activeRootIndex = idx;
        renderRootTrees();
        speakKorean(r.kr, { label: `核心漢字：${r.hanja} ＝ ${r.kr}` });
      });
      selector.appendChild(btn);
    });

    const active = HANGUL_DATA.hanjaRoots[state.activeRootIndex];
    display.innerHTML = `
      <div class="root-hero">
        <div class="root-orb" title="點擊聽核心字發音">
          <strong>${active.hanja}</strong>
          <span>🔊 ${active.kr}</span>
        </div>
        <div>
          <h3 style="margin:0 0 4px;">核心字根：${active.hanja} ＝ ${active.kr} <small style="color:var(--ink-muted);font-weight:500;">${active.pron}</small></h3>
          <p style="margin:0;color:var(--ink-muted);font-size:14px;">${active.tip}</p>
        </div>
      </div>
      <div class="root-branches">
        ${active.words
          .map(
            (w) => `
          <div class="branch-card" data-speak="${w.kr}" data-label="${w.hanja} (${w.meaning})">
            <div class="branch-kr">${w.kr}</div>
            <div class="branch-hanja">${w.hanja} · ${w.meaning}</div>
            <div class="branch-sub">🔊 ${w.pron}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    display.querySelector(".root-orb").addEventListener("click", (e) =>
      speakKorean(active.kr, { triggerEl: e.currentTarget, label: `${active.hanja} ＝ ${active.kr}` })
    );
    display.querySelectorAll(".branch-card").forEach((el) => {
      el.addEventListener("click", () =>
        speakKorean(el.dataset.speak, { triggerEl: el, label: el.dataset.label })
      );
    });
  }

  function renderMnemonicWords() {
    const grid = document.getElementById("mnemonicWordGrid");
    grid.innerHTML = "";
    HANGUL_DATA.mnemonicWords.forEach((w) => {
      const card = document.createElement("article");
      card.className = "word-card" + (state.mastered.has(w.id) ? " mastered" : "");
      card.innerHTML = `
        <div class="word-top">
          <div>
            <div class="word-kr-row">
              <div class="word-kr">${w.kr}</div>
              <span class="card-play-btn" aria-hidden="true">🔊</span>
            </div>
            <div class="word-pron">${w.pron}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="word-mnemonic-badge">${w.mnemonic}</span>
            <button class="master-btn" type="button" title="標記為已記住">✓</button>
          </div>
        </div>
        <div class="word-meaning">${w.meaning}</div>
        <div class="reveal-hint">👆 點卡片聽發音並揭曉中文</div>
        <div class="word-breakdown">${w.note}</div>
      `;
      card.addEventListener("click", (e) => {
        if (e.target.closest(".master-btn")) {
          e.stopPropagation();
          toggleMastered(w.id, card);
          return;
        }
        if (document.body.classList.contains("mask-active")) {
          card.classList.toggle("revealed");
        }
        speakKorean(w.kr, { triggerEl: card, label: `${w.mnemonic} · ${w.meaning}` });
      });
      grid.appendChild(card);
    });
  }

  // --- Stage 6: Interactive Quiz ---
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(mode) {
    state.quiz.mode = mode;
    state.quiz.index = 0;
    state.quiz.score = 0;
    state.quiz.streak = 0;
    state.quiz.answered = false;

    const QUESTIONS_COUNT = 6;
    if (mode === "hanja-guess") {
      const pool = shuffle(HANGUL_DATA.hanjaWords).slice(0, QUESTIONS_COUNT);
      state.quiz.questions = pool.map((target) => {
        const distractors = shuffle(HANGUL_DATA.hanjaWords.filter((w) => w.id !== target.id)).slice(0, 3);
        return {
          speak: target.kr,
          display: target.kr,
          sub: "聽發音並拼拼看，這個詞對應哪個中文漢字詞？",
          answer: `${target.hanja}（${target.zhMeaning}）`,
          explain: `${target.kr} ＝ ${target.hanja}（${target.pron}）· ${target.breakdown}`,
          options: shuffle([target, ...distractors]).map((w) => `${w.hanja}（${w.zhMeaning}）`)
        };
      });
    } else if (mode === "listen-letter") {
      const allLetters = [...HANGUL_DATA.basicVowels, ...HANGUL_DATA.yVowels, ...HANGUL_DATA.consonants];
      const pool = shuffle(allLetters).slice(0, QUESTIONS_COUNT);
      state.quiz.questions = pool.map((target) => {
        const distractors = shuffle(allLetters.filter((l) => l.id !== target.id && l.speak !== target.speak)).slice(0, 3);
        return {
          speak: target.speak,
          display: "🎧 聽音辨字",
          sub: "按下播放鈕，選出聽到的韓文字母！",
          answer: `${target.glyph} (${target.zh})`,
          explain: `正確答案是 ${target.glyph}（${target.zh} / ${target.rom}）：${target.mnemonic}`,
          options: shuffle([target, ...distractors]).map((l) => `${l.glyph} (${l.zh})`)
        };
      });
    } else {
      const pool = shuffle(HANGUL_DATA.mnemonicWords).slice(0, QUESTIONS_COUNT);
      state.quiz.questions = pool.map((target) => {
        const distractors = shuffle(HANGUL_DATA.mnemonicWords.filter((w) => w.id !== target.id)).slice(0, 3);
        return {
          speak: target.kr,
          display: target.kr,
          sub: "點發音聽聽看，這句高頻口語是什麼意思？",
          answer: target.meaning,
          explain: `${target.kr}（諧音：${target.mnemonic}）＝ ${target.meaning}。${target.note}`,
          options: shuffle([target, ...distractors]).map((w) => w.meaning)
        };
      });
    }

    renderQuizQuestion(false);
  }

  function renderQuizQuestion(autoPlay) {
    const qState = state.quiz;
    const stage = document.getElementById("quizStage");
    const prog = document.getElementById("quizProgress");
    const scoreEl = document.getElementById("quizScore");
    const streakEl = document.getElementById("quizStreak");
    const barFill = document.getElementById("quizBarFill");

    scoreEl.textContent = `得分：${qState.score} / ${qState.questions.length}`;
    streakEl.textContent = qState.streak >= 2 ? `🔥 連對 ${qState.streak} 題` : "";
    barFill.style.width = `${Math.round((qState.index / qState.questions.length) * 100)}%`;

    if (qState.index >= qState.questions.length) {
      prog.textContent = "測驗完成！";
      barFill.style.width = "100%";
      const pct = Math.round((qState.score / qState.questions.length) * 100);
      const cheer =
        pct >= 80
          ? "太厲害了！你已經成功打通「中文 → 韓文」的聽讀開關！"
          : pct >= 50
          ? "表現很棒！再多點幾張卡片聽聽發音，馬上就能全對！"
          : "剛開始很正常！回上方母音、子音多聽幾次，再回來秒殺它～";

      stage.innerHTML = `
        <div style="text-align:center;padding:24px 0;">
          <div style="font-size:52px;font-weight:900;color:var(--celadon);">${qState.score} / ${qState.questions.length}</div>
          <p style="font-size:16px;margin:10px 0 24px;color:var(--ink-muted);">${cheer}</p>
          <button id="restartQuiz" class="btn btn-primary" type="button">再挑戰一回合（重新隨機抽題）</button>
        </div>
      `;
      document.getElementById("restartQuiz").addEventListener("click", () => startQuiz(qState.mode));
      return;
    }

    const q = qState.questions[qState.index];
    qState.answered = false;
    prog.textContent = `第 ${qState.index + 1} / ${qState.questions.length} 題`;

    const keys = ["A", "B", "C", "D"];
    stage.innerHTML = `
      <div class="quiz-prompt">
        <div class="quiz-kr-big">${q.display}</div>
        <div style="margin-bottom:12px;">
          <button id="quizSpeakBtn" class="speak-chip" type="button">🔊 播放韓語發音</button>
        </div>
        <div style="font-size:14px;color:var(--ink-muted);">${q.sub}</div>
      </div>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, i) =>
              `<button class="quiz-opt" type="button" data-opt="${opt}"><span class="opt-key">${keys[i]}</span><span>${opt}</span></button>`
          )
          .join("")}
      </div>
      <div id="quizFeedbackArea"></div>
    `;

    const speakBtn = document.getElementById("quizSpeakBtn");
    speakBtn.addEventListener("click", () => speakKorean(q.speak, { triggerEl: speakBtn, label: "測驗題目發音" }));
    if (autoPlay) {
      speakKorean(q.speak, { triggerEl: speakBtn, label: "測驗題目發音" });
    }

    stage.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (qState.answered) return;
        qState.answered = true;
        const chosen = btn.dataset.opt;
        const isCorrect = chosen === q.answer;
        if (isCorrect) {
          qState.score += 1;
          qState.streak += 1;
        } else {
          qState.streak = 0;
        }

        stage.querySelectorAll(".quiz-opt").forEach((b) => {
          b.disabled = true;
          if (b.dataset.opt === q.answer) b.classList.add("correct");
          else if (b === btn && !isCorrect) b.classList.add("wrong");
        });

        scoreEl.textContent = `得分：${qState.score} / ${qState.questions.length}`;
        streakEl.textContent = qState.streak >= 2 ? `🔥 連對 ${qState.streak} 題` : "";
        speakKorean(q.speak, { label: q.answer });

        document.getElementById("quizFeedbackArea").innerHTML = `
          <div class="quiz-feedback">
            <div>
              <strong>${isCorrect ? "✅ 答對了！" : "❌ 差一點！"}</strong> ${q.explain}
            </div>
            <button id="nextQuestionBtn" class="btn btn-primary" type="button">
              ${qState.index + 1 < qState.questions.length ? "下一題 →" : "看成績結果"}
            </button>
          </div>
        `;
        document.getElementById("nextQuestionBtn").addEventListener("click", () => {
          qState.index += 1;
          renderQuizQuestion(true);
        });
      });
    });
  }

  // --- Wire Global Controls ---
  function initEvents() {
    // Speed toggles (topbar + floating dock synced)
    const toggleSpeed = () => {
      state.slowSpeed = !state.slowSpeed;
      syncSpeedUI();
    };
    document.getElementById("speedToggle").addEventListener("click", toggleSpeed);
    document.getElementById("dockSpeed").addEventListener("click", toggleSpeed);
    document.getElementById("dockReplay").addEventListener("click", () => {
      speakKorean(state.lastSpoken.text, { label: state.lastSpoken.label });
    });

    // Hero guided sequence demo: 안 -> 녕 -> 안녕하세요
    document.getElementById("heroSequenceBtn").addEventListener("click", () => {
      playSequence([
        { text: "안", el: document.getElementById("heroTile1"), label: "안 ＝ 安 (an)", rate: 0.78, pause: 320 },
        { text: "녕", el: document.getElementById("heroTile2"), label: "녕 ＝ 寧 (nyeong)", rate: 0.78, pause: 360 },
        { text: "안녕", label: "안녕 ＝ 安寧（嗨 / 掰掰）", rate: 0.82, pause: 340 },
        { text: "안녕하세요", label: "안녕하세요 ＝ 您安寧嗎（你好）", rate: 0.92, pause: 100 }
      ]);
    });

    // Play all 6 basic vowels sequentially
    document.getElementById("playAllBasicVowels").addEventListener("click", () => {
      const compassBtns = [...document.querySelectorAll(".compass-item")];
      playSequence(
        compassBtns.map((btn) => ({
          text: btn.dataset.speak,
          el: btn,
          label: btn.dataset.label,
          pause: 360
        }))
      );
    });

    // Static elements with data-speak
    document.querySelectorAll("[data-speak]").forEach((el) => {
      el.addEventListener("click", () => {
        speakKorean(el.dataset.speak, { triggerEl: el, label: el.dataset.label || el.dataset.speak });
      });
    });

    // Consonant family filter
    document.getElementById("consonantFilter").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      state.consonantGroup = btn.dataset.group;
      document.querySelectorAll("#consonantFilter .filter-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderConsonants();
    });

    // Composer presets & actions
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parts = decomposeHangul(btn.dataset.preset);
        if (!parts) return;
        state.composer = parts;
        renderComposerPickers();
        updateComposedDisplay(true);
      });
    });

    const speakComposedNow = () => {
      const ch = document.getElementById("composedChar").textContent;
      const rom = document.getElementById("composedRom").textContent;
      speakKorean(ch, { triggerEl: document.getElementById("composedCharBtn"), label: `${ch} (${rom})` });
    };
    document.getElementById("speakComposed").addEventListener("click", speakComposedNow);
    document.getElementById("composedCharBtn").addEventListener("click", speakComposedNow);

    document.getElementById("speakSlowThenFast").addEventListener("click", () => {
      const ch = document.getElementById("composedChar").textContent;
      const rom = document.getElementById("composedRom").textContent;
      const el = document.getElementById("composedCharBtn");
      playSequence([
        { text: ch, el, label: `${ch} (${rom}) 慢速`, rate: 0.68, pause: 380 },
        { text: ch, el, label: `${ch} (${rom}) 正常`, rate: 1.0, pause: 100 }
      ]);
    });

    document.getElementById("randomComposed").addEventListener("click", () => {
      const c = HANGUL_DATA.composer;
      state.composer.initial = c.pickInitials[Math.floor(Math.random() * c.pickInitials.length)].ch;
      state.composer.vowel = c.pickVowels[Math.floor(Math.random() * c.pickVowels.length)].ch;
      state.composer.final = c.pickFinals[Math.floor(Math.random() * c.pickFinals.length)].ch;
      renderComposerPickers();
      updateComposedDisplay(true);
    });

    // Stage 5 tabs
    document.querySelectorAll(".bridge-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".bridge-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
      });
    });

    // Self-test mask toggle
    document.getElementById("selfTestMask").addEventListener("change", (e) => {
      document.body.classList.toggle("mask-active", e.target.checked);
      document.querySelectorAll(".word-card.revealed").forEach((c) => c.classList.remove("revealed"));
    });

    // Hanja search
    document.getElementById("hanjaSearch").addEventListener("input", (e) => {
      state.hanjaSearch = e.target.value;
      renderHanjaWords();
    });

    // Quiz modes
    document.querySelectorAll(".quiz-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".quiz-mode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        startQuiz(btn.dataset.mode);
        if (btn.dataset.mode === "listen-letter") {
          const q = state.quiz.questions[0];
          if (q) speakKorean(q.speak, { label: "測驗題目發音" });
        }
      });
    });

    // Active section highlight in top nav
    const sections = document.querySelectorAll("section[id^='stage-']");
    const navPills = document.querySelectorAll(".nav-pill");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const stageNum = entry.target.id.replace("stage-", "");
              navPills.forEach((p) => p.classList.toggle("active", p.dataset.stage === stageNum));
            }
          });
        },
        { rootMargin: "-28% 0px -60% 0px" }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  // --- Boot ---
  function init() {
    loadSpeechVoices();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = loadSpeechVoices;
    }

    const badge = document.getElementById("audioEngineBadge");
    const clipCount = Object.keys(manifest).length;
    if (badge && clipCount > 0) {
      badge.textContent = `🎙️ 內建 ${clipCount} 支韓語母語人聲音檔`;
    }

    syncSpeedUI();
    renderLetters();
    renderComposerPickers();
    updateComposedDisplay(false);
    renderBatchim();
    renderHanjaCategories();
    renderHanjaWords();
    renderRootTrees();
    renderMnemonicWords();
    updateMasteredCounter();
    initEvents();
    startQuiz("hanja-guess");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
