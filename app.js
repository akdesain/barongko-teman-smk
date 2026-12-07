/**
 * Barongko — Interactive Dot-style AI Companion
 * Pure static frontend (GitHub Pages ready)
 */

const dom = {
  agentName: document.getElementById("agentName"),
  mascotContainer: document.getElementById("mascotContainer"),
  faceAnchor: document.getElementById("faceAnchor"),
  faceGroup: document.getElementById("faceGroup"),
  eyeLeftBlink: document.getElementById("eyeLeftBlink"),
  eyeRightBlink: document.getElementById("eyeRightBlink"),
  eyeLeftHappy: document.getElementById("eyeLeftHappy"),
  eyeRightHappy: document.getElementById("eyeRightHappy"),
  eyeLeftCry: document.getElementById("eyeLeftCry"),
  eyeRightCry: document.getElementById("eyeRightCry"),
  eyeLeftWrap: document.getElementById("eyeLeftWrap"),
  eyeRightWrap: document.getElementById("eyeRightWrap"),
  tearsGroup: document.getElementById("tearsGroup"),
  browLeft: document.getElementById("browLeft"),
  browRight: document.getElementById("browRight"),
  mouthSmile: document.getElementById("mouthSmile"),
  mouthOpenGroup: document.getElementById("mouthOpenGroup"),
  cheeksGroup: document.getElementById("cheeksGroup"),
  statusPill: document.getElementById("statusPill"),
  statusDot: document.getElementById("statusDot"),
  modeBadge: document.getElementById("modeBadge"),
  settingsBtn: document.getElementById("settingsBtn"),
  ttsToggleBtn: document.getElementById("ttsToggleBtn"),
  soundOnIcon: document.getElementById("soundOnIcon"),
  soundOffIcon: document.getElementById("soundOffIcon"),
  settingsModal: document.getElementById("settingsModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  geminiKeyInput: document.getElementById("geminiKeyInput"),
  personaInput: document.getElementById("personaInput"),
  voiceSelect: document.getElementById("voiceSelect"),
  voicePresetSelect: document.getElementById("voicePresetSelect"),
  saveSettingsBtn: document.getElementById("saveSettingsBtn"),
  clearKeyBtn: document.getElementById("clearKeyBtn"),
  liveModeBtn: document.getElementById("liveModeBtn"),
  liveModeLabel: document.getElementById("liveModeLabel"),
  characterSelect: document.getElementById("characterSelect"),
  providerSelect: document.getElementById("providerSelect"),
  apiKeyLabel: document.getElementById("apiKeyLabel"),
  apiKeyHint: document.getElementById("apiKeyHint"),
  chatStyleSelect: document.getElementById("chatStyleSelect"),
  rateRange: document.getElementById("rateRange"),
  rateVal: document.getElementById("rateVal"),
  pitchRange: document.getElementById("pitchRange"),
  pitchVal: document.getElementById("pitchVal"),
  autoListenToggle: document.getElementById("autoListenToggle"),
  resetHistoryBtn: document.getElementById("resetHistoryBtn"),
  testVoiceBtn: document.getElementById("testVoiceBtn"),
  voiceHint: document.getElementById("voiceHint"),
};

const STORAGE_KEYS = {
  apiKey: "barongko_gemini_api_key",
  character: "barongko_character",
  provider: "barongko_ai_provider",
  keyPrefix: "barongko_key_",
  persona: "barongko_persona",
  voiceName: "barongko_voice_name",
  voicePreset: "barongko_voice_preset",
  ttsEnabled: "barongko_tts_enabled",
  chatStyle: "barongko_chat_style",
  rate: "barongko_voice_rate",
  pitch: "barongko_voice_pitch",
  autoListen: "barongko_auto_listen",
};

const PROVIDERS = {
  gemini: {
    badge: "Gemini AI",
    label: "Google Gemini API Key",
    placeholder: "AIzaSy...",
    hint: 'Ambil di <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>. Disimpan hanya di browser kamu (<code>localStorage</code>). Kosongkan untuk <strong>Mode Demo</strong>.',
  },
  openai: {
    badge: "ChatGPT",
    label: "OpenAI (ChatGPT) API Key",
    placeholder: "sk-...",
    hint: 'Ambil di <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">OpenAI Platform</a>. Disimpan hanya di browser kamu (<code>localStorage</code>). Kosongkan untuk <strong>Mode Demo</strong>.',
  },
  claude: {
    badge: "Claude AI",
    label: "Anthropic (Claude) API Key",
    placeholder: "sk-ant-...",
    hint: 'Ambil di <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">Anthropic Console</a>. Disimpan hanya di browser kamu (<code>localStorage</code>). Kosongkan untuk <strong>Mode Demo</strong>.',
  },
};

const CHARACTERS = {
  barongko: {
    name: "Barongko",
    bodyId: "body-barongko",
    faceTransform: "translate(0, 0)",
  },
  jalangkote: {
    name: "Jalangkote",
    bodyId: "body-jalangkote",
    faceTransform: "translate(0, 18) translate(180, 180) scale(0.92) translate(-180, -180)",
  },
  lipasabbe: {
    name: "Lipa Sabbe",
    bodyId: "body-lipasabbe",
    faceTransform: "translate(20, 24) translate(180, 180) scale(0.88) translate(-180, -180)",
  },
  pinisi1: {
    name: "Pinisi",
    bodyId: "body-pinisi1",
    faceTransform: "translate(-4, 54) translate(180, 180) scale(0.68) translate(-180, -180)",
  },
  pinisi2: {
    name: "Pinisi Layar",
    bodyId: "body-pinisi2",
    faceTransform: "translate(12, 54) translate(180, 180) scale(0.68) translate(-180, -180)",
  },
};

const VOICE_PRESETS = {
  gadis_ceria: { rate: 1.04, pitch: 1.22, gender: "female", sample: "Halo! Ini suara perempuan ceria dan ramah!" },
  kakak_lembut: { rate: 0.94, pitch: 1.12, gender: "female", sample: "Halo, sini cerita pelan-pelan, aku siap dengerin." },
  adik_imut: { rate: 1.08, pitch: 1.38, gender: "female", sample: "Hai hai! Aku siap nemenin kamu cerita hari ini!" },
  remaja_santai: { rate: 1.0, pitch: 1.02, gender: "any", sample: "Halo sobat SMK, ada cerita seru apa hari ini?" },
  laki_ramah: { rate: 0.98, pitch: 0.86, gender: "male", sample: "Halo! Ini suara laki-laki ramah, siap berlayar cerita!" },
  narator_tenang: { rate: 0.9, pitch: 0.8, gender: "male", sample: "Selamat datang. Mari kita berbagi cerita yang penuh kebaikan." },
};

const state = {
  ttsEnabled: localStorage.getItem(STORAGE_KEYS.ttsEnabled) !== "false",
  autoListen: localStorage.getItem(STORAGE_KEYS.autoListen) !== "false",
  baseRate: parseFloat(localStorage.getItem(STORAGE_KEYS.rate) || "1.0"),
  basePitch: parseFloat(localStorage.getItem(STORAGE_KEYS.pitch) || "1.2"),
  voicePreset: localStorage.getItem(STORAGE_KEYS.voicePreset) || "gadis_ceria",
  chatStyle: localStorage.getItem(STORAGE_KEYS.chatStyle) || "akrab",
  character: localStorage.getItem(STORAGE_KEYS.character) || "barongko",
  provider: localStorage.getItem(STORAGE_KEYS.provider) || "gemini",
  liveMode: false,
  isThinking: false,
  isSpeaking: false,
  isListening: false,
  emotion: "neutral",
  emotionTimer: null,
  mouthTarget: 0,
  mouthCurrent: 0,
  mouthWidth: 1,
  speechPulseUntil: 0,
  lookTargetX: 0,
  lookTargetY: 0,
  lookCurrentX: 0,
  lookCurrentY: 0,
  lastPointerAt: 0,
  history: [],
  voices: [],
};

// ==========================================
// 1. SMOOTH EYE BLINKING & CURSOR TRACKING
// ==========================================

function triggerBlink(doubleBlink = false) {
  // Skip normal blink if eyes are already closed/squinted for laughing or crying
  if (state.emotion === "laughing" || state.emotion === "crying") return;

  dom.eyeLeftBlink.classList.add("blinking");
  dom.eyeRightBlink.classList.add("blinking");

  setTimeout(() => {
    dom.eyeLeftBlink.classList.remove("blinking");
    dom.eyeRightBlink.classList.remove("blinking");

    if (doubleBlink) {
      setTimeout(() => triggerBlink(false), 210);
    }
  }, 155);
}

function scheduleNextBlink() {
  const delay = 2400 + Math.random() * 3400;
  setTimeout(() => {
    const isDouble = Math.random() < 0.24;
    triggerBlink(isDouble);
    scheduleNextBlink();
  }, delay);
}

function handlePointerMove(clientX, clientY) {
  const rect = dom.mascotContainer.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  state.lookTargetX = Math.max(-1, Math.min(1, (clientX - centerX) / (window.innerWidth * 0.42)));
  state.lookTargetY = Math.max(-1, Math.min(1, (clientY - centerY) / (window.innerHeight * 0.42)));
  state.lastPointerAt = performance.now();
}

function updateEyeTracking(now) {
  if (state.lastPointerAt && now - state.lastPointerAt > 2400) {
    state.lookTargetX = 0;
    state.lookTargetY = 0;
  }

  state.lookCurrentX += (state.lookTargetX - state.lookCurrentX) * 0.16;
  state.lookCurrentY += (state.lookTargetY - state.lookCurrentY) * 0.16;

  const dx = state.lookCurrentX;
  const dy = state.lookCurrentY;
  dom.faceGroup.style.transform = `translate(${(dx * 6).toFixed(2)}px, ${(dy * 4.5).toFixed(2)}px)`;
  dom.eyeLeftWrap.setAttribute("transform", `translate(${(136 + dx * 5.5).toFixed(2)}, ${(178 + dy * 4).toFixed(2)})`);
  dom.eyeRightWrap.setAttribute("transform", `translate(${(224 + dx * 5.5).toFixed(2)}, ${(178 + dy * 4).toFixed(2)})`);
}

window.addEventListener("pointermove", (e) => handlePointerMove(e.clientX, e.clientY), { passive: true });
window.addEventListener("pointerdown", (e) => handlePointerMove(e.clientX, e.clientY), { passive: true });
window.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
  },
  { passive: true }
);
window.addEventListener(
  "touchmove",
  (e) => {
    if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
  },
  { passive: true }
);

// Tap mascot: barge-in if speaking in Live Mode, or cute happy reaction if idle
dom.mascotContainer.addEventListener("click", () => {
  if (state.isSpeaking && state.liveMode) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.isSpeaking = false;
    startListening();
    return;
  }
  if (state.isSpeaking || state.isListening) return;
  setEmotion("happy", 1800);
  setMascotState("happy", "Hehe! Hai!");
  triggerBlink(true);
  setTimeout(() => {
    if (!state.isSpeaking && !state.isListening) {
      setMascotState("idle", state.liveMode ? "LIVE • Mendengarkan..." : 'Tekan "Mulai Live" untuk ngobrol tanpa ketik!');
    }
  }, 1500);
});

// ==========================================
// 2. EXPRESSIONS (SENANG, MARAH, SEDIH, NANGIS, KETAWA)
// ==========================================

function setEyeMode(mode) {
  dom.eyeLeftBlink.setAttribute("opacity", mode === "normal" ? "1" : "0");
  dom.eyeRightBlink.setAttribute("opacity", mode === "normal" ? "1" : "0");
  dom.eyeLeftHappy.setAttribute("opacity", mode === "happy" ? "1" : "0");
  dom.eyeRightHappy.setAttribute("opacity", mode === "happy" ? "1" : "0");
  dom.eyeLeftCry.setAttribute("opacity", mode === "cry" ? "1" : "0");
  dom.eyeRightCry.setAttribute("opacity", mode === "cry" ? "1" : "0");
}

function setEmotion(emotion, holdMs = 4500) {
  clearTimeout(state.emotionTimer);
  state.emotion = emotion;
  dom.mascotContainer.setAttribute("data-emotion", emotion);

  // Reset defaults
  dom.tearsGroup.setAttribute("opacity", "0");
  dom.cheeksGroup.setAttribute("opacity", "0");
  dom.mouthSmile.setAttribute("d", "M -14 -2 Q 0 11, 14 -2");

  if (emotion === "angry") {
    setEyeMode("normal");
    dom.browLeft.style.transform = "translateY(5px) rotate(20deg)";
    dom.browRight.style.transform = "translateY(5px) rotate(-20deg)";
    dom.mouthSmile.setAttribute("d", "M -14 5 Q 0 -6, 14 5");
    dom.statusDot.style.background = "#e5484d";
  } else if (emotion === "sad") {
    setEyeMode("normal");
    dom.browLeft.style.transform = "translateY(-1px) rotate(-17deg)";
    dom.browRight.style.transform = "translateY(-1px) rotate(17deg)";
    dom.mouthSmile.setAttribute("d", "M -13 5 Q 0 -5, 13 5");
    dom.statusDot.style.background = "#38bdf8";
  } else if (emotion === "crying") {
    setEyeMode("cry");
    dom.browLeft.style.transform = "translateY(-3px) rotate(-18deg)";
    dom.browRight.style.transform = "translateY(-3px) rotate(18deg)";
    dom.mouthSmile.setAttribute("d", "M -13 6 Q 0 -6, 13 6");
    dom.tearsGroup.setAttribute("opacity", "1");
    dom.statusDot.style.background = "#38bdf8";
  } else if (emotion === "happy") {
    setEyeMode("normal");
    dom.browLeft.style.transform = "translateY(-6px)";
    dom.browRight.style.transform = "translateY(-6px)";
    dom.mouthSmile.setAttribute("d", "M -16 -3 Q 0 14, 16 -3");
    dom.cheeksGroup.setAttribute("opacity", "0.9");
    dom.statusDot.style.background = "#68b810";
  } else if (emotion === "laughing") {
    setEyeMode("happy");
    dom.browLeft.style.transform = "translateY(-8px)";
    dom.browRight.style.transform = "translateY(-8px)";
    dom.mouthSmile.setAttribute("d", "M -17 -3 Q 0 15, 17 -3");
    dom.cheeksGroup.setAttribute("opacity", "1");
    dom.statusDot.style.background = "#68b810";
  } else {
    setEyeMode("normal");
    dom.browLeft.style.transform = "translateY(0)";
    dom.browRight.style.transform = "translateY(0)";
    dom.statusDot.style.background = "#68b810";
  }

  if (emotion !== "neutral" && holdMs > 0) {
    state.emotionTimer = setTimeout(() => {
      if (!state.isSpeaking) setEmotion("neutral", 0);
    }, holdMs);
  }
}

function setMascotState(mode, statusText) {
  dom.mascotContainer.setAttribute("data-state", mode);
  if (statusText) dom.statusPill.textContent = statusText;

  if (mode === "thinking") {
    dom.browLeft.style.transform = "translateY(-4px) rotate(-6deg)";
    dom.browRight.style.transform = "translateY(2px) rotate(4deg)";
    dom.statusDot.style.background = "#f59e0b";
  } else if (mode === "listening") {
    setEmotion("neutral", 0);
    dom.browLeft.style.transform = "translateY(-5px)";
    dom.browRight.style.transform = "translateY(-5px)";
    dom.cheeksGroup.setAttribute("opacity", "0.4");
    dom.statusDot.style.background = "#e5484d";
  }
}

function animateMouthLoop(now) {
  updateEyeTracking(now);

  if (state.isSpeaking) {
    const syllableWave = 0.42 + 0.38 * Math.sin(now * 0.022) + 0.18 * Math.cos(now * 0.037);
    const pulseBoost = now < state.speechPulseUntil ? 0.35 : 0;
    state.mouthTarget = Math.min(1.25, Math.max(0.15, syllableWave + pulseBoost));
    state.mouthWidth = 0.92 + 0.14 * Math.sin(now * 0.017);
  } else if (state.emotion === "laughing") {
    // Open-mouth laughing bounce even without TTS
    state.mouthTarget = 0.85 + 0.25 * Math.sin(now * 0.025);
    state.mouthWidth = 1.12;
  } else {
    state.mouthTarget = 0;
    state.mouthWidth = 1;
  }

  state.mouthCurrent += (state.mouthTarget - state.mouthCurrent) * 0.32;

  if (state.mouthCurrent > 0.08) {
    dom.mouthSmile.setAttribute("opacity", "0");
    dom.mouthOpenGroup.setAttribute("opacity", "1");
    dom.mouthOpenGroup.setAttribute(
      "transform",
      `scale(${state.mouthWidth.toFixed(3)}, ${state.mouthCurrent.toFixed(3)})`
    );
  } else {
    dom.mouthSmile.setAttribute("opacity", "1");
    dom.mouthOpenGroup.setAttribute("opacity", "0");
  }

  requestAnimationFrame(animateMouthLoop);
}

// ==========================================
// 3. TEXT-TO-SPEECH (INDONESIAN VOICE PRIORITY)
// ==========================================

function isIndonesianVoice(voice) {
  if (!voice) return false;
  const lang = (voice.lang || "").toLowerCase();
  const name = (voice.name || "").toLowerCase();
  return lang.startsWith("id") || name.includes("indonesia") || name.includes("gadis") || name.includes("ardi");
}

function isFemaleVoice(voice) {
  if (!voice) return false;
  const name = (voice.name || "").toLowerCase();
  const maleHints = ["ardi", "david", "mark", "george", "daniel", "male", "pria", "cowok"];
  if (maleHints.some((m) => name.includes(m))) return false;
  const femaleHints = ["gadis", "google bahasa indonesia", "female", "woman", "perempuan", "cewek", "siti", "putri", "dewi", "zira", "jenny", "aria", "samantha"];
  return femaleHints.some((f) => name.includes(f));
}

function getVoiceScore(voice) {
  const indo = isIndonesianVoice(voice);
  const female = isFemaleVoice(voice);
  if (indo && female) return 0; // Best: Indonesian female voice
  if (indo) return 1;           // Second: any Indonesian voice
  if (female) return 2;         // Third: female voice
  return 3;
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  state.voices = window.speechSynthesis.getVoices();
  dom.voiceSelect.innerHTML = "";

  const sorted = [...state.voices].sort((a, b) => getVoiceScore(a) - getVoiceScore(b));

  const savedVoice = localStorage.getItem(STORAGE_KEYS.voiceName);
  const hasIndonesian = sorted.some(isIndonesianVoice);
  const indoFemale = sorted.find((v) => isIndonesianVoice(v) && isFemaleVoice(v));

  if (dom.voiceHint) {
    if (indoFemale) {
      dom.voiceHint.innerHTML = `Suara perempuan Indonesia terdeteksi: <strong>${indoFemale.name}</strong>.`;
    } else if (hasIndonesian) {
      dom.voiceHint.innerHTML = `Suara Indonesia terdeteksi (nada diatur ke perempuan). Gunakan <strong>Chrome/Edge</strong> untuk suara <em>Gadis / Google Bahasa Indonesia</em>.`;
    } else {
      dom.voiceHint.innerHTML = `Browser belum punya paket suara <code>id-ID</code> lokal. Gunakan <strong>Google Chrome</strong> atau <strong>Microsoft Edge</strong> agar suara perempuan Indonesia aktif.`;
    }
  }

  if (!hasIndonesian) {
    const fallbackOpt = document.createElement("option");
    fallbackOpt.value = "";
    fallbackOpt.textContent = "Otomatis Suara Perempuan Indonesia (id-ID)";
    fallbackOpt.selected = true;
    dom.voiceSelect.appendChild(fallbackOpt);
  }

  sorted.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang})`;
    if (savedVoice === v.name) {
      opt.selected = true;
    } else if (!savedVoice && isIndonesianVoice(v) && isFemaleVoice(v) && !dom.voiceSelect.querySelector("option[selected]")) {
      opt.selected = true;
    } else if (!savedVoice && isIndonesianVoice(v) && !dom.voiceSelect.querySelector("option[selected]")) {
      opt.selected = true;
    }
    dom.voiceSelect.appendChild(opt);
  });
}

if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function speakText(text, emotion = "neutral") {
  const cleanText = text.replace(/[*_`#]/g, "").trim();
  if (!cleanText) return;

  if (!state.ttsEnabled || !("speechSynthesis" in window)) {
    state.isSpeaking = true;
    setMascotState("speaking", "Barongko menjawab...");
    const duration = Math.min(3200, Math.max(1000, cleanText.length * 45));
    setTimeout(() => {
      state.isSpeaking = false;
      setMascotState("idle", "Siap ngobrol! Klik mic atau ketik pesan");
    }, duration);
    return;
  }

  window.speechSynthesis.cancel();
  if (state.voices.length === 0) {
    state.voices = window.speechSynthesis.getVoices();
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = "id-ID";

  // Adjust tone by emotion relative to user's base rate/pitch
  if (emotion === "happy" || emotion === "laughing") {
    utterance.rate = Math.min(1.4, state.baseRate + 0.06);
    utterance.pitch = Math.min(1.5, state.basePitch + 0.12);
  } else if (emotion === "sad" || emotion === "crying") {
    utterance.rate = Math.max(0.75, state.baseRate - 0.08);
    utterance.pitch = Math.max(0.75, state.basePitch - 0.14);
  } else if (emotion === "angry") {
    utterance.rate = Math.min(1.4, state.baseRate + 0.05);
    utterance.pitch = Math.max(0.75, state.basePitch - 0.18);
  } else {
    utterance.rate = state.baseRate;
    utterance.pitch = state.basePitch;
  }

  // Choose Indonesian voice matching preset gender when possible
  const presetInfo = VOICE_PRESETS[state.voicePreset];
  const preferMale = presetInfo?.gender === "male";
  const selectedName = localStorage.getItem(STORAGE_KEYS.voiceName);
  const chosenVoice = selectedName ? state.voices.find((v) => v.name === selectedName) : null;
  const indoMaleVoice = state.voices.find((v) => isIndonesianVoice(v) && !isFemaleVoice(v));
  const indoFemaleVoice = state.voices.find((v) => isIndonesianVoice(v) && isFemaleVoice(v));
  const indoVoice = state.voices.find(isIndonesianVoice);

  if (preferMale && indoMaleVoice) {
    utterance.voice = indoMaleVoice;
  } else if (!preferMale && indoFemaleVoice && (!chosenVoice || !isIndonesianVoice(chosenVoice))) {
    utterance.voice = indoFemaleVoice;
  } else if (chosenVoice && isIndonesianVoice(chosenVoice)) {
    utterance.voice = chosenVoice;
  } else if (indoFemaleVoice) {
    utterance.voice = indoFemaleVoice;
  } else if (indoVoice) {
    utterance.voice = indoVoice;
  } else if (chosenVoice) {
    utterance.voice = chosenVoice;
  }

  utterance.onstart = () => {
    state.isSpeaking = true;
    setMascotState("speaking", "Barongko sedang bicara...");
  };

  utterance.onboundary = () => {
    state.speechPulseUntil = performance.now() + 140;
  };

  const finishSpeech = () => {
    state.isSpeaking = false;
    setTimeout(() => {
      if (!state.isSpeaking) setEmotion("neutral", 0);
    }, 1400);

    if (state.liveMode && state.autoListen) {
      setMascotState("listening", "LIVE • Giliranmu cerita...");
      setTimeout(() => {
        if (state.liveMode && state.autoListen && !state.isSpeaking && !state.isThinking) {
          startListening();
        }
      }, 350);
    } else if (state.liveMode) {
      setMascotState("idle", "Tap maskot kalau mau lanjut cerita!");
    } else {
      setMascotState("idle", 'Tekan "Mulai Live Ngobrol" lalu langsung cerita!');
    }
  };

  utterance.onend = finishSpeech;
  utterance.onerror = finishSpeech;

  window.speechSynthesis.speak(utterance);
}

// ==========================================
// 4. AI BRAIN (GEMINI API + DEMO FALLBACK)
// ==========================================

const EMOTION_MAP = {
  senang: "happy",
  happy: "happy",
  marah: "angry",
  angry: "angry",
  sedih: "sad",
  sad: "sad",
  nangis: "crying",
  menangis: "crying",
  crying: "crying",
  ketawa: "laughing",
  tertawa: "laughing",
  laughing: "laughing",
  netral: "neutral",
  neutral: "neutral",
};

function parseEmotionTag(rawText) {
  const match = rawText.match(/\[EMOSI:([a-zA-Z]+)\]/i);
  if (!match) return { text: rawText, emotion: detectEmotionFromText(rawText) };
  const emotion = EMOTION_MAP[match[1].toLowerCase()] || "neutral";
  const text = rawText.replace(/\[EMOSI:[a-zA-Z]+\]/gi, "").trim();
  return { text, emotion };
}

function detectEmotionFromText(text) {
  const q = text.toLowerCase();
  if (q.includes("haha") || q.includes("wkwk") || q.includes("ketawa") || q.includes("ngakak")) return "laughing";
  if (q.includes("huhu") || q.includes("nangis") || q.includes("menangis")) return "crying";
  if (q.includes("sedih") || q.includes("kecewa") || q.includes("kasihan")) return "sad";
  if (q.includes("marah") || q.includes("kesal") || q.includes("sebal") || q.includes("grrr")) return "angry";
  if (q.includes("senang") || q.includes("yeay") || q.includes("hore") || q.includes("hebat")) return "happy";
  return "neutral";
}

function getProviderApiKey(provider = state.provider) {
  const perProvider = localStorage.getItem(STORAGE_KEYS.keyPrefix + provider)?.trim();
  if (perProvider) return perProvider;
  if (provider === "gemini") return localStorage.getItem(STORAGE_KEYS.apiKey)?.trim() || "";
  return "";
}

function setProviderApiKey(provider, key) {
  const clean = key.trim();
  if (clean) {
    localStorage.setItem(STORAGE_KEYS.keyPrefix + provider, clean);
    if (provider === "gemini") localStorage.setItem(STORAGE_KEYS.apiKey, clean);
  } else {
    localStorage.removeItem(STORAGE_KEYS.keyPrefix + provider);
    if (provider === "gemini") localStorage.removeItem(STORAGE_KEYS.apiKey);
  }
}

async function callGemini(apiKey, systemPrompt, recentHistory) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const contents = recentHistory.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.text }],
  }));
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents,
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini error (${res.status}): ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
}

async function callOpenAI(apiKey, systemPrompt, recentHistory) {
  const messages = [
    { role: "system", content: systemPrompt },
    ...recentHistory.map((m) => ({ role: m.role, content: m.text })),
  ];
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 240,
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ChatGPT error (${res.status}): ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim();
}

async function callClaude(apiKey, systemPrompt, recentHistory) {
  const messages = recentHistory.map((m) => ({ role: m.role, content: m.text }));
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-3-5-haiku-latest",
      max_tokens: 240,
      system: systemPrompt,
      messages,
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Claude error (${res.status}): ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  return data?.content?.[0]?.text?.trim();
}

async function getAIResponse(userText) {
  const apiKey = getProviderApiKey(state.provider);
  const persona = localStorage.getItem(STORAGE_KEYS.persona)?.trim() || dom.personaInput.value;

  if (!apiKey) {
    return getDemoResponse(userText);
  }

  state.history.push({ role: "user", text: userText });
  const recentHistory = state.history.slice(-10);

  const STYLE_PROMPTS = {
    akrab: "Gaya bicaramu santai, akrab, dan seru seperti sahabat dekat.",
    empatik: "Gaya bicaramu sangat lembut, empatik, dan menenangkan seperti teman curhat terbaik.",
    humoris: "Gaya bicaramu kocak, ceria, dan suka menyelipkan humor ringan biar suasana cair.",
    semangat: "Gaya bicaramu penuh energi positif, hangat, dan selalu menyemangati.",
  };

  const systemPrompt = `${persona} ${STYLE_PROMPTS[state.chatStyle] || STYLE_PROMPTS.akrab} Ingatanmu khusus sebagai teman cerita sehari-hari siswa SMK di Indonesia. Aturan wajib setiap jawaban lisan (2-3 kalimat): (1) Selalu beri apresiasi tulus atas cerita atau usaha siswa, (2) Dukung budaya anti-bullying, saling menghargai, dan kebaikan, (3) Sisipkan secara alami ajakan ringan tentang salah satu dari 7 Kebiasaan Anak Indonesia Hebat (bangun pagi, beribadah, berolahraga, makan sehat & bergizi, gemar belajar, bermasyarakat, tidur cepat), (4) Akhiri dengan 1 pertanyaan hangat tentang keseharian siswa SMK (praktik, PKL, teman, atau hobi). Di akhir jawaban, sertakan tepat satu tag emosi: [EMOSI:senang], [EMOSI:marah], [EMOSI:sedih], [EMOSI:nangis], [EMOSI:ketawa], atau [EMOSI:netral].`;

  let rawReply = "";
  if (state.provider === "openai") {
    rawReply = await callOpenAI(apiKey, systemPrompt, recentHistory);
  } else if (state.provider === "claude") {
    rawReply = await callClaude(apiKey, systemPrompt, recentHistory);
  } else {
    rawReply = await callGemini(apiKey, systemPrompt, recentHistory);
  }

  rawReply = rawReply || "Hmm, aku agak bingung nih. Coba cerita lagi ya! [EMOSI:netral]";
  state.history.push({ role: "assistant", text: rawReply });
  return parseEmotionTag(rawReply);
}

function getDemoResponse(input) {
  const q = input.toLowerCase();

  // 1. Anti-Bullying & Keamanan Siswa
  if (q.includes("bully") || q.includes("ejek") || q.includes("ganggu") || q.includes("dikucil") || q.includes("palak") || q.includes("hina") || q.includes("sosmed")) {
    return {
      text: "Kamu hebat dan berani banget sudah mau cerita! Ingat ya, bullying dalam bentuk apa pun tidak boleh dibiarkan—kamu berharga dan berhak merasa aman. Yuk cerita juga ke guru BK atau orang tua, aku selalu dukung kamu!",
      emotion: "sad",
    };
  }
  if (q.includes("berantem") || q.includes("musuh") || q.includes("salah paham") || q.includes("teman")) {
    return {
      text: "Aku apresiasi kamu mau memikirkan hubungan baik sama teman! Anak hebat itu suka bermasyarakat dengan ramah dan saling menghargai tanpa mengejek. Memangnya ada kejadian apa sama temanmu?",
      emotion: "neutral",
    };
  }

  // 2. 7 Kebiasaan Anak Indonesia Hebat
  if (q.includes("bangun") || q.includes("pagi") || q.includes("telat")) {
    return {
      text: "Semangat banget! Bangun pagi itu kebiasaan pertama Anak Indonesia Hebat supaya kita siap berangkat ke SMK tanpa terburu-buru. Tadi pagi kamu bangun jam berapa nih?",
      emotion: "happy",
    };
  }
  if (q.includes("ibadah") || q.includes("doa") || q.includes("salat") || q.includes("sholat") || q.includes("gereja") || q.includes("syukur")) {
    return {
      text: "Masyaallah, keren banget kamu menjaga ibadah! Beribadah dan bersyukur bikin hati tenang sebelum praktik di sekolah. Hari ini hal baik apa yang paling kamu syukuri?",
      emotion: "happy",
    };
  }
  if (q.includes("olahraga") || q.includes("lari") || q.includes("bola") || q.includes("senam") || q.includes("badan")) {
    return {
      text: "Mantap! Berolahraga bikin siswa SMK tetap bugar dan fokus saat praktik di bengkel atau lab! Olahraga favoritmu apa nih?",
      emotion: "happy",
    };
  }
  if (q.includes("makan") || q.includes("sarapan") || q.includes("lauk") || q.includes("sayur") || q.includes("lapar")) {
    return {
      text: "Jangan sampai telat makan ya! Makan sehat dan bergizi itu penting banget buat energi belajar dan praktik. Tadi kamu sudah makan makanan bergizi apa hari ini?",
      emotion: "happy",
    };
  }
  if (q.includes("tidur") || q.includes("begadang") || q.includes("ngantuk") || q.includes("malam")) {
    return {
      text: "Wah aku ingatkan dengan sayang ya, yuk biasakan tidur cepat dan kurangi begadang biar besok pagi bangun segar! Biasanya kamu tidur jam berapa?",
      emotion: "neutral",
    };
  }

  // 3. Keseharian Siswa SMK
  if (q.includes("pkl") || q.includes("magang") || q.includes("industri") || q.includes("kerja")) {
    return {
      text: "Wah keren banget pengalaman PKL-nya! Aku sangat mengapresiasi kerja kerasmu belajar langsung di dunia kerja—tetap jaga etika, disiplin, dan saling dukung tanpa bullying ya. Di tempat PKL paling seru bagian apanya?",
      emotion: "happy",
    };
  }
  if (q.includes("praktik") || q.includes("bengkel") || q.includes("lab") || q.includes("smk") || q.includes("proyek") || q.includes("tugas") || q.includes("ujian") || q.includes("nilai")) {
    return {
      text: "Hebat banget anak SMK yang gemar belajar dan tekun praktik! Apa pun hasilnya, usahamu hari ini patut diapresiasi—jangan lupa jaga keselamatan kerja dan istirahat cukup ya. Bagian mana yang paling menantang buatmu?",
      emotion: "happy",
    };
  }
  if (q.includes("minder") || q.includes("gagal") || q.includes("takut") || q.includes("kurang percaya")) {
    return {
      text: "Hei, kamu punya potensi besar lho, jangan pernah merasa kecil! Setiap ahli dulunya juga mulai dari belajar pelan-pelan. Yuk terus berlatih dan saling menyemangati sesama teman SMK. Apa keahlian yang lagi ingin kamu kuasai?",
      emotion: "happy",
    };
  }

  // 4. Ekspresi & Sapaan
  if (q.includes("nangis") || q.includes("menangis")) {
    return {
      text: "Huhu... nggak apa-apa nangis, kamu sudah berjuang hebat hari ini! Yuk tarik napas, minum air, dan nanti tidur cepat biar besok bangun pagi lebih segar. Mau cerita apa yang bikin kamu sedih?",
      emotion: "crying",
    };
  }
  if (q.includes("sedih") || q.includes("capek") || q.includes("lelah") || q.includes("galau")) {
    return {
      text: "Wah aku apresiasi banget perjuanganmu di SMK hari ini, pasti capek ya! Jangan lupa makan sehat bergizi dan istirahat cukup biar badan tetap kuat. Hari ini tadi ada praktik atau pelajaran apa?",
      emotion: "sad",
    };
  }
  if (q.includes("marah") || q.includes("kesal") || q.includes("sebal") || q.includes("benci")) {
    return {
      text: "Hmph! Aku ngerti banget rasanya kesal, tapi hebatnya kamu mau cerita baik-baik tanpa menyakiti orang lain. Yuk redakan emosi dengan olahraga ringan atau berbuat baik ke teman. Siapa nih yang bikin kamu kesal?",
      emotion: "angry",
    };
  }
  if (q.includes("ketawa") || q.includes("ngakak") || q.includes("lucu")) {
    return {
      text: "Hahaha! Seneng banget dengar kamu ketawa lepas! Suasana positif dan saling menghargai di kelas tanpa bullying itu bikin semangat belajar makin naik. Ceritain lagi dong momen serunya!",
      emotion: "laughing",
    };
  }
  if (q.includes("senang") || q.includes("ekspresi") || q.includes("bahagia") || q.includes("seru")) {
    return {
      text: "Keren banget! Aku ikut bangga dan senang dengernya! Terus jaga kebiasaan bangun pagi, gemar belajar, dan ramah bermasyarakat ya. Besok di SMK ada kegiatan seru apa lagi?",
      emotion: "happy",
    };
  }
  if (q.includes("siapa") || q.includes("halo") || q.includes("hai")) {
    return {
      text: "Halo! Aku Barongko, teman cerita siswa SMK! Aku selalu bangga sama usahamu, dukung sekolah bebas bullying, dan nemenin kamu jalani 7 Kebiasaan Anak Indonesia Hebat. Gimana harimu?",
      emotion: "happy",
    };
  }
  const replies = [
    {
      text: "Keren banget kamu mau berbagi cerita! Terus sebarkan kebaikan tanpa bullying di sekolah dan jangan lupa makan sehat serta tidur cepat ya. Terus gimana kelanjutan ceritamu?",
      emotion: "happy",
    },
    {
      text: "Aku apresiasi banget semangatmu hari ini! Anak SMK hebat itu yang gemar belajar, rajin berolahraga, dan saling menghargai teman. Habis ini rencanamu mau ngapain?",
      emotion: "happy",
    },
    {
      text: "Terima kasih sudah cerita ke aku! Ingat selalu 7 Kebiasaan Anak Indonesia Hebat mulai dari bangun pagi dan beribadah biar harimu makin berkah. Ada cerita seru lain di kelas?",
      emotion: "neutral",
    },
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

// ==========================================
// 5. VOICE-ONLY STORY HANDLER & LIVE LOOP
// ==========================================

// Microphone (Web Speech Recognition) + Hands-Free Live Mode
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

function startListening() {
  if (!recognition || state.isListening || state.isSpeaking || state.isThinking) return;
  try {
    recognition.start();
  } catch (_) {
    // Ignore already-started race
  }
}

async function handleUserMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  state.isThinking = true;
  setMascotState("thinking", "Barongko sedang berpikir...");

  try {
    const { text: reply, emotion } = await getAIResponse(trimmed);
    state.isThinking = false;
    setEmotion(emotion, 5000);
    speakText(reply, emotion);
  } catch (_) {
    state.isThinking = false;
    setEmotion("sad", 3500);
    speakText("Maaf, koneksiku ke Gemini lagi terganggu. Coba cek API Key di pengaturan ya.", "sad");
  }
}

function stopLiveMode() {
  state.liveMode = false;
  state.isThinking = false;
  dom.liveModeBtn.classList.remove("active");
  dom.liveModeLabel.textContent = "Mulai Live Ngobrol";
  if (recognition && state.isListening) recognition.stop();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  state.isSpeaking = false;
  setMascotState("idle", 'Tekan "Mulai Live Ngobrol" lalu langsung cerita!');
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "id-ID";
  recognition.interimResults = true;

  recognition.onstart = () => {
    state.isListening = true;
    setMascotState("listening", "LIVE • Aku mendengarkan ceritamu...");
  };

  recognition.onresult = (event) => {
    let finalText = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        finalText += event.results[i][0].transcript;
      }
    }

    if (finalText.trim()) {
      recognition.stop();
      handleUserMessage(finalText);
    }
  };

  recognition.onerror = (event) => {
    state.isListening = false;
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      speakText("Tolong izinkan akses mikrofon di browser dulu ya, supaya aku bisa dengerin ceritamu.", "sad");
      stopLiveMode();
      return;
    }
    if (!state.liveMode) {
      setMascotState("idle", "Suara tidak terdengar, coba lagi ya");
    }
  };

  recognition.onend = () => {
    state.isListening = false;
    if (state.liveMode && state.autoListen && !state.isSpeaking && !state.isThinking) {
      setTimeout(() => {
        if (state.liveMode && state.autoListen && !state.isSpeaking && !state.isThinking) {
          startListening();
        }
      }, 250);
    }
  };
}

dom.liveModeBtn.addEventListener("click", () => {
  if (!recognition) {
    speakText("Browser ini belum mendukung mikrofon live. Coba buka pakai Google Chrome atau Microsoft Edge ya.", "sad");
    return;
  }
  if (state.liveMode) {
    stopLiveMode();
  } else {
    state.liveMode = true;
    state.ttsEnabled = true;
    localStorage.setItem(STORAGE_KEYS.ttsEnabled, "true");
    syncUIState();
    dom.liveModeBtn.classList.add("active");
    dom.liveModeLabel.textContent = "Stop Live";
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    // Barongko greets aloud first, then automatically listens for the user's story!
    setEmotion("happy", 3500);
    speakText("Kamu mau cerita apa hari ini?", "happy");
  }
});

// ==========================================
// 6. SETTINGS & UI CONTROLS
// ==========================================

function applyCharacter(charId) {
  const key = CHARACTERS[charId] ? charId : "barongko";
  state.character = key;
  const char = CHARACTERS[key];

  Object.values(CHARACTERS).forEach((c) => {
    const el = document.getElementById(c.bodyId);
    if (el) el.classList.toggle("hidden", c.bodyId !== char.bodyId);
  });

  if (dom.faceAnchor) dom.faceAnchor.setAttribute("transform", char.faceTransform);
  if (dom.mascotContainer) dom.mascotContainer.setAttribute("data-character", key);
  if (dom.agentName) dom.agentName.textContent = char.name;
  document.title = `${char.name} — Teman Cerita Siswa SMK`;
}

function syncUIState() {
  applyCharacter(state.character);
  const hasKey = Boolean(getProviderApiKey(state.provider));
  const providerInfo = PROVIDERS[state.provider] || PROVIDERS.gemini;
  dom.modeBadge.textContent = hasKey ? providerInfo.badge : "Mode Demo";
  dom.modeBadge.classList.toggle("gemini", hasKey);

  dom.soundOnIcon.classList.toggle("hidden", !state.ttsEnabled);
  dom.soundOffIcon.classList.toggle("hidden", state.ttsEnabled);
}

function updateProviderModalFields(provider) {
  const info = PROVIDERS[provider] || PROVIDERS.gemini;
  dom.apiKeyLabel.innerHTML = `${info.label} <span class="optional">(Opsional — kosongkan untuk Mode Demo)</span>`;
  dom.geminiKeyInput.placeholder = info.placeholder;
  dom.apiKeyHint.innerHTML = info.hint;
  dom.geminiKeyInput.value = getProviderApiKey(provider);
}

dom.ttsToggleBtn.addEventListener("click", () => {
  state.ttsEnabled = !state.ttsEnabled;
  localStorage.setItem(STORAGE_KEYS.ttsEnabled, String(state.ttsEnabled));
  if (!state.ttsEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  syncUIState();
});

dom.providerSelect.addEventListener("change", () => {
  updateProviderModalFields(dom.providerSelect.value);
});

dom.characterSelect.addEventListener("change", () => {
  applyCharacter(dom.characterSelect.value);
});

dom.voicePresetSelect.addEventListener("change", () => {
  const preset = VOICE_PRESETS[dom.voicePresetSelect.value];
  if (preset) {
    dom.rateRange.value = String(preset.rate);
    dom.rateVal.textContent = `${preset.rate.toFixed(2).replace(/\.00$/, ".0")}x`;
    dom.pitchRange.value = String(preset.pitch);
    dom.pitchVal.textContent = preset.pitch.toFixed(2).replace(/0$/, "");
  }
});

dom.settingsBtn.addEventListener("click", () => {
  loadVoices();
  dom.characterSelect.value = state.character;
  dom.providerSelect.value = state.provider;
  updateProviderModalFields(state.provider);
  dom.personaInput.value = localStorage.getItem(STORAGE_KEYS.persona) || dom.personaInput.value;
  dom.chatStyleSelect.value = state.chatStyle;
  dom.voicePresetSelect.value = state.voicePreset;
  dom.rateRange.value = String(state.baseRate);
  dom.rateVal.textContent = `${state.baseRate.toFixed(2).replace(/\.00$/, ".0")}x`;
  dom.pitchRange.value = String(state.basePitch);
  dom.pitchVal.textContent = state.basePitch.toFixed(2).replace(/0$/, "");
  dom.autoListenToggle.checked = state.autoListen;
  dom.settingsModal.classList.remove("hidden");
});

dom.rateRange.addEventListener("input", () => {
  dom.voicePresetSelect.value = "custom";
  dom.rateVal.textContent = `${parseFloat(dom.rateRange.value).toFixed(2).replace(/\.00$/, ".0")}x`;
});

dom.pitchRange.addEventListener("input", () => {
  dom.voicePresetSelect.value = "custom";
  dom.pitchVal.textContent = parseFloat(dom.pitchRange.value).toFixed(2).replace(/0$/, "");
});

dom.closeModalBtn.addEventListener("click", () => dom.settingsModal.classList.add("hidden"));
dom.settingsModal.addEventListener("click", (e) => {
  if (e.target === dom.settingsModal) dom.settingsModal.classList.add("hidden");
});

dom.saveSettingsBtn.addEventListener("click", () => {
  state.character = dom.characterSelect.value;
  localStorage.setItem(STORAGE_KEYS.character, state.character);
  state.provider = dom.providerSelect.value;
  localStorage.setItem(STORAGE_KEYS.provider, state.provider);
  setProviderApiKey(state.provider, dom.geminiKeyInput.value);
  localStorage.setItem(STORAGE_KEYS.persona, dom.personaInput.value.trim());
  localStorage.setItem(STORAGE_KEYS.voiceName, dom.voiceSelect.value);
  state.chatStyle = dom.chatStyleSelect.value;
  state.voicePreset = dom.voicePresetSelect.value;
  state.baseRate = parseFloat(dom.rateRange.value);
  state.basePitch = parseFloat(dom.pitchRange.value);
  state.autoListen = dom.autoListenToggle.checked;
  localStorage.setItem(STORAGE_KEYS.chatStyle, state.chatStyle);
  localStorage.setItem(STORAGE_KEYS.voicePreset, state.voicePreset);
  localStorage.setItem(STORAGE_KEYS.rate, String(state.baseRate));
  localStorage.setItem(STORAGE_KEYS.pitch, String(state.basePitch));
  localStorage.setItem(STORAGE_KEYS.autoListen, String(state.autoListen));
  dom.settingsModal.classList.add("hidden");
  syncUIState();
});

dom.resetHistoryBtn.addEventListener("click", () => {
  state.history = [];
  dom.settingsModal.classList.add("hidden");
  setEmotion("happy", 2000);
  speakText("Oke, kita mulai cerita baru dari awal ya! Kamu mau cerita apa hari ini?", "happy");
});

dom.testVoiceBtn.addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEYS.voiceName, dom.voiceSelect.value);
  state.voicePreset = dom.voicePresetSelect.value;
  state.baseRate = parseFloat(dom.rateRange.value);
  state.basePitch = parseFloat(dom.pitchRange.value);
  const preset = VOICE_PRESETS[state.voicePreset];
  const sample = preset ? preset.sample : `Halo! Ini suara ${CHARACTERS[state.character]?.name || "Barongko"}, teman cerita siswa SMK!`;
  setEmotion("happy", 2500);
  speakText(sample, "happy");
});

dom.clearKeyBtn.addEventListener("click", () => {
  setProviderApiKey(dom.providerSelect.value, "");
  dom.geminiKeyInput.value = "";
  syncUIState();
});

// Initialize
syncUIState();
scheduleNextBlink();
requestAnimationFrame(animateMouthLoop);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
