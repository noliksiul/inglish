const DEFAULT_STATE = {
  lvlIdx: 0,
  unitIdx: 0,
  tab: "lesson",
  showBaseLevels: true,
  freeMode: false,
  xp: 0,
  streak: 1,
  lastDay: new Date().toISOString().slice(0,10),
  completedUnits: [],
  unitProgress: {},
  perfectDictations: 0,
  scenesPlayed: 0,
  reviewQueue: [],
  notes: "",
  apiKey: "",
  dictIdx: 0,
  dictScore: 0,
  dictHistory: [],
  dictWords: [],
  aiExams: {}
};

const STORAGE_KEY = "arena_v9_state";
let state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem("arena_v6_state") || "{}"));
if (!Array.isArray(state.reviewQueue)) state.reviewQueue = [];
if (!state.unitProgress || typeof state.unitProgress !== "object") state.unitProgress = {};
if (!state.aiExams || typeof state.aiExams !== "object") state.aiExams = {};
if (!LEVELS[state.lvlIdx]) state.lvlIdx = 0;
if (!LEVELS[state.lvlIdx].units[state.unitIdx]) state.unitIdx = 0;


const COGNITIVE_ANCHORS = [
  { trap: "ready vs. already", rule: "Ready = listo (Ready to go!). Already = ya (I'm already ready).", example: "I'm ready to eat, and I've already finished my coffee." },
  { trap: "step by step (no 'best by')", rule: "Paso a paso se dice 'step by step'.", example: "We will master English step by step." },
  { trap: "want to eat (no 'wanna eating')", rule: "Después de want/wanna va verbo base, nunca -ing.", example: "Do you want to eat? — Yes, I'm down to eat." },
  { trap: "for vs. since", rule: "For = duración (3 years). Since = inicio (2024).", example: "I have lived here for years, since May." }
];

const ROLEPLAY_BY_LEVEL = {
  A1: {
    host: "mia",
    question: "Do you want to eat now, or do you prefer coffee first?",
    questionEs: "Du iu uont tu it náu, or du iu pri-fér kó-fi ferst?",
    exampleReply: "I want to eat now, and I'm ready to go.",
    chips: ["I want to eat", "Ready to go!", "Coffee first, please", "I usually eat at two"],
    rebuttal: "Great! Step by step, you are already sounding natural."
  },
  A2: {
    host: "oliver",
    question: "What did you do yesterday, and what are you going to do tomorrow?",
    questionEs: "Uat did iu du yes-ter-déi, and uat ar iu góu-ing tu du tu-mó-rou?",
    exampleReply: "Yesterday I worked at home, and tomorrow I'm going to visit my family.",
    chips: ["Yesterday I...", "I didn't go out", "I'm going to...", "It might rain"],
    rebuttal: "Nice! Remember: after 'didn't', always keep the base verb."
  },
  B1: {
    host: "mia",
    question: "Should people work from home or in the office? Give one reason.",
    questionEs: "Shud pí-pol uérk from jóum or in di ó-fis? Guiv uan rí-son.",
    exampleReply: "If we have a hybrid schedule, we can save commute time and still collaborate.",
    chips: ["If we...", "Unless...", "You ought to...", "I have worked..."],
    rebuttal: "Good point. What if a teammate needs urgent feedback?"
  },
  B2: {
    host: "oliver",
    question: "Defend your stance: Is AI helpful for language learners, or does it create false confidence?",
    questionEs: "Di-fénd yor stans: Is Ei-Ai jélp-ful for lán-guich lér-ners?",
    exampleReply: "Whereas AI is great for instant drills, real conversation is still essential for fluency.",
    chips: ["Whereas AI...", "Despite that...", "I would have...", "Nevertheless,"],
    rebuttal: "Counterpoint: if someone only chats with AI, how do they handle interruptions?"
  },
  C1: {
    host: "mia",
    question: "Debate: Should strict deadlines override creative quality? Use inversion or emphasis.",
    questionEs: "Di-béit: Shud stríkt déd-lains óu-ver-ráid kri-éi-tiv kuó-li-ti?",
    exampleReply: "Not only do rigid deadlines rush drafts, but they also undermine long-term quality.",
    chips: ["Not only do...", "What matters most is...", "Having reviewed...", "Put up with"],
    rebuttal: "Pushback: without benchmarks, projects drift indefinitely. How do you reconcile both?"
  }
};

const REQUIRED_STEPS = ["lesson", "scenes", "dictation", "writing", "speaking", "verbs", "exam"];
const STEP_LABELS = {
  lesson: "Unidad y vocabulario",
  scenes: "Videodiálogo",
  dictation: "Dictado (10)",
  writing: "Redacción",
  speaking: "Hablar",
  verbs: "50 Verbos",
  exam: "Examen Cambridge"
};

(function checkStreak() {
  const today = new Date().toISOString().slice(0,10);
  if (state.lastDay !== today) {
    const prev = new Date(state.lastDay + "T00:00:00");
    const curr = new Date(today + "T00:00:00");
    const diff = Math.round((curr - prev) / 86400000);
    state.streak = (diff === 1) ? state.streak + 1 : 1;
    state.lastDay = today;
    saveState();
  }
})();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderHeader();
}

function addXp(n) {
  state.xp += n;
  saveState();
}

function currentLevel() {
  return LEVELS[state.lvlIdx] || LEVELS[0];
}

function currentUnit() {
  const lvl = currentLevel();
  return lvl.units[state.unitIdx] || lvl.units[0];
}

function getAllUnitsFlat() {
  const out = [];
  LEVELS.forEach((lvl, li) => {
    lvl.units.forEach((u, ui) => out.push({ li, ui, lvl, unit: u }));
  });
  return out;
}

function getUnitSteps(uid) {
  const cur = state.unitProgress[uid] || {};
  return Object.assign({
    lesson: false,
    scenes: false,
    dictation: false,
    writing: false,
    speaking: false,
    verbs: false,
    exam: false
  }, cur);
}

function markStepDone(step, uid = currentUnit().id) {
  if (!REQUIRED_STEPS.includes(step)) return;
  const steps = getUnitSteps(uid);
  if (!steps[step]) {
    steps[step] = true;
    state.unitProgress[uid] = steps;
    addXp(15);
  }
  if (REQUIRED_STEPS.every(k => steps[k])) {
    markUnitDone(uid);
  } else {
    saveState();
  }
}

function isUnitUnlocked(li, ui) {
  if (state.freeMode) return true;
  if (li === 0 && ui === 0) return true;
  const flat = getAllUnitsFlat();
  const targetIdx = flat.findIndex(x => x.li === li && x.ui === ui);
  if (targetIdx <= 0) return true;
  const prev = flat[targetIdx - 1];
  return state.completedUnits.includes(prev.unit.id);
}

function coreCompletedCount() {
  const flat = getAllUnitsFlat();
  return flat.filter(x => state.completedUnits.includes(x.unit.id)).length;
}

function markUnitDone(uid) {
  if (!state.completedUnits.includes(uid)) {
    state.completedUnits.push(uid);
    addXp(60);
    celebrate("¡Unidad " + uid + " completada al 100%! Siguiente unidad desbloqueada.");
  }
  saveState();
}

function toggleFreeMode() {
  state.freeMode = !state.freeMode;
  saveState();
  renderAll();
}

function addToReview(word, pron, mean, source = "") {
  const w = String(word || "").toLowerCase().trim();
  if (!w) return;
  const now = Date.now();
  const existing = state.reviewQueue.find(x => x.word === w);
  if (existing) {
    existing.count = (existing.count || 1) + 1;
    existing.intervalDays = 1;
    existing.nextReview = now + 86400000;
    if (pron && !existing.pron) existing.pron = pron;
    if (mean && !existing.mean) existing.mean = mean;
    if (source) existing.source = source;
  } else {
    state.reviewQueue.push({
      word: w, pron: pron || "", mean: mean || "",
      source: source || currentUnit().id, count: 1, intervalDays: 1, nextReview: now
    });
  }
  saveState();
}

function celebrate(msg) {
  const box = document.getElementById("confetti");
  const colors = ["#6366f1","#10b981","#f59e0b","#ec4899","#06b6d4"];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement("div");
    p.className = "piece";
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = (Math.random() * 0.35) + "s";
    box.appendChild(p);
    setTimeout(() => p.remove(), 2100);
  }
  if (msg) setStage(msg, "", "", "both");
}

const HAS_TTS = typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
let sceneTimer = null, scenePaused = false, sceneStopped = true, sceneCursor = 0, sceneRate = 1.0;

function updateBubbles(en, es = "", speaker = "both") {
  const bOl = document.getElementById("bubbleOliver");
  const bMi = document.getElementById("bubbleMia");
  const tOl = document.getElementById("bubbleOliverText");
  const eOl = document.getElementById("bubbleOliverEs");
  const tMi = document.getElementById("bubbleMiaText");
  const eMi = document.getElementById("bubbleMiaEs");
  if (!bOl || !bMi) return;

  bOl.classList.remove("active-bubble", "muted-bubble");
  bMi.classList.remove("active-bubble", "muted-bubble");

  const trElOl = document.getElementById("bubbleOliverTr");
  const trElMi = document.getElementById("bubbleMiaTr");
  const trCurrent = (document.getElementById("stageTr")?.textContent || "").replace(/^🇪🇸\s*/, "");
  if (speaker === "oliver") {
    tOl.textContent = en;
    eOl.textContent = es ? "🗣 " + es : "";
    if (trElOl) trElOl.textContent = trCurrent ? "🇪🇸 " + trCurrent : "";
    bOl.classList.add("active-bubble");
    bMi.classList.add("muted-bubble");
    tMi.textContent = "And you — listening to Oliver...";
    eMi.textContent = "🗣 And iú — lí-se-ning tu Ó-li-ver...";
    if (trElMi) trElMi.textContent = "🇪🇸 Y tú — escuchando a Oliver...";
  } else if (speaker === "mia") {
    tMi.textContent = en;
    eMi.textContent = es ? "🗣 " + es : "";
    if (trElMi) trElMi.textContent = trCurrent ? "🇪🇸 " + trCurrent : "";
    bMi.classList.add("active-bubble");
    bOl.classList.add("muted-bubble");
    tOl.textContent = "For you — listening to Mia...";
    eOl.textContent = "🗣 For iú — lí-se-ning tu Mí-a...";
    if (trElOl) trElOl.textContent = "🇪🇸 Para ti — escuchando a Mia...";
  } else {
    tOl.textContent = en;
    eOl.textContent = es ? "🗣 " + es : "";
    if (trElOl) trElOl.textContent = trCurrent ? "🇪🇸 " + trCurrent : "";
    tMi.textContent = "And you — repeat together!";
    eMi.textContent = "🗣 And iú — ri-pít tu-gué-der!";
    if (trElMi) trElMi.textContent = "🇪🇸 Y tú — ¡repitan juntos!";
    bOl.classList.add("active-bubble");
    bMi.classList.add("active-bubble");
  }
}

function setStage(en, es = "", tr = "", speaker = "both", sceneClass = null) {
  const st = document.getElementById("stage");
  if (sceneClass) st.className = "stage " + sceneClass;
  document.getElementById("stageText").textContent = en;
  document.getElementById("stageEs").textContent = es ? "🗣 " + es : "";
  document.getElementById("stageTr").textContent = tr ? "🇪🇸 " + tr : "";
  window._lastSpeak = en;
  window._lastSpeaker = speaker;
  updateBubbles(en, es, speaker);
  const ol = document.getElementById("avOliver");
  const mi = document.getElementById("avMia");
  ol.classList.toggle("talking", speaker === "oliver" || speaker === "both");
  ol.classList.toggle("dim", speaker === "mia");
  mi.classList.toggle("talking", speaker === "mia" || speaker === "both");
  mi.classList.toggle("dim", speaker === "oliver");
}

function speakText(text, rate = 1.0, speaker = "oliver", onEndCb = null) {
  stopSpeech(false);
  const ol = document.getElementById("avOliver");
  const mi = document.getElementById("avMia");
  ol.classList.toggle("talking", speaker === "oliver" || speaker === "both");
  ol.classList.toggle("dim", speaker === "mia");
  mi.classList.toggle("talking", speaker === "mia" || speaker === "both");
  mi.classList.toggle("dim", speaker === "oliver");
  updateBubbles(text, "", speaker);
  window._lastSpeak = text;
  window._lastSpeaker = speaker;

  if (!HAS_TTS) {
    const fallbackMs = Math.max(1800, text.length * 68 / rate);
    sceneTimer = setTimeout(() => {
      ol.classList.remove("talking");
      mi.classList.remove("talking");
      if (onEndCb) onEndCb();
    }, fallbackMs);
    return;
  }

  try {
    window.speechSynthesis.getVoices();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = speaker === "mia" ? "en-US" : "en-GB";
    u.rate = rate;
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      if (sceneTimer) { clearTimeout(sceneTimer); sceneTimer = null; }
      ol.classList.remove("talking");
      mi.classList.remove("talking");
      if (onEndCb) onEndCb();
    };
    u.onend = done;
    u.onerror = done;
    window.speechSynthesis.speak(u);
    sceneTimer = setTimeout(done, Math.max(2600, text.length * 130 / rate));
  } catch (err) {
    const fallbackMs = Math.max(1800, text.length * 75 / rate);
    sceneTimer = setTimeout(() => {
      ol.classList.remove("talking");
      mi.classList.remove("talking");
      if (onEndCb) onEndCb();
    }, fallbackMs);
  }
}

function speakCurrent(rate) {
  if (window._lastSpeak) speakText(window._lastSpeak, rate, window._lastSpeaker || "oliver");
}

function stopSpeech(clearScene = true) {
  if (HAS_TTS) window.speechSynthesis.cancel();
  if (clearScene) {
    sceneStopped = true;
    scenePaused = false;
    if (sceneTimer) { clearTimeout(sceneTimer); sceneTimer = null; }
    updateScenePauseBtn();
  }
  document.getElementById("avOliver").classList.remove("talking", "dim");
  document.getElementById("avMia").classList.remove("talking", "dim");
}

function openApiModal() {
  document.getElementById("apiKeyInput").value = state.apiKey || "";
  document.getElementById("apiModal").classList.remove("hidden");
  document.getElementById("apiStatus").innerHTML = "";
}

function closeApiModal() { document.getElementById("apiModal").classList.add("hidden"); }
function saveApiKey() {
  state.apiKey = (document.getElementById("apiKeyInput").value || "").trim();
  saveState();
  document.getElementById("apiStatus").innerHTML = '<div class="feedback fb-ok">Clave guardada en tu navegador. Gemini 2.5 Flash activado.</div>';
}
function clearApiKey() {
  state.apiKey = "";
  document.getElementById("apiKeyInput").value = "";
  saveState();
  document.getElementById("apiStatus").innerHTML = '<div class="feedback fb-warn">Clave eliminada. Usando modo 100% local.</div>';
}

async function callGemini(prompt, expectJson = false) {
  if (!state.apiKey) throw new Error("NO_KEY");
  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(state.apiKey);
  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: expectJson ? { responseMimeType: "application/json", temperature: 0.65 } : { temperature: 0.45 }
  };
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error("HTTP_" + res.status);
  const data = await res.json();
  const raw = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text || "";
  if (!expectJson) return raw;
  return JSON.parse(raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim());
}

function renderChecklistBar() {
  const u = currentUnit();
  const steps = getUnitSteps(u.id);
  const doneCount = REQUIRED_STEPS.filter(k => steps[k]).length;
  const bar = document.getElementById("unitChecklistBar");
  bar.innerHTML = `
    <span class="chk-pill ok">Checklist ${u.id}: ${doneCount}/${REQUIRED_STEPS.length}</span>
    ${REQUIRED_STEPS.map(k => `<span class="chk-pill ${steps[k]?"ok":""}">${steps[k]?"✅":"⬜"} ${STEP_LABELS[k]}</span>`).join("")}
  `;
}

function renderHeader() {
  const totalUnits = getAllUnitsFlat().length;
  document.getElementById("xpPill").textContent = "⚡ " + state.xp + " XP";
  document.getElementById("streakPill").textContent = "🔥 Racha: " + state.streak + " día" + (state.streak > 1 ? "s" : "");
  document.getElementById("unitsPill").textContent = "📘 " + coreCompletedCount() + "/" + totalUnits + " A1→C1";
  const freeBtn = document.getElementById("freeModeBtn");
  if (freeBtn) freeBtn.textContent = state.freeMode ? "🔓 Modo libre: ON" : "🔒 Modo libre: OFF";
  const aiPill = document.getElementById("aiPill");
  if (state.apiKey) {
    aiPill.textContent = "✨ Gemini AI ON";
    aiPill.classList.add("ai-on");
  } else {
    aiPill.textContent = "🤖 Local";
    aiPill.classList.remove("ai-on");
  }
  document.getElementById("levelsBar").innerHTML = LEVELS.map((l, li) => {
    const levelUnlocked = state.freeMode || l.units.some((_, ui) => isUnitUnlocked(li, ui));
    const cls = ["lvl-btn", li === state.lvlIdx ? "active" : "", !levelUnlocked ? "locked" : ""].filter(Boolean).join(" ");
    return `<button class="${cls}" onclick="selectLevel(${li})">${!levelUnlocked?"🔒 ":""}${l.name}</button>`;
  }).join("");

  const lvl = currentLevel();
  document.getElementById("unitsBar").innerHTML = lvl.units.map((u, ui) => {
    const done = state.completedUnits.includes(u.id);
    const unlocked = isUnitUnlocked(state.lvlIdx, ui);
    const cls = ["unit-btn", ui===state.unitIdx?"active":"", done?"done":"", !unlocked?"locked":""].filter(Boolean).join(" ");
    return `<button class="${cls}" onclick="selectUnit(${ui})">${done?"✅ ":(!unlocked?"🔒 ":"")}${u.title}</button>`;
  }).join("");

  const steps = getUnitSteps(currentUnit().id);
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const t = btn.dataset.tab;
    btn.classList.toggle("active", t === state.tab);
    btn.classList.toggle("done-tab", Boolean(steps[t]));
  });
  renderChecklistBar();
}

function selectLevel(i) {
  const lvl = LEVELS[i];
  if (!lvl) return;
  const firstUnlocked = lvl.units.findIndex((_, ui) => isUnitUnlocked(i, ui));
  if (firstUnlocked === -1 && !state.freeMode) {
    setStage("Completa las unidades anteriores para desbloquear " + lvl.name + " (o activa Modo libre).", "", "", "both");
    return;
  }
  stopSpeech(true);
  state.lvlIdx = i;
  state.unitIdx = Math.max(0, firstUnlocked);
  initDictation(false);
  saveState();
  renderAll();
}

function selectUnit(i) {
  if (!isUnitUnlocked(state.lvlIdx, i)) {
    setStage("Termina el checklist completo de la unidad anterior para desbloquear esta unidad.", "", "", "both");
    return;
  }
  stopSpeech(true);
  state.unitIdx = i;
  initDictation(false);
  saveState();
  renderAll();
}

function renderLesson() {
  const u = currentUnit();
  setStage(u.reading, u.readingEs, u.readingTr, "both", u.scene);
  document.getElementById("tab-lesson").innerHTML = `
    <h3 style="margin-top:0;">📖 ${u.title} <span class="tag">${u.topics}</span></h3>
    <div class="subcard"><strong>Estructura clave:</strong> ${u.formula}</div>
    <div class="feedback fb-ok" style="margin-top:0;">💡 <strong>Truco didáctico:</strong> ${u.tip}</div>
    <div class="table-wrap" style="margin-top:10px;">
      <table>
        <thead><tr><th>Inglés</th><th>Pronunciación (ES)</th><th>Significado</th><th>Audio</th></tr></thead>
        <tbody>${u.vocab.map(v => `
          <tr>
            <td><strong>${v[0]}</strong></td>
            <td>${v[1]}</td>
            <td>${v[2]}</td>
            <td>
              <button class="sec sm" onclick="speakText('${v[0].replace(/'/g,"\\'")}',0.95,'oliver')">🔊</button>
              <button class="sec sm" onclick="speakText('${v[0].replace(/'/g,"\\'")}',0.65,'mia')">🐢 Lento</button>
            </td>
          </tr>
        `).join("")}</tbody>
      </table>
    </div>
    <div class="row">
      <button class="ok" onclick="markStepDone('lesson'); renderChecklistBar(); renderHeader();">✅ Validar lectura y vocabulario</button>
      <button class="sec" onclick="switchTab('scenes')">Siguiente: Videodiálogo →</button>
    </div>
  `;
}

function renderScenes() {
  const u = currentUnit();
  const first = u.sceneLines[0];
  setStage(first.en, first.es, first.tr, first.sp, u.scene);
  document.getElementById("tab-scenes").innerHTML = `
    <h3 style="margin-top:0;">🎬 Videodiálogo Interactivo: ${u.title}</h3>
    <p style="color:var(--muted);margin-top:0;">Burbujas en vivo entre Oliver (<code>en-GB</code>) y Mia (<code>en-US</code>) con modo normal y lento.</p>
    <div class="row">
      <button class="ok" onclick="playScene(1.0)">▶ Reproducir escena (1.0x)</button>
      <button class="sec" onclick="playScene(0.68)">🐢 Lento (0.68x)</button>
      <button class="sec" id="btnScenePause" onclick="togglePauseScene()">⏸ Pausar</button>
      <button class="sec" onclick="stopScenePlayback()">⏹ Detener</button>
      <button class="sec" onclick="repeatSceneLine()">↺ Repetir frase</button>
      <button class="sec" onclick="markStepDone('scenes'); renderAll();">✅ Marcar diálogo visto</button>
    </div>
    <div style="margin-top:12px;">
      ${u.sceneLines.map((l, idx) => `
        <div class="subcard" id="sline-${idx}" onclick="playSingleLine(${idx})" style="cursor:pointer;">
          <span class="tag">${l.sp==="oliver"?"🇬🇧 Oliver":"🇺🇸 Mia"}</span>
          <strong>${l.en}</strong>
          <button class="sec sm" style="float:right;" onclick="event.stopPropagation(); speakText('${l.en.replace(/'/g,"\\'")}',0.68,'${l.sp}')">🐢</button>
          <div class="tri-es">🗣 ${l.es}</div>
          <div class="tri-tr">🇪🇸 ${l.tr}</div>
        </div>
      `).join("")}
    </div>
  `;
  highlightSceneLine(0);
}

function highlightSceneLine(idx) {
  document.querySelectorAll("[id^='sline-']").forEach((el, i) => {
    el.style.borderColor = i === idx ? "#6366f1" : "";
    el.style.background = i === idx ? "#1e2d5a" : "";
  });
}

function updateScenePauseBtn() {
  const btn = document.getElementById("btnScenePause");
  if (!btn) return;
  btn.textContent = scenePaused ? "▶ Reanudar" : "⏸ Pausar";
}

function playScene(rate = 1.0) {
  stopSpeech(true);
  sceneStopped = false;
  scenePaused = false;
  sceneRate = rate;
  sceneCursor = 0;
  state.scenesPlayed++;
  markStepDone("scenes");
  updateScenePauseBtn();

  const lines = currentUnit().sceneLines;
  const step = () => {
    if (sceneStopped) return;
    if (scenePaused) { sceneTimer = setTimeout(step, 300); return; }
    if (sceneCursor >= lines.length) {
      addXp(15);
      celebrate("¡Escena completada! +15 XP");
      return;
    }
    const line = lines[sceneCursor];
    highlightSceneLine(sceneCursor);
    setStage(line.en, line.es, line.tr, line.sp, currentUnit().scene);
    speakText(line.en, sceneRate, line.sp, () => {
      if (sceneStopped) return;
      sceneCursor++;
      sceneTimer = setTimeout(step, 420);
    });
  };
  step();
}

function playSingleLine(idx) {
  stopSpeech(true);
  sceneStopped = true;
  sceneCursor = idx;
  const line = currentUnit().sceneLines[idx];
  if (!line) return;
  highlightSceneLine(idx);
  setStage(line.en, line.es, line.tr, line.sp, currentUnit().scene);
  speakText(line.en, sceneRate, line.sp);
}

function togglePauseScene() {
  if (sceneStopped) return;
  scenePaused = !scenePaused;
  updateScenePauseBtn();
  if (HAS_TTS) {
    if (scenePaused) window.speechSynthesis.pause();
    else window.speechSynthesis.resume();
  }
}

function stopScenePlayback() {
  stopSpeech(true);
  const first = currentUnit().sceneLines[0];
  setStage(first.en, first.es, first.tr, first.sp, currentUnit().scene);
  highlightSceneLine(0);
}

function repeatSceneLine() {
  const lines = currentUnit().sceneLines;
  const idx = Math.max(0, Math.min(sceneCursor, lines.length - 1));
  const line = lines[idx];
  highlightSceneLine(idx);
  setStage(line.en, line.es, line.tr, line.sp, currentUnit().scene);
  speakText(line.en, 0.68, line.sp);
}

function initDictation(render = true) {
  const u = currentUnit();
  const basePool = (u.vocab && u.vocab.length >= 10) ? u.vocab.slice() : u.vocab.slice();
  const pool = basePool.sort(() => Math.random() - 0.5);
  state.dictWords = pool.slice(0, 10);
  state.dictIdx = 0;
  state.dictScore = 0;
  state.dictHistory = [];
  if (render) {
    saveState();
    renderDictation();
  }
}

function renderDictation() {
  const sec = document.getElementById("tab-dictation");
  if (!state.dictWords || state.dictWords.length < 10) initDictation(false);
  const total = state.dictWords.length;
  const histHtml = state.dictHistory.length
    ? `<div style="margin-top:12px;"><strong>Historial (${state.dictHistory.length}/${total}):</strong>${state.dictHistory.map((h, i) =>
        `<div class="hist-item ${h.ok?"hist-ok":"hist-bad"}"><span>${i+1}. <strong>${h.target}</strong> — escribiste: <em>${h.typed||"(vacío)"}</em></span><span>${h.ok?"✅":"❌"}</span></div>`
      ).join("")}</div>`
    : "";

  if (state.dictIdx >= total) {
    const pct = Math.round((state.dictScore / total) * 100);
    if (pct === 100) state.perfectDictations++;
    if (pct >= 80) markStepDone("dictation");
    else saveState();
    sec.innerHTML = `
      <h3 style="margin-top:0;">🎧 Resultado del Dictado (10): ${state.dictScore}/${total} (${pct}%)</h3>
      <div class="feedback ${pct>=80?"fb-ok":"fb-err"}">${pct>=80?"¡Excelente! Dictado aprobado y marcado en el checklist.":"Necesitas al menos 80% (8/10). Las falladas pasaron a Repaso Espaciado."}</div>
      ${histHtml}
      <div class="row">
        <button class="ok" onclick="initDictation(true)">🔁 Nuevo dictado (10)</button>
        <button class="ai" onclick="generateAIDictation()">✨ Generar 10 nuevas con IA</button>
      </div>
    `;
    if (pct >= 80) celebrate("¡Dictado aprobado!");
    return;
  }

  const w = state.dictWords[state.dictIdx];
  sec.innerHTML = `
    <h3 style="margin-top:0;">🎧 Dictado ${state.dictIdx+1} de ${total} • Aciertos: ${state.dictScore}</h3>
    <div class="row">
      <button onclick="speakText('${w[0].replace(/'/g,"\\'")}',0.95,'oliver')">🔊 Normal (1.0x)</button>
      <button class="sec" onclick="speakText('${w[0].replace(/'/g,"\\'")}',0.65,'mia')">🐢 Lento (0.65x)</button>
      <button class="sec" onclick="document.getElementById('dHint').classList.toggle('hidden')">💡 Pista</button>
      <button class="ai sm" onclick="generateAIDictation()">✨ Generar 10 con IA</button>
    </div>
    <p id="dHint" class="hidden tri-es">Significado: <em>${w[2]}</em> • Suena aprox.: <strong>${w[1]}</strong></p>
    <div class="row">
      <input type="text" id="dictInput" placeholder="Escribe exactamente lo que escuchas..." onkeydown="if(event.key==='Enter')checkDictation()" />
      <button class="ok" onclick="checkDictation()">Validar</button>
      <button class="sec" onclick="skipDictation()">Saltar →</button>
    </div>
    ${histHtml}
  `;
}


function skipDictation() {
  const w = state.dictWords[state.dictIdx];
  if (!w) return;
  addToReview(w[0], w[1], w[2], "Dictado " + currentUnit().id);
  state.dictHistory.push({ target: w[0], typed: "(saltada)", ok: false });
  state.dictIdx++;
  saveState();
  renderDictation();
}

function checkDictation() {
  const w = state.dictWords[state.dictIdx];
  const typed = (document.getElementById("dictInput").value || "").toLowerCase().trim();
  const ok = typed === w[0].toLowerCase().trim();
  if (ok) { state.dictScore++; addXp(10); }
  else addToReview(w[0], w[1], w[2], "Dictado " + currentUnit().id);
  state.dictHistory.push({ target: w[0], typed, ok });
  state.dictIdx++;
  saveState();
  renderDictation();
}

async function generateAIDictation() {
  if (!state.apiKey) { openApiModal(); return; }
  try {
    const u = currentUnit();
    const list = await callGemini(
      `Genera un JSON estricto con 10 palabras o expresiones en inglés para dictado Cambridge ${currentLevel().id}, unidad "${u.title}". Formato: [{"en":"word","esPron":"pronunciación figurada ES","mean":"significado ES"}]`,
      true
    );
    if (!Array.isArray(list) || list.length < 10) throw new Error("JSON_INCOMPLETO");
    state.dictWords = list.slice(0, 10).map(x => [String(x.en || ""), String(x.esPron || ""), String(x.mean || "")]);
    state.dictIdx = 0; state.dictScore = 0; state.dictHistory = [];
    saveState();
    renderDictation();
  } catch (e) {
    alert("Error al generar dictado con Gemini: " + e.message);
  }
}

function renderWriting() {
  const u = currentUnit();
  document.getElementById("tab-writing").innerHTML = `
    <h3 style="margin-top:0;">✍️ Redacción Evaluada (${u.title})</h3>
    <p>${u.writingPrompt}</p>
    <textarea id="writeArea" rows="4" placeholder="Escribe aquí tu respuesta en inglés..."></textarea>
    <div class="row">
      <button class="ok" onclick="validateWriting()">🚀 Validar Redacción</button>
      <span class="tag">${state.apiKey?"Cambridge 4 criterios (Gemini 2.5 Flash)":"Validación inteligente local por nivel"}</span>
    </div>
    <div id="writeFb"></div>
  `;
}

async function validateWriting() {
  const u = currentUnit();
  const lvl = currentLevel().id;
  const raw = (document.getElementById("writeArea").value || "").trim();
  const fb = document.getElementById("writeFb");
  const words = raw.split(/\s+/).filter(Boolean);

  if (words.length < 5) {
    fb.innerHTML = '<div class="feedback fb-err">Escribe al menos 5 palabras para evaluar tu redacción.</div>';
    return;
  }

  if (state.apiKey) {
    fb.innerHTML = '<div class="feedback fb-info">⏳ Evaluando con Gemini 2.5 Flash según los 4 criterios oficiales de Cambridge...</div>';
    try {
      const prompt = [
        `Actúa como examinador oficial de Cambridge English para el nivel ${lvl}.`,
        `Evalúa esta redacción para el enunciado "${u.writingPrompt}" (tema: ${u.title}).`,
        `Texto del alumno: "${raw}"`,
        `Califica de 0 a 5: 1. Content, 2. Communicative Achievement, 3. Organisation, 4. Language. Agrega versión corregida.`
      ].join("\n");
      const txt = await callGemini(prompt, false);
      markStepDone("writing");
      fb.innerHTML = `<div class="feedback fb-ok" style="white-space:pre-line;">${txt}</div>`;
      return;
    } catch (e) {
      fb.innerHTML = `<div class="feedback fb-warn">Falló Gemini (${e.message}). Aplicando validación local...</div>`;
    }
  }

  const minTarget = lvl === "C1" ? 20 : lvl === "B2" ? 15 : lvl === "B1" ? 11 : 7;
  const issues = [];
  if (!/^[A-Z]/.test(raw)) issues.push("Empieza con mayúscula.");
  if (!/[.!?]$/.test(raw)) issues.push("Termina con puntuación final (. ! ?).");
  if (/\bi\b/.test(raw)) issues.push("El pronombre 'I' siempre va en mayúscula.");
  if (words.length < minTarget) issues.push(`Meta sugerida para ${lvl}: ${minTarget}+ palabras (llevas ${words.length}).`);

  markStepDone("writing");
  if (issues.length === 0) {
    fb.innerHTML = `<div class="feedback fb-ok">🎉 ¡Redacción ${lvl} validada y marcada en el checklist!</div>`;
    celebrate("¡Redacción validada!");
  } else {
    fb.innerHTML = `<div class="feedback fb-warn">Redacción marcada en el checklist con sugerencias:<br>• ${issues.join("<br>• ")}</div>`;
  }
}

function renderSpeaking() {
  const u = currentUnit();
  const lvlId = currentLevel().id;
  const rp = ROLEPLAY_BY_LEVEL[lvlId] || ROLEPLAY_BY_LEVEL.A1;
  const secure = window.isSecureContext || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  document.getElementById("tab-speaking").innerHTML = `
    <h3 style="margin-top:0;">🎙️ Hablar, Anclaje Cognitivo y Debate (${u.title})</h3>
    ${!secure ? `<div class="feedback fb-warn">⚠️ Contexto local sin HTTPS. Usa Chrome en HTTPS o el micrófono del teclado.</div>` : ""}
    <div class="subcard">
      <div style="font-size:1.08rem;font-weight:700;">${u.speakingTarget}</div>
      <div class="tri-es">🗣 ${u.speakingEs}</div>
      <div class="row">
        <button onclick="speakText('${u.speakingTarget.replace(/'/g,"\\'")}',0.95,'oliver')">🔊 Normal (1.0x)</button>
        <button class="sec" onclick="speakText('${u.speakingTarget.replace(/'/g,"\\'")}',0.68,'mia')">🐢 Lento (0.68x)</button>
        <button class="ok" onclick="startMic()">🎤 Hablar ahora</button>
        <button class="sec" onclick="markStepDone('speaking'); renderAll();">✅ Marcar práctica oral</button>
      </div>
    </div>

    <div class="subcard">
      <span class="tag">🧠 Anclaje rápido (visual + cognitivo)</span>
      <div class="anchor-grid">
        ${COGNITIVE_ANCHORS.map(a => `
          <div class="anchor-card">
            <strong>${a.trap}</strong>
            <div style="color:var(--muted);margin-top:3px;">${a.rule}</div>
            <div class="tri-es" style="margin-top:4px;">"${a.example}"</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="subcard">
      <span class="tag">💬 Conversación → Postura → Debate (${lvlId})</span>
      <div style="margin-top:6px;"><strong>${rp.host === "mia" ? "🇺🇸 Mia" : "🇬🇧 Oliver"} pregunta:</strong> ${rp.question}</div>
      <div class="tri-es">🗣 ${rp.questionEs}</div>
      <div class="feedback fb-info" style="margin-top:8px;">💡 <strong>Ejemplo de respuesta:</strong> "${rp.exampleReply}"</div>
      <div class="row">
        <button class="sm" onclick="speakText('${rp.question.replace(/'/g,"\\'")}',0.95,'${rp.host}')">🔊 Pregunta (1.0x)</button>
        <button class="sec sm" onclick="speakText('${rp.question.replace(/'/g,"\\'")}',0.68,'${rp.host}')">🐢 Lento</button>
        <button class="ok sm" onclick="startRoleplayMic()">🎤 Responder con micrófono</button>
        <button class="ai sm" onclick="evaluateRoleplay()">⚖️ Evaluar y debatir</button>
      </div>
      <div class="row" style="margin-top:8px;">
        ${rp.chips.map(ch => `<button class="tile-btn" onclick="appendRoleplayTile('${ch.replace(/'/g,"\\'")}')">+ ${ch}</button>`).join("")}
      </div>
      <textarea id="micText" rows="2" placeholder="Escribe o dicta tu respuesta (ej. I want to eat, ready to go)..." style="margin-top:10px;"></textarea>
      <div class="row">
        <button class="sec" onclick="compareSpeech()">Comparar frase objetivo</button>
        <button class="sec" onclick="document.getElementById('micText').value=''">Limpiar</button>
      </div>
      <div id="micFb"></div>
      <div id="roleplayFb"></div>
    </div>
  `;
}

function appendRoleplayTile(phrase) {
  const el = document.getElementById("micText");
  if (!el) return;
  el.value = (el.value.trim() ? el.value.trim() + " " : "") + phrase;
}

function startRoleplayMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("roleplayFb");
  if (!SR) { fb.innerHTML = '<div class="feedback fb-err">Tu navegador no soporta Web Speech API aquí.</div>'; return; }
  const rec = new SR();
  rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
  fb.innerHTML = '<div class="feedback fb-info">🎤 Escuchando tu respuesta para Oliver y Mia...</div>';
  rec.onresult = (e) => {
    document.getElementById("micText").value = e.results[0][0].transcript;
    evaluateRoleplay();
  };
  rec.onerror = (e) => { fb.innerHTML = `<div class="feedback fb-err">Error de micrófono (${e.error}).</div>`; };
  rec.start();
}

async function evaluateRoleplay() {
  const lvlId = currentLevel().id;
  const rp = ROLEPLAY_BY_LEVEL[lvlId] || ROLEPLAY_BY_LEVEL.A1;
  const reply = (document.getElementById("micText").value || "").trim();
  const fb = document.getElementById("roleplayFb");
  if (!reply) {
    fb.innerHTML = '<div class="feedback fb-warn">Di o escribe una respuesta primero (o toca los bloques de ayuda).</div>';
    return;
  }

  const fixes = [];
  if (/wanna\s+eating|want\s+to\s+eating/i.test(reply)) fixes.push("Usa <strong>want to eat</strong> (nunca <em>wanna eating</em>).");
  if (/best\s+by\s+best/i.test(reply)) fixes.push("La expresión es <strong>step by step</strong> (paso a paso).");
  if (/\balready\s+to\s+go\b/i.test(reply)) fixes.push("Para 'listo para ir', usa <strong>ready to go</strong>.");

  if (state.apiKey) {
    fb.innerHTML = '<div class="feedback fb-info">⏳ Oliver y Mia están evaluando tu postura con Gemini 2.5 Flash...</div>';
    try {
      const prompt = `Eres tutor de inglés Cambridge (${lvlId}). Pregunta: "${rp.question}". Respuesta del alumno: "${reply}". Responde en español breve: 1) Si estuvo bien o qué corregir, 2) 2 alternativas naturales, 3) 1 objeción corta para seguir el debate.`;
      const txt = await callGemini(prompt, false);
      markStepDone("speaking");
      fb.innerHTML = `<div class="feedback fb-ok" style="white-space:pre-line;">${txt}</div>`;
      return;
    } catch (e) {}
  }

  markStepDone("speaking");
  const fixHtml = fixes.length ? `<br>⚠️ Corrección: ${fixes.join(" ")}` : "<br>✅ Estructura válida para el nivel.";
  fb.innerHTML = `
    <div class="feedback fb-ok">
      <strong>Evaluación (${lvlId}):</strong> Recibido "${reply}".${fixHtml}
      <br>💬 <strong>Objeción para seguir:</strong> ${rp.rebuttal}
      <br>✨ <strong>Ejemplo modelo:</strong> "${rp.exampleReply}"
    </div>
  `;
  speakText(rp.rebuttal, 0.92, rp.host === "mia" ? "oliver" : "mia");
}
function startMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("micFb");
  if (!SR) { fb.innerHTML = '<div class="feedback fb-err">Tu navegador no soporta Web Speech API aquí.</div>'; return; }
  const rec = new SR();
  rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
  fb.innerHTML = '<div class="feedback fb-info">🎤 Escuchando... habla con claridad.</div>';
  rec.onresult = (e) => { document.getElementById("micText").value = e.results[0][0].transcript; compareSpeech(); };
  rec.onerror = (e) => { fb.innerHTML = `<div class="feedback fb-err">Error de micrófono (${e.error}).</div>`; };
  rec.start();
}

function compareSpeech() {
  const clean = s => s.toLowerCase().replace(/[^a-z0-9\s']/g, "").split(/\s+/).filter(Boolean);
  const target = clean(currentUnit().speakingTarget);
  const heard = clean(document.getElementById("micText").value || "");
  const heardPool = heard.slice();

  const chips = target.map(w => {
    const idx = heardPool.indexOf(w);
    const ok = idx !== -1;
    if (ok) heardPool.splice(idx, 1);
    return `<span class="word-chip ${ok?"chip-ok":"chip-bad"}">${w}</span>`;
  }).join(" ");

  const missing = [];
  const checkPool = heard.slice();
  target.forEach(w => {
    const idx = checkPool.indexOf(w);
    if (idx !== -1) checkPool.splice(idx, 1);
    else missing.push(w);
  });

  const fb = document.getElementById("micFb");
  if (missing.length === 0 && heard.length > 0) {
    markStepDone("speaking");
    fb.innerHTML = `<div class="feedback fb-ok">🎉 ¡Todas las palabras coinciden! Práctica oral completada.<br>${chips}</div>`;
    celebrate("¡Excelente pronunciación!");
  } else {
    missing.forEach(w => addToReview(w, "", "Speaking " + currentUnit().id));
    fb.innerHTML = `<div class="feedback fb-err">Revisa estas palabras: <strong>${missing.join(", ") || "sin coincidencia"}</strong>.<br>${chips}</div>`;
  }
}

function getActiveExam(u) { return state.aiExams[u.id] || u.exam; }
function normalizeExam(ex) {
  return {
    mcqList: Array.isArray(ex.mcq) ? ex.mcq : (ex.mcq ? [ex.mcq] : []),
    clozeList: Array.isArray(ex.openCloze) ? ex.openCloze : (ex.openCloze ? [ex.openCloze] : []),
    wfList: Array.isArray(ex.wordForm) ? ex.wordForm : (ex.wordForm ? [ex.wordForm] : []),
    kwtList: Array.isArray(ex.kwt) ? ex.kwt : (ex.kwt ? [ex.kwt] : []),
    extraList: Array.isArray(ex.extraMcq) ? ex.extraMcq : []
  };
}

function renderExam() {
  const u = currentUnit();
  const { mcqList, clozeList, wfList, kwtList, extraList } = normalizeExam(getActiveExam(u));
  document.getElementById("tab-exam").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <h3 style="margin:0;">🏆 Examen Cambridge Use of English — ${u.title}</h3>
      <div class="row" style="margin:0;">
        ${state.aiExams[u.id] ? `<button class="sec sm" onclick="restoreDefaultExam()">↺ Restaurar base</button>` : ""}
        <button class="ai sm" onclick="generateAIExam()">✨ Generar 5 preguntas nuevas con IA</button>
      </div>
    </div>
    ${mcqList.map((m, i) => `
      <div class="subcard" style="margin-top:${i===0?12:0}px;">
        <span class="tag">${u.id} • Part 1 Multiple Choice #${i + 1}</span>
        <div><strong>${m.q}</strong></div>
        ${m.opts.map((o, j) => `<label class="exam-opt"><input type="radio" name="ex_mcq_${i}" value="${j}" /> <span>${o}</span></label>`).join("")}
      </div>
    `).join("")}
    ${clozeList.map((c, i) => `
      <div class="subcard">
        <span class="tag">${u.id} • Part 2 Open Cloze #${i + 1}</span>
        <div><strong>${c.text}</strong></div>
        <input type="text" id="ex_cloze_${i}" placeholder="Tu palabra..." style="margin-top:6px;" />
      </div>
    `).join("")}
    ${wfList.map((w, i) => `
      <div class="subcard">
        <span class="tag">${u.id} • Part 3 Word Formation #${i + 1}</span>
        <div><strong>${w.prompt}</strong> <span class="tag">${w.root}</span></div>
        <input type="text" id="ex_wf_${i}" placeholder="Forma derivada..." style="margin-top:6px;" />
      </div>
    `).join("")}
    ${kwtList.map((k, i) => `
      <div class="subcard">
        <span class="tag">${u.id} • Part 4 Key Word Transformation #${i + 1}</span>
        <div>${k.orig}</div>
        <div style="margin:6px 0;"><strong>Palabra clave:</strong> <span class="tag">${k.key}</span></div>
        <div>${k.prefix} <input type="text" id="ex_kwt_${i}" placeholder="2 a 5 palabras..." style="max-width:260px;display:inline-block;" /> ${k.suffix}</div>
      </div>
    `).join("")}
    ${extraList.map((q, k) => `
      <div class="subcard">
        <span class="tag">Extra IA #${k + 1} • Multiple Choice</span>
        <div><strong>${q.q}</strong></div>
        ${q.opts.map((o, j) => `<label class="exam-opt"><input type="radio" name="ex_extra_${k}" value="${j}" /> <span>${o}</span></label>`).join("")}
      </div>
    `).join("")}
    <button class="ok" onclick="gradeExam()">Calificar Examen</button>
    <div id="examFb"></div>
  `;
}

function restoreDefaultExam() {
  delete state.aiExams[currentUnit().id];
  saveState();
  renderExam();
}

function gradeExam() {
  const u = currentUnit();
  const { mcqList, clozeList, wfList, kwtList, extraList } = normalizeExam(getActiveExam(u));
  let score = 0;
  const total = mcqList.length + clozeList.length + wfList.length + kwtList.length + extraList.length;
  const notes = [];

  mcqList.forEach((m, i) => {
    const sel = document.querySelector(`input[name="ex_mcq_${i}"]:checked`);
    if (sel && Number(sel.value) === Number(m.ans)) { score++; notes.push(`✅ Part 1 MCQ #${i + 1}: ` + m.exp); }
    else { notes.push(`❌ Part 1 MCQ #${i + 1}: <strong>${m.opts[m.ans]}</strong>. ` + m.exp); addToReview(m.opts[m.ans], "", "MCQ " + u.id); }
  });
  clozeList.forEach((c, i) => {
    const cz = (document.getElementById(`ex_cloze_${i}`).value || "").trim().toLowerCase();
    if (cz && (c.ans || []).map(a => String(a).toLowerCase()).includes(cz)) { score++; notes.push(`✅ Part 2 Open Cloze #${i + 1}: ` + c.exp); }
    else { notes.push(`❌ Part 2 Open Cloze #${i + 1}: <strong>${c.ans[0] || ""}</strong>. ` + c.exp); if (c.ans[0]) addToReview(c.ans[0], "", "Open Cloze " + u.id); }
  });
  wfList.forEach((w, i) => {
    const wf = (document.getElementById(`ex_wf_${i}`).value || "").trim().toLowerCase();
    if (wf && (w.ans || []).map(a => String(a).toLowerCase()).includes(wf)) { score++; notes.push(`✅ Part 3 Word Formation #${i + 1}: ` + w.exp); }
    else { notes.push(`❌ Part 3 Word Formation #${i + 1}: <strong>${w.ans[0] || ""}</strong>. ` + w.exp); if (w.ans[0]) addToReview(w.ans[0], "", "Word Formation " + u.id); }
  });
  kwtList.forEach((k, i) => {
    const kw = (document.getElementById(`ex_kwt_${i}`).value || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (kw && (k.ans || []).map(a => String(a).toLowerCase().replace(/\s+/g, " ")).includes(kw)) { score++; notes.push(`✅ Part 4 KWT #${i + 1}: ` + k.exp); }
    else { notes.push(`❌ Part 4 KWT #${i + 1}: <strong>${k.ans[0] || ""}</strong>. ` + k.exp); addToReview(String(k.key || "").toLowerCase(), "", "KWT " + u.id); }
  });
  extraList.forEach((q, k) => {
    const picked = document.querySelector(`input[name="ex_extra_${k}"]:checked`);
    if (picked && Number(picked.value) === Number(q.ans)) { score++; notes.push(`✅ Extra IA #${k + 1}: ` + q.exp); }
    else { notes.push(`❌ Extra IA #${k + 1}: <strong>${q.opts[q.ans]}</strong>. ` + q.exp); addToReview(q.opts[q.ans], "", "Extra IA " + u.id); }
  });

  const passed = total > 0 && score >= Math.ceil(total * 0.75);
  document.getElementById("examFb").innerHTML = `<div class="feedback ${passed?"fb-ok":"fb-err"}">Puntaje: <strong>${score}/${total}</strong><br>${notes.join("<br>")}</div>`;
  if (passed) {
    markStepDone("exam", u.id);
    renderHeader();
  }
}

async function generateAIExam() {
  if (!state.apiKey) { openApiModal(); return; }
  const fb = document.getElementById("examFb");
  if (fb) fb.innerHTML = '<div class="feedback fb-info">⏳ Generando 5 preguntas nuevas con Gemini 2.5 Flash...</div>';
  try {
    const u = currentUnit();
    const prompt = `Genera un JSON estricto con 5 preguntas nuevas de examen Cambridge Use of English para nivel ${currentLevel().id}, unidad "${u.title}" (${u.topics}). Estructura: {"mcq":[{"q":"...","opts":["a","b","c"],"ans":0,"exp":"..."}],"openCloze":[{"text":"... ___ ...","ans":["word"],"exp":"..."}],"wordForm":[{"prompt":"... ___ ...","root":"RAIZ","ans":["word"],"exp":"..."}],"kwt":[{"orig":"...","key":"WORD","prefix":"...","suffix":"...","ans":["..."],"exp":"..."}],"extraMcq":[{"q":"...","opts":["a","b","c"],"ans":1,"exp":"..."}]}`;
    const generated = await callGemini(prompt, true);
    state.aiExams[u.id] = generated;
    saveState();
    renderExam();
  } catch (e) {
    alert("Error al generar examen con Gemini: " + e.message);
  }
}

function renderVerbs() {
  document.getElementById("tab-verbs").innerHTML = `
    <h3 style="margin-top:0;">📚 50 Verbos Esenciales de Cambridge</h3>
    <div class="row" style="margin-top:0;margin-bottom:8px;">
      <input type="text" id="verbFilter" placeholder="Buscar verbo..." oninput="filterVerbs()" />
      <button class="ok sm" onclick="markStepDone('verbs'); renderAll();">✅ Validar consulta de verbos</button>
    </div>
    <div class="table-wrap">
      <table id="verbsTable">
        <thead><tr><th>Base</th><th>Pasado</th><th>Participio</th><th>Tipo</th><th>Pronunciación (ES)</th><th>Regla / Grupo</th></tr></thead>
        <tbody>${VERBS.map(v => `
          <tr>
            <td>
              <strong>${v[0]}</strong>
              <button class="sec sm" onclick="speakText('${v[0]}, ${v[1]}, ${v[2]}',0.95,'oliver')">🔊</button>
              <button class="sec sm" onclick="speakText('${v[0]}, ${v[1]}, ${v[2]}',0.65,'mia')">🐢</button>
            </td>
            <td>${v[1]}</td><td>${v[2]}</td><td>${v[3]}</td><td>${v[4]}</td><td>${v[5]}</td>
          </tr>
        `).join("")}</tbody>
      </table>
    </div>
  `;
}

function filterVerbs() {
  const q = (document.getElementById("verbFilter").value || "").toLowerCase();
  document.querySelectorAll("#verbsTable tbody tr").forEach(tr => {
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
  });
}

function renderReview() {
  const sec = document.getElementById("tab-review");
  if (!state.reviewQueue.length) {
    sec.innerHTML = '<h3 style="margin-top:0;">🧠 Repaso Espaciado</h3><div class="feedback fb-ok">¡Lista vacía! No tienes errores pendientes por repasar.</div>';
    return;
  }
  const now = Date.now();
  const sorted = state.reviewQueue.map((item, idx) => ({ item, idx })).sort((a, b) => (a.item.nextReview || 0) - (b.item.nextReview || 0));
  sec.innerHTML = `
    <h3 style="margin-top:0;">🧠 Repaso Espaciado (${state.reviewQueue.length})</h3>
    ${sorted.map(({ item, idx }) => {
      const due = (item.nextReview || 0) <= now;
      const days = item.intervalDays || 1;
      return `
        <div class="hist-item ${due?"hist-bad":"hist-ok"}">
          <span>
            <strong>${item.word}</strong> ${item.pron ? "• " + item.pron : ""} ${item.mean ? "— " + item.mean : ""}
            <span class="tag">${due ? "Toca hoy" : "En " + days + "d"}</span>
            <span class="tag">fallos: ${item.count || 1}</span>
          </span>
          <div>
            <button class="sec sm" onclick="speakText('${String(item.word).replace(/'/g,"\\'")}',0.9,'oliver')">🔊</button>
            <button class="sec sm" onclick="speakText('${String(item.word).replace(/'/g,"\\'")}',0.65,'mia')">🐢</button>
            <button class="sec sm" onclick="requeueReview(${idx})">↻ Difícil</button>
            <button class="ok sm" onclick="masterWord(${idx})">✅ Dominada</button>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function requeueReview(idx) {
  const item = state.reviewQueue[idx];
  if (!item) return;
  item.intervalDays = 1; item.count = (item.count || 1) + 1; item.nextReview = Date.now() + 86400000;
  saveState(); renderReview();
}

function masterWord(idx) {
  const item = state.reviewQueue[idx];
  if (!item) return;
  const nextInterval = Math.min(30, (item.intervalDays || 1) * 2);
  if (nextInterval >= 16) state.reviewQueue.splice(idx, 1);
  else { item.intervalDays = nextInterval; item.nextReview = Date.now() + nextInterval * 86400000; }
  addXp(15); saveState(); renderReview();
}

function renderBadges() {
  const totalUnits = getAllUnitsFlat().length;
  const doneCore = coreCompletedCount();
  const pct = Math.round((doneCore / totalUnits) * 100);
  const b1Done = ["B1-U1","B1-U2","B1-U3","B1-U4"].filter(id => state.completedUnits.includes(id)).length;
  const b2Done = ["B2-U1","B2-U2","B2-U3","B2-U4"].filter(id => state.completedUnits.includes(id)).length;
  const c1Done = ["C1-U1","C1-U2","C1-U3","C1-U4"].filter(id => state.completedUnits.includes(id)).length;

  document.getElementById("tab-badges").innerHTML = `
    <h3 style="margin-top:0;">🏅 Logros e Insignias A1 → C1</h3>
    <div class="subcard">
      <strong>Progreso Total A1 → C1: ${doneCore}/${totalUnits} unidades (${pct}%)</strong>
      <div style="color:var(--muted);font-size:0.86rem;margin-top:4px;">B1: ${b1Done}/4 • B2: ${b2Done}/4 • C1: ${c1Done}/4</div>
      <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="grid-2">
      ${BADGES_DEF.map(b => {
        const ok = b.check(state);
        return `
          <div class="badge-card ${ok?"unlocked":""}">
            <div class="badge-icon">${b.icon}</div>
            <div>
              <div><strong>${b.name}</strong> ${ok?"✅":"🔒"}</div>
              <small style="color:var(--muted);">${b.desc}</small>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function switchTab(tabId) {
  stopSpeech(true);
  state.tab = tabId;
  saveState();
  renderAll();
}

function renderAll() {
  renderHeader();
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === state.tab));
  ["lesson","scenes","dictation","writing","speaking","exam","verbs","review","badges"].forEach(t => {
    document.getElementById("tab-" + t).classList.toggle("hidden", t !== state.tab);
  });
  if (state.tab === "lesson") renderLesson();
  if (state.tab === "scenes") renderScenes();
  if (state.tab === "dictation") renderDictation();
  if (state.tab === "writing") renderWriting();
  if (state.tab === "speaking") renderSpeaking();
  if (state.tab === "exam") renderExam();
  if (state.tab === "verbs") renderVerbs();
  if (state.tab === "review") renderReview();
  if (state.tab === "badges") renderBadges();
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

const notesArea = document.getElementById("notesArea");
notesArea.value = state.notes || "";
notesArea.oninput = () => { state.notes = notesArea.value; saveState(); };

function toggleNotes() { document.getElementById("notesCard").classList.toggle("hidden"); }
function resetProgress() {
  if (!confirm("¿Reiniciar todo el progreso?")) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("arena_v6_state");
  localStorage.removeItem("arena_v5_state");
  location.reload();
}

initDictation(false);
renderAll();
