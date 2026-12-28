const DEFAULT_STATE = {
  lvlIdx: 0,
  unitIdx: 0,
  tab: "lesson",
  showBaseLevels: false,
  xp: 0,
  streak: 1,
  lastDay: new Date().toISOString().slice(0,10),
  completedUnits: [],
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

const STORAGE_KEY = "arena_v6_state";
let state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem("arena_v5_state") || "{}"));
if (!Array.isArray(state.reviewQueue)) state.reviewQueue = [];
if (!state.aiExams || typeof state.aiExams !== "object") state.aiExams = {};
if (!LEVELS[state.lvlIdx]) state.lvlIdx = 0;
if (!state.showBaseLevels && LEVELS[state.lvlIdx] && LEVELS[state.lvlIdx].core === false) state.lvlIdx = 0;
if (!LEVELS[state.lvlIdx].units[state.unitIdx]) state.unitIdx = 0;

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

function getVisibleLevels() {
  return state.showBaseLevels ? LEVELS : LEVELS.filter(l => l.core !== false);
}

function currentLevel() {
  return LEVELS[state.lvlIdx] || LEVELS[0];
}

function currentUnit() {
  const lvl = currentLevel();
  return lvl.units[state.unitIdx] || lvl.units[0];
}

function coreCompletedCount() {
  const coreIds = ["A1-U1","A1-U2","A1-U3","A1-U4","A2-U1","A2-U2","A2-U3","A2-U4","B1-U1","B1-U2","B1-U3","B1-U4","B2-U1","B2-U2","B2-U3","B2-U4","C1-U1","C1-U2","C1-U3","C1-U4"];
  return coreIds.filter(id => state.completedUnits.includes(id)).length;
}

function markUnitDone(uid) {
  if (!state.completedUnits.includes(uid)) {
    state.completedUnits.push(uid);
    addXp(50);
    celebrate("¡Unidad " + uid + " completada! +50 XP");
  }
  saveState();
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
      word: w,
      pron: pron || "",
      mean: mean || "",
      source: source || currentUnit().id,
      count: 1,
      intervalDays: 1,
      nextReview: now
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

function setStage(en, es = "", tr = "", speaker = "both", sceneClass = null) {
  const st = document.getElementById("stage");
  if (sceneClass) st.className = "stage " + sceneClass;
  document.getElementById("stageText").textContent = en;
  document.getElementById("stageEs").textContent = es ? "🗣 " + es : "";
  document.getElementById("stageTr").textContent = tr ? "🇪🇸 " + tr : "";
  window._lastSpeak = en;
  window._lastSpeaker = speaker;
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
  window._lastSpeak = text;
  window._lastSpeaker = speaker;

  if (!HAS_TTS) {
    const fallbackMs = Math.max(1800, text.length * 65 / rate);
    sceneTimer = setTimeout(() => {
      ol.classList.remove("talking");
      mi.classList.remove("talking");
      if (onEndCb) onEndCb();
    }, fallbackMs);
    return;
  }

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
  sceneTimer = setTimeout(done, Math.max(3500, text.length * 140 / rate));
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

function closeApiModal() {
  document.getElementById("apiModal").classList.add("hidden");
}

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
    generationConfig: expectJson
      ? { responseMimeType: "application/json", temperature: 0.65 }
      : { temperature: 0.45 }
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error("HTTP_" + res.status);
  const data = await res.json();
  const raw = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text || "";
  if (!expectJson) return raw;
  const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
  return JSON.parse(cleaned);
}

function toggleBaseLevels() {
  stopSpeech(true);
  state.showBaseLevels = !state.showBaseLevels;
  if (!state.showBaseLevels && currentLevel().core === false) {
    state.lvlIdx = 0;
    state.unitIdx = 0;
  }
  initDictation(false);
  saveState();
  renderAll();
}

function renderHeader() {
  document.getElementById("xpPill").textContent = "⚡ " + state.xp + " XP";
  document.getElementById("streakPill").textContent = "🔥 Racha: " + state.streak + " día" + (state.streak > 1 ? "s" : "");
  document.getElementById("unitsPill").textContent = "📘 " + coreCompletedCount() + "/20 A1→C1";
  const aiPill = document.getElementById("aiPill");
  if (state.apiKey) {
    aiPill.textContent = "✨ Gemini AI ON";
    aiPill.classList.add("ai-on");
  } else {
    aiPill.textContent = "🤖 Local";
    aiPill.classList.remove("ai-on");
  }
  const baseBtn = document.getElementById("baseToggleBtn");
  if (baseBtn) {
    baseBtn.textContent = state.showBaseLevels ? "⬅️ Solo B1–C1" : "📚 Ver niveles base A1–A2";
  }
  const visibleLevels = getVisibleLevels();
  document.getElementById("levelsBar").innerHTML = visibleLevels.map((l) => {
    const realIdx = LEVELS.indexOf(l);
    const cls = ["lvl-btn", realIdx === state.lvlIdx ? "active" : "", l.core === false ? "base-mode" : ""].filter(Boolean).join(" ");
    return `<button class="${cls}" onclick="selectLevel(${realIdx})">${l.name}</button>`;
  }).join("");
  document.getElementById("unitsBar").innerHTML = currentLevel().units.map((u, i) => {
    const done = state.completedUnits.includes(u.id);
    return `<button class="unit-btn ${i===state.unitIdx?"active":""} ${done?"done":""}" onclick="selectUnit(${i})">${done?"✅ ":""}${u.title}</button>`;
  }).join("");
}

function selectLevel(i) {
  stopSpeech(true);
  state.lvlIdx = i;
  state.unitIdx = 0;
  initDictation(false);
  saveState();
  renderAll();
}

function selectUnit(i) {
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
            <td><button class="sec sm" onclick="speakText('${v[0].replace(/'/g,"\\'")}',0.9,'oliver')">🔊</button></td>
          </tr>
        `).join("")}</tbody>
      </table>
    </div>
    <div class="row"><button class="ok" onclick="markUnitDone('${u.id}')">✅ Marcar unidad como estudiada</button></div>
  `;
}

function renderScenes() {
  const u = currentUnit();
  const first = u.sceneLines[0];
  setStage(first.en, first.es, first.tr, first.sp, u.scene);
  document.getElementById("tab-scenes").innerHTML = `
    <h3 style="margin-top:0;">🎬 Videodiálogo Interactivo: ${u.title}</h3>
    <p style="color:var(--muted);margin-top:0;">Turnos automáticos entre Oliver (<code>en-GB</code>) y Mia (<code>en-US</code>) con animación labial y cambio de enfoque.</p>
    <div class="row">
      <button class="ok" onclick="playScene(1.0)">▶ Reproducir escena (1.0x)</button>
      <button class="sec" onclick="playScene(0.75)">🐢 Lento (0.75x)</button>
      <button class="sec" id="btnScenePause" onclick="togglePauseScene()">⏸ Pausar</button>
      <button class="sec" onclick="stopScenePlayback()">⏹ Detener</button>
      <button class="sec" onclick="repeatSceneLine()">↺ Repetir frase</button>
    </div>
    <div style="margin-top:12px;">
      ${u.sceneLines.map((l, idx) => `
        <div class="subcard" id="sline-${idx}" onclick="playSingleLine(${idx})" style="cursor:pointer;">
          <span class="tag">${l.sp==="oliver"?"🇬🇧 Oliver":"🇺🇸 Mia"}</span>
          <strong>${l.en}</strong>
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
  saveState();
  updateScenePauseBtn();

  const lines = currentUnit().sceneLines;
  const step = () => {
    if (sceneStopped) return;
    if (scenePaused) {
      sceneTimer = setTimeout(step, 300);
      return;
    }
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
  speakText(line.en, 0.75, line.sp);
}

function initDictation(render = true) {
  state.dictWords = currentUnit().vocab.slice().sort(() => Math.random() - 0.5);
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
  if (!state.dictWords || !state.dictWords.length) initDictation(false);
  const total = state.dictWords.length;
  const histHtml = state.dictHistory.length
    ? `<div style="margin-top:12px;"><strong>Historial (${state.dictHistory.length}/${total}):</strong>${state.dictHistory.map((h, i) =>
        `<div class="hist-item ${h.ok?"hist-ok":"hist-bad"}"><span>${i+1}. <strong>${h.target}</strong> — escribiste: <em>${h.typed||"(vacío)"}</em></span><span>${h.ok?"✅":"❌"}</span></div>`
      ).join("")}</div>`
    : "";

  if (state.dictIdx >= total) {
    const pct = Math.round((state.dictScore / total) * 100);
    if (pct === 100) state.perfectDictations++;
    saveState();
    sec.innerHTML = `
      <h3 style="margin-top:0;">🎧 Resultado del Dictado: ${state.dictScore}/${total} (${pct}%)</h3>
      <div class="feedback ${pct>=80?"fb-ok":"fb-err"}">${pct>=80?"¡Excelente! Aprobaste el dictado.":"Necesitas al menos 80%. Las falladas pasaron a Repaso Espaciado."}</div>
      ${histHtml}
      <div class="row">
        <button class="ok" onclick="initDictation(true)">🔁 Nuevo dictado</button>
        <button class="ai" onclick="generateAIDictation()">✨ Generar reto nuevo con IA</button>
      </div>
    `;
    if (pct >= 80) celebrate("¡Dictado aprobado!");
    return;
  }

  const w = state.dictWords[state.dictIdx];
  sec.innerHTML = `
    <h3 style="margin-top:0;">🎧 Dictado ${state.dictIdx+1} de ${total} • Aciertos: ${state.dictScore}</h3>
    <div class="row">
      <button onclick="speakText('${w[0].replace(/'/g,"\\'")}',0.95,'oliver')">🔊 Reproducir</button>
      <button class="sec" onclick="speakText('${w[0].replace(/'/g,"\\'")}',0.65,'mia')">🐢 Lento</button>
      <button class="sec" onclick="document.getElementById('dHint').classList.toggle('hidden')">💡 Pista</button>
      <button class="ai sm" onclick="generateAIDictation()">✨ Generar con IA</button>
    </div>
    <p id="dHint" class="hidden tri-es">Significado: <em>${w[2]}</em> • Suena aprox.: <strong>${w[1]}</strong></p>
    <div class="row">
      <input type="text" id="dictInput" placeholder="Escribe exactamente lo que escuchas..." onkeydown="if(event.key==='Enter')checkDictation()" />
      <button class="ok" onclick="checkDictation()">Validar</button>
    </div>
    ${histHtml}
  `;
}

function checkDictation() {
  const w = state.dictWords[state.dictIdx];
  const typed = (document.getElementById("dictInput").value || "").toLowerCase().trim();
  const ok = typed === w[0].toLowerCase().trim();
  if (ok) {
    state.dictScore++;
    addXp(10);
  } else {
    addToReview(w[0], w[1], w[2], "Dictado " + currentUnit().id);
  }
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
      `Genera un JSON estricto con 8 palabras o expresiones en inglés para dictado Cambridge ${currentLevel().id}, unidad "${u.title}". Formato: [{"en":"word","esPron":"pronunciación figurada ES","mean":"significado ES"}]`,
      true
    );
    if (!Array.isArray(list) || !list.length) throw new Error("JSON_VACIO");
    state.dictWords = list.map(x => [String(x.en || ""), String(x.esPron || ""), String(x.mean || "")]);
    state.dictIdx = 0;
    state.dictScore = 0;
    state.dictHistory = [];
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
        `Responde en español con formato claro calificando de 0 a 5 cada criterio oficial:`,
        `1. Content`,
        `2. Communicative Achievement`,
        `3. Organisation`,
        `4. Language`,
        `Al final agrega una versión corregida y mejorada a nivel ${lvl}.`
      ].join("\n");
      const txt = await callGemini(prompt, false);
      addXp(30);
      fb.innerHTML = `<div class="feedback fb-ok" style="white-space:pre-line;">${txt}</div>`;
      return;
    } catch (e) {
      fb.innerHTML = `<div class="feedback fb-warn">Falló Gemini (${e.message}). Aplicando validación inteligente local...</div>`;
    }
  }

  const minTarget = lvl === "C1" ? 22 : lvl === "B2" ? 16 : lvl === "B1" ? 12 : 8;
  const issues = [];
  let score = 4;

  if (!/^[A-Z]/.test(raw)) { issues.push("Empieza la oración con mayúscula."); score--; }
  if (!/[.!?]$/.test(raw)) { issues.push("Termina con puntuación final (. ! ?)."); score--; }
  if (/\bmexico\b/.test(raw) || /\benglish\b/.test(raw)) { issues.push("Escribe en mayúscula nombres propios e idiomas ('Mexico', 'English')."); score--; }
  if (/\bi\b/.test(raw)) { issues.push("El pronombre 'I' siempre va en mayúscula."); score--; }
  if (words.length < minTarget) { issues.push(`Para nivel ${lvl}, intenta ampliar tu respuesta (llevas ${words.length} palabras, meta sugerida: ${minTarget}+).`); }

  const lower = raw.toLowerCase();
  const levelHints = {
    B1: ["have", "has", "used to", "if ", "would", "since", "for ", "was ", "were "],
    B2: ["despite", "although", "however", "would have", "had ", "suggest", "avoid", "carry out"],
    C1: ["not only", "rarely", "seldom", "having ", "nevertheless", "moreover", "ought to", "essential that"]
  };
  const markers = levelHints[lvl] || [];
  const hitMarkers = markers.filter(m => lower.includes(m));
  if (markers.length && hitMarkers.length === 0) {
    issues.push(`No detecté estructuras características de ${lvl} (por ejemplo: ${markers.slice(0, 3).join(", ")}).`);
  }

  const contentPts = words.length >= minTarget ? 4 : 3;
  const commPts = issues.length <= 1 ? 4 : 3;
  const orgPts = (/[.!?]/.test(raw) && words.length >= 10) ? 4 : 3;
  const langPts = Math.max(2, Math.min(5, score + (hitMarkers.length ? 1 : 0)));

  if (issues.length === 0) {
    addXp(25);
    fb.innerHTML = `<div class="feedback fb-ok">🎉 ¡Excelente redacción ${lvl}! Estimación local Cambridge: Content ${contentPts}/5 • Communicative Achievement ${commPts}/5 • Organisation ${orgPts}/5 • Language ${langPts}/5.</div>`;
    celebrate("¡Redacción validada!");
  } else {
    fb.innerHTML = `<div class="feedback fb-warn">Estimación local ${lvl}: Content ${contentPts}/5 • Communicative Achievement ${commPts}/5 • Organisation ${orgPts}/5 • Language ${langPts}/5.<br><br><strong>Mejoras sugeridas:</strong><br>• ${issues.join("<br>• ")}</div>`;
  }
}

function renderSpeaking() {
  const u = currentUnit();
  const secure = window.isSecureContext || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  document.getElementById("tab-speaking").innerHTML = `
    <h3 style="margin-top:0;">🎙️ Hablar y Validar Pronunciación (${u.title})</h3>
    ${!secure ? `<div class="feedback fb-warn">⚠️ Contexto local sin HTTPS. Usa Chrome en HTTPS o el micrófono del teclado para transcribir.</div>` : ""}
    <div class="subcard">
      <div style="font-size:1.08rem;font-weight:700;">${u.speakingTarget}</div>
      <div class="tri-es">🗣 ${u.speakingEs}</div>
    </div>
    <div class="row">
      <button onclick="speakText('${u.speakingTarget.replace(/'/g,"\\'")}',0.95,'oliver')">🔊 Escuchar modelo</button>
      <button class="ok" onclick="startMic()">🎤 Hablar ahora</button>
    </div>
    <textarea id="micText" rows="2" placeholder="Aquí aparecerá lo que te escuche el micrófono..." style="margin-top:10px;"></textarea>
    <div class="row"><button class="sec" onclick="compareSpeech()">Comparar palabra por palabra</button></div>
    <div id="micFb"></div>
  `;
}

function startMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("micFb");
  if (!SR) {
    fb.innerHTML = '<div class="feedback fb-err">Tu navegador no soporta Web Speech API aquí. Usa Chrome en HTTPS o el micrófono del teclado.</div>';
    return;
  }
  const rec = new SR();
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  fb.innerHTML = '<div class="feedback fb-info">🎤 Escuchando... habla con claridad.</div>';
  rec.onresult = (e) => {
    document.getElementById("micText").value = e.results[0][0].transcript;
    compareSpeech();
  };
  rec.onerror = (e) => {
    fb.innerHTML = `<div class="feedback fb-err">Error de micrófono (${e.error}). Verifica permisos o usa el micrófono del teclado.</div>`;
  };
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
    addXp(20);
    fb.innerHTML = `<div class="feedback fb-ok">🎉 ¡Todas las palabras coinciden! (+20 XP)<br>${chips}</div>`;
    celebrate("¡Excelente pronunciación!");
  } else {
    missing.forEach(w => addToReview(w, "", "Speaking " + currentUnit().id));
    fb.innerHTML = `<div class="feedback fb-err">Revisa estas palabras: <strong>${missing.join(", ") || "sin coincidencia"}</strong> (se añadieron a Repaso).<br>${chips}</div>`;
  }
}

function getActiveExam(u) {
  return state.aiExams[u.id] || u.exam;
}

function normalizeExam(ex) {
  const mcqList = Array.isArray(ex.mcq) ? ex.mcq : (ex.mcq ? [ex.mcq] : []);
  const clozeList = Array.isArray(ex.openCloze) ? ex.openCloze : (ex.openCloze ? [ex.openCloze] : []);
  const wfList = Array.isArray(ex.wordForm) ? ex.wordForm : (ex.wordForm ? [ex.wordForm] : []);
  const kwtList = Array.isArray(ex.kwt) ? ex.kwt : (ex.kwt ? [ex.kwt] : []);
  const extraList = Array.isArray(ex.extraMcq) ? ex.extraMcq : [];
  return { mcqList, clozeList, wfList, kwtList, extraList };
}

function renderExam() {
  const u = currentUnit();
  const ex = getActiveExam(u);
  const { mcqList, clozeList, wfList, kwtList, extraList } = normalizeExam(ex);

  document.getElementById("tab-exam").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <h3 style="margin:0;">🏆 Examen Cambridge Use of English — ${u.title}</h3>
      <div class="row" style="margin:0;">
        ${state.aiExams[u.id] ? `<button class="sec sm" onclick="restoreDefaultExam()">↺ Restaurar base</button>` : ""}
        <button class="ai sm" onclick="generateAIExam()">✨ Generar 5 preguntas nuevas de esta unidad con IA</button>
      </div>
    </div>

    ${mcqList.map((m, i) => `
      <div class="subcard" style="margin-top:${i===0?12:0}px;">
        <span class="tag">Part 1 • Multiple Choice #${i + 1}</span>
        <div><strong>${m.q}</strong></div>
        ${m.opts.map((o, j) => `<label class="exam-opt"><input type="radio" name="ex_mcq_${i}" value="${j}" /> <span>${o}</span></label>`).join("")}
      </div>
    `).join("")}

    ${clozeList.map((c, i) => `
      <div class="subcard">
        <span class="tag">Part 2 • Open Cloze #${i + 1}</span>
        <div><strong>${c.text}</strong></div>
        <input type="text" id="ex_cloze_${i}" placeholder="Tu palabra..." style="margin-top:6px;" />
      </div>
    `).join("")}

    ${wfList.map((w, i) => `
      <div class="subcard">
        <span class="tag">Part 3 • Word Formation #${i + 1}</span>
        <div><strong>${w.prompt}</strong> <span class="tag">${w.root}</span></div>
        <input type="text" id="ex_wf_${i}" placeholder="Forma derivada..." style="margin-top:6px;" />
      </div>
    `).join("")}

    ${kwtList.map((k, i) => `
      <div class="subcard">
        <span class="tag">Part 4 • Key Word Transformation #${i + 1}</span>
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
  const u = currentUnit();
  delete state.aiExams[u.id];
  saveState();
  renderExam();
}

function gradeExam() {
  const u = currentUnit();
  const ex = getActiveExam(u);
  const { mcqList, clozeList, wfList, kwtList, extraList } = normalizeExam(ex);
  let score = 0;
  const total = mcqList.length + clozeList.length + wfList.length + kwtList.length + extraList.length;
  const notes = [];

  mcqList.forEach((m, i) => {
    const sel = document.querySelector(`input[name="ex_mcq_${i}"]:checked`);
    if (sel && Number(sel.value) === Number(m.ans)) {
      score++;
      notes.push(`✅ Part 1 MCQ #${i + 1}: ` + m.exp);
    } else {
      notes.push(`❌ Part 1 MCQ #${i + 1}: Respuesta correcta <strong>` + m.opts[m.ans] + "</strong>. " + m.exp);
      addToReview(m.opts[m.ans], "", "MCQ " + u.id);
    }
  });

  clozeList.forEach((c, i) => {
    const cz = (document.getElementById(`ex_cloze_${i}`).value || "").trim().toLowerCase();
    const czAns = (c.ans || []).map(a => String(a).toLowerCase());
    if (cz && czAns.includes(cz)) {
      score++;
      notes.push(`✅ Part 2 Open Cloze #${i + 1}: ` + c.exp);
    } else {
      notes.push(`❌ Part 2 Open Cloze #${i + 1}: Era <strong>` + (c.ans[0] || "") + "</strong>. " + c.exp);
      if (c.ans[0]) addToReview(c.ans[0], "", "Open Cloze " + u.id);
    }
  });

  wfList.forEach((w, i) => {
    const wf = (document.getElementById(`ex_wf_${i}`).value || "").trim().toLowerCase();
    const wfAns = (w.ans || []).map(a => String(a).toLowerCase());
    if (wf && wfAns.includes(wf)) {
      score++;
      notes.push(`✅ Part 3 Word Formation #${i + 1}: ` + w.exp);
    } else {
      notes.push(`❌ Part 3 Word Formation #${i + 1}: Era <strong>` + (w.ans[0] || "") + "</strong>. " + w.exp);
      if (w.ans[0]) addToReview(w.ans[0], "", "Word Formation " + u.id);
    }
  });

  kwtList.forEach((k, i) => {
    const kw = (document.getElementById(`ex_kwt_${i}`).value || "").trim().toLowerCase().replace(/\s+/g, " ");
    const kwAns = (k.ans || []).map(a => String(a).toLowerCase().replace(/\s+/g, " "));
    if (kw && kwAns.includes(kw)) {
      score++;
      notes.push(`✅ Part 4 KWT #${i + 1}: ` + k.exp);
    } else {
      notes.push(`❌ Part 4 KWT #${i + 1}: Era <strong>` + (k.ans[0] || "") + "</strong>. " + k.exp);
      addToReview(String(k.key || "").toLowerCase(), "", "KWT " + u.id);
    }
  });

  extraList.forEach((q, k) => {
    const picked = document.querySelector(`input[name="ex_extra_${k}"]:checked`);
    if (picked && Number(picked.value) === Number(q.ans)) {
      score++;
      notes.push(`✅ Extra IA #${k + 1}: ` + q.exp);
    } else {
      notes.push(`❌ Extra IA #${k + 1}: Era <strong>` + q.opts[q.ans] + "</strong>. " + q.exp);
      addToReview(q.opts[q.ans], "", "Extra IA " + u.id);
    }
  });

  const passed = total > 0 && score >= Math.ceil(total * 0.75);
  document.getElementById("examFb").innerHTML = `<div class="feedback ${passed?"fb-ok":"fb-err"}">Puntaje: <strong>${score}/${total}</strong><br>${notes.join("<br>")}</div>`;
  if (passed) markUnitDone(u.id);
}

async function generateAIExam() {
  if (!state.apiKey) { openApiModal(); return; }
  const fb = document.getElementById("examFb");
  if (fb) fb.innerHTML = '<div class="feedback fb-info">⏳ Generando 5 preguntas nuevas de esta unidad con Gemini 2.5 Flash...</div>';
  try {
    const u = currentUnit();
    const prompt = [
      `Genera un JSON estricto con 5 preguntas nuevas de examen Cambridge Use of English para nivel ${currentLevel().id}, unidad "${u.title}" (${u.topics}).`,
      `Estructura exacta:`,
      `{"mcq":[{"q":"...","opts":["a","b","c"],"ans":0,"exp":"..."}],"openCloze":[{"text":"... ___ ...","ans":["word"],"exp":"..."}],"wordForm":[{"prompt":"... ___ ...","root":"RAIZ","ans":["word"],"exp":"..."}],"kwt":[{"orig":"...","key":"WORD","prefix":"...","suffix":"...","ans":["..."],"exp":"..."}],"extraMcq":[{"q":"...","opts":["a","b","c"],"ans":1,"exp":"..."}]}`
    ].join("\n");
    const generated = await callGemini(prompt, true);
    if (!generated || !generated.mcq || !generated.openCloze || !generated.wordForm) throw new Error("ESTRUCTURA_INVALIDA");
    state.aiExams[u.id] = generated;
    saveState();
    renderExam();
    const afterFb = document.getElementById("examFb");
    if (afterFb) afterFb.innerHTML = '<div class="feedback fb-ok">✨ Se cargaron 5 preguntas nuevas generadas por IA para esta unidad.</div>';
  } catch (e) {
    alert("Error al generar examen con Gemini: " + e.message);
  }
}

function renderVerbs() {
  document.getElementById("tab-verbs").innerHTML = `
    <h3 style="margin-top:0;">📚 50 Verbos Esenciales de Cambridge</h3>
    <input type="text" id="verbFilter" placeholder="Buscar verbo..." oninput="filterVerbs()" />
    <div class="table-wrap">
      <table id="verbsTable">
        <thead><tr><th>Base</th><th>Pasado</th><th>Participio</th><th>Tipo</th><th>Pronunciación (ES)</th><th>Regla / Grupo</th></tr></thead>
        <tbody>${VERBS.map(v => `
          <tr>
            <td><strong>${v[0]}</strong> <button class="sec sm" onclick="speakText('${v[0]}, ${v[1]}, ${v[2]}',0.9,'oliver')">🔊</button></td>
            <td>${v[1]}</td>
            <td>${v[2]}</td>
            <td>${v[3]}</td>
            <td>${v[4]}</td>
            <td>${v[5]}</td>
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
  const sorted = state.reviewQueue
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => (a.item.nextReview || 0) - (b.item.nextReview || 0));

  sec.innerHTML = `
    <h3 style="margin-top:0;">🧠 Repaso Espaciado (${state.reviewQueue.length})</h3>
    ${sorted.map(({ item, idx }) => {
      const due = (item.nextReview || 0) <= now;
      const days = item.intervalDays || 1;
      return `
        <div class="hist-item ${due?"hist-bad":"hist-ok"}">
          <span>
            <strong>${item.word}</strong>
            ${item.pron ? "• " + item.pron : ""}
            ${item.mean ? "— " + item.mean : ""}
            <span class="tag">${due ? "Toca hoy" : "En " + days + "d"}</span>
            <span class="tag">fallos: ${item.count || 1}</span>
          </span>
          <div>
            <button class="sec sm" onclick="speakText('${String(item.word).replace(/'/g,"\\'")}',0.85,'oliver')">🔊</button>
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
  item.intervalDays = 1;
  item.count = (item.count || 1) + 1;
  item.nextReview = Date.now() + 86400000;
  saveState();
  renderReview();
}

function masterWord(idx) {
  const item = state.reviewQueue[idx];
  if (!item) return;
  const nextInterval = Math.min(30, (item.intervalDays || 1) * 2);
  if (nextInterval >= 16) {
    state.reviewQueue.splice(idx, 1);
  } else {
    item.intervalDays = nextInterval;
    item.nextReview = Date.now() + nextInterval * 86400000;
  }
  addXp(15);
  saveState();
  renderReview();
}

function renderBadges() {
  const doneCore = coreCompletedCount();
  const pct = Math.round((doneCore / 20) * 100);
  const b1Done = ["B1-U1","B1-U2","B1-U3","B1-U4"].filter(id => state.completedUnits.includes(id)).length;
  const b2Done = ["B2-U1","B2-U2","B2-U3","B2-U4"].filter(id => state.completedUnits.includes(id)).length;
  const c1Done = ["C1-U1","C1-U2","C1-U3","C1-U4"].filter(id => state.completedUnits.includes(id)).length;

  document.getElementById("tab-badges").innerHTML = `
    <h3 style="margin-top:0;">🏅 Logros e Insignias B1 → C1</h3>
    <div class="subcard">
      <strong>Progreso Oficial A1 → C1: ${doneCore}/20 unidades (${pct}%)</strong>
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
  btn.onclick = () => {
    stopSpeech(true);
    state.tab = btn.dataset.tab;
    saveState();
    renderAll();
  };
});

const notesArea = document.getElementById("notesArea");
notesArea.value = state.notes || "";
notesArea.oninput = () => {
  state.notes = notesArea.value;
  saveState();
};

function toggleNotes() {
  document.getElementById("notesCard").classList.toggle("hidden");
}

function resetProgress() {
  if (!confirm("¿Reiniciar todo el progreso?")) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("arena_v5_state");
  location.reload();
}

initDictation(false);
renderAll();
