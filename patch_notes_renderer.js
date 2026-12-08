// Z NEW GEN - Static Patch Notes Renderer & Audio/TTS Mini-Player (Zero Dependencies)
(function () {
  const I18N = {
    es: {
      tldrTitle: "En 15 segundos",
      listen: "Escuchar parche",
      pause: "Pausar",
      resume: "Reanudar",
      stop: "Detener",
      statusIdleAudio: "Audio listo",
      statusIdleTts: "Voz del navegador",
      statusPlayingAudio: "Reproduciendo audio...",
      statusPlayingTts: "Leyendo en Español...",
      statusPaused: "En pausa",
      statusUnsupported: "Voz no soportada en este navegador",
      tableChange: "Cambio",
      tableBefore: "Antes",
      tableAfter: "Ahora",
      detailsBtn: "Ver detalles completos",
      badges: {
        new: "NUEVO",
        improve: "MEJORA",
        adjust: "AJUSTE",
        fix: "FIX"
      },
      speechLang: "es-ES",
      speechIntro: (v, t) => `Parche ${v}. ${t}. En 15 segundos:`
    },
    en: {
      tldrTitle: "In 15 seconds",
      listen: "Listen to patch",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      statusIdleAudio: "Audio ready",
      statusIdleTts: "Browser voice",
      statusPlayingAudio: "Playing audio...",
      statusPlayingTts: "Reading in English...",
      statusPaused: "Paused",
      statusUnsupported: "Voice synthesis not supported",
      tableChange: "Change",
      tableBefore: "Before",
      tableAfter: "After",
      detailsBtn: "View full details",
      badges: {
        new: "NEW",
        improve: "UPGRADE",
        adjust: "BALANCE",
        fix: "FIX"
      },
      speechLang: "en-US",
      speechIntro: (v, t) => `Patch ${v}. ${t}. In 15 seconds:`
    },
    ja: {
      tldrTitle: "15秒でわかる要約",
      listen: "パッチを聴く",
      pause: "一時停止",
      resume: "再開",
      stop: "停止",
      statusIdleAudio: "音声あり",
      statusIdleTts: "ブラウザ読み上げ",
      statusPlayingAudio: "音声を再生中...",
      statusPlayingTts: "日本語で読み上げ中...",
      statusPaused: "一時停止中",
      statusUnsupported: "このブラウザは音声読み上げ非対応です",
      tableChange: "項目",
      tableBefore: "変更前",
      tableAfter: "変更後",
      detailsBtn: "詳細を見る",
      badges: {
        new: "新機能",
        improve: "強化",
        adjust: "調整",
        fix: "修正"
      },
      speechLang: "ja-JP",
      speechIntro: (v, t) => `パッチ ${v}。${t}。15秒でわかる要約：`
    }
  };

  const ICON_PLAY = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`;
  const ICON_PAUSE = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;
  const ICON_STOP = `<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>`;
  const ICON_BOLT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
  const ICON_CHEVRON = `<svg class="patch-details-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;

  let active = {
    patchId: null,
    mode: null, // "audio" | "tts"
    state: "idle", // "idle" | "playing" | "paused"
    lang: "es",
    audioEl: null,
    utterance: null
  };

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pick(obj, lang) {
    if (!obj) return "";
    return obj[lang] ?? obj.es ?? obj.en ?? "";
  }

  function pickList(obj, lang) {
    if (!obj) return [];
    const arr = obj[lang] ?? obj.es ?? obj.en ?? [];
    return Array.isArray(arr) ? arr : [];
  }

  function getT(lang) {
    return I18N[lang] || I18N.es;
  }

  function getPatchById(patchId) {
    const notes = Array.isArray(window.PATCH_NOTES) ? window.PATCH_NOTES : [];
    return notes.find(p => (p.id || p.version) === patchId) || null;
  }

  function getCardEl(patchId) {
    return document.querySelector(`.patch-card[data-patch-id="${CSS.escape(patchId)}"]`);
  }

  function updatePlayerUI(patchId, state, mode, lang, customMsg) {
    const card = getCardEl(patchId);
    if (!card) return;
    const player = card.querySelector(".patch-audio");
    if (!player) return;

    const t = getT(lang || card.dataset.lang || "es");
    const hasAudio = Boolean((card.dataset.audio || "").trim());
    const btn = player.querySelector(".patch-audio-btn");
    const statusText = player.querySelector(".patch-audio-status-text");

    player.classList.remove("is-playing", "is-paused");
    if (state === "playing") player.classList.add("is-playing");
    if (state === "paused") player.classList.add("is-paused");

    if (btn) {
      if (state === "playing") {
        btn.innerHTML = `${ICON_PAUSE}<span>${esc(t.pause)}</span>`;
        btn.setAttribute("aria-pressed", "true");
      } else if (state === "paused") {
        btn.innerHTML = `${ICON_PLAY}<span>${esc(t.resume)}</span>`;
        btn.setAttribute("aria-pressed", "false");
      } else {
        btn.innerHTML = `${ICON_PLAY}<span>${esc(t.listen)}</span>`;
        btn.setAttribute("aria-pressed", "false");
      }
    }

    if (statusText) {
      if (customMsg) {
        statusText.textContent = customMsg;
      } else if (state === "playing") {
        statusText.textContent = mode === "audio" ? t.statusPlayingAudio : t.statusPlayingTts;
      } else if (state === "paused") {
        statusText.textContent = t.statusPaused;
      } else {
        statusText.textContent = hasAudio ? t.statusIdleAudio : t.statusIdleTts;
      }
    }
  }

  function stopAll() {
    const prevId = active.patchId;
    const prevLang = active.lang;

    if (active.audioEl) {
      try {
        active.audioEl.pause();
        active.audioEl.currentTime = 0;
        active.audioEl.onended = null;
        active.audioEl.onerror = null;
      } catch {}
    }

    if (typeof window.speechSynthesis !== "undefined") {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }

    active = {
      patchId: null,
      mode: null,
      state: "idle",
      lang: prevLang,
      audioEl: null,
      utterance: null
    };

    if (prevId) {
      updatePlayerUI(prevId, "idle", null, prevLang);
    }
  }

  function buildSpeechText(patch, lang) {
    const t = getT(lang);
    const title = pick(patch.title, lang);
    const tldr = pickList(patch.tldr, lang);
    const mainChanges = (patch.changes || []).slice(0, 6).map(c => pick(c.text, lang)).filter(Boolean);
    const parts = [t.speechIntro(patch.version, title)];
    tldr.forEach(line => parts.push(line));
    mainChanges.forEach(line => parts.push(line));
    return parts.join(" ");
  }

  let cachedVoices = [];

  function refreshVoices() {
    if (typeof window.speechSynthesis === "undefined") return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) cachedVoices = list;
    return cachedVoices;
  }

  if (typeof window.speechSynthesis !== "undefined") {
    refreshVoices();
    try {
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    } catch {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function selectVoice(lang, speechLang) {
    const voices = refreshVoices();
    if (!voices.length) return null;

    const norm = v => (v.lang || "").replace("_", "-").toLowerCase();
    const prefix = lang.toLowerCase();
    const preferredOrder =
      prefix === "es" ? ["es-es", "es-mx", "es-419", "es-us", "es-ar", "es-co", "es"] :
      prefix === "ja" ? ["ja-jp", "ja"] :
      ["en-us", "en-gb", "en"];

    for (const target of preferredOrder) {
      const exact = voices.filter(v => norm(v) === target || norm(v).startsWith(target + "-"));
      if (exact.length) {
        return (
          exact.find(v => /google|natural|neural|microsoft/i.test(v.name || "")) ||
          exact[0]
        );
      }
    }

    const byPrefix = voices.filter(v => norm(v).startsWith(prefix));
    if (byPrefix.length) {
      return (
        byPrefix.find(v => /google|natural|neural|microsoft/i.test(v.name || "")) ||
        byPrefix[0]
      );
    }
    return null;
  }

  function speakNow(patchId, lang) {
    const t = getT(lang);
    const patch = getPatchById(patchId);
    if (!patch) return;

    const text = buildSpeechText(patch, lang);
    const utt = new SpeechSynthesisUtterance(text);
    const voice = selectVoice(lang, t.speechLang);
    if (voice) {
      utt.voice = voice;
      utt.lang = voice.lang || t.speechLang;
    } else {
      utt.lang = t.speechLang;
    }
    utt.rate = lang === "ja" ? 1.0 : 1.03;

    active = {
      patchId,
      mode: "tts",
      state: "playing",
      lang,
      audioEl: null,
      utterance: utt
    };

    utt.onend = () => {
      if (active.patchId === patchId && active.mode === "tts") {
        stopAll();
      }
    };
    utt.onerror = () => {
      if (active.patchId === patchId && active.mode === "tts") {
        stopAll();
      }
    };

    updatePlayerUI(patchId, "playing", "tts", lang);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  }

  function startTTS(patchId, lang) {
    const t = getT(lang);
    if (typeof window.speechSynthesis === "undefined") {
      updatePlayerUI(patchId, "idle", null, lang, t.statusUnsupported);
      return;
    }

    if (refreshVoices().length > 0) {
      speakNow(patchId, lang);
      return;
    }

    // Wait briefly for browser async voice list (needed in Chrome/Edge for ES & JA voices)
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      speakNow(patchId, lang);
    };
    try {
      window.speechSynthesis.addEventListener("voiceschanged", go, { once: true });
    } catch {}
    setTimeout(go, 250);
  }

  function startAudioFile(patchId, src, lang) {
    const audio = new Audio(src);
    active = {
      patchId,
      mode: "audio",
      state: "playing",
      lang,
      audioEl: audio,
      utterance: null
    };

    audio.onended = () => {
      if (active.patchId === patchId && active.mode === "audio") {
        stopAll();
      }
    };
    audio.onerror = () => {
      if (active.patchId === patchId && active.mode === "audio") {
        active.audioEl = null;
        startTTS(patchId, lang);
      }
    };

    updatePlayerUI(patchId, "playing", "audio", lang);
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (active.patchId === patchId && active.mode === "audio") {
          active.audioEl = null;
          startTTS(patchId, lang);
        }
      });
    }
  }

  function toggleAudio(patchId) {
    const card = getCardEl(patchId);
    if (!card) return;
    const lang = card.dataset.lang || "es";

    if (active.patchId === patchId) {
      if (active.state === "playing") {
        if (active.mode === "audio" && active.audioEl) {
          active.audioEl.pause();
          active.state = "paused";
          updatePlayerUI(patchId, "paused", "audio", lang);
        } else if (active.mode === "tts" && typeof window.speechSynthesis !== "undefined") {
          window.speechSynthesis.pause();
          active.state = "paused";
          updatePlayerUI(patchId, "paused", "tts", lang);
        }
        return;
      }

      if (active.state === "paused") {
        if (active.mode === "audio" && active.audioEl) {
          active.audioEl.play().catch(() => stopAll());
          active.state = "playing";
          updatePlayerUI(patchId, "playing", "audio", lang);
        } else if (active.mode === "tts" && typeof window.speechSynthesis !== "undefined") {
          window.speechSynthesis.resume();
          active.state = "playing";
          updatePlayerUI(patchId, "playing", "tts", lang);
        }
        return;
      }
    }

    stopAll();

    const audioSrc = (card.dataset.audio || "").trim();
    if (audioSrc) {
      startAudioFile(patchId, audioSrc, lang);
    } else {
      startTTS(patchId, lang);
    }
  }

  function filterItems(patch, lang, category, query) {
    const q = (query || "").trim().toLowerCase();
    const cat = category || "all";

    const matchCat = item => cat === "all" || item.cat === cat;
    const matchQ = text => !q || String(text || "").toLowerCase().includes(q);

    const patchHeaderBlob = [
      patch.version,
      pick(patch.badge, lang),
      pick(patch.title, lang),
      ...pickList(patch.tldr, lang)
    ].join(" ").toLowerCase();

    const headerHit = q && patchHeaderBlob.includes(q);

    const changes = (patch.changes || []).filter(ch => {
      if (!matchCat(ch)) return false;
      if (!q || headerHit) return true;
      const blob = [pick(ch.text, lang), ch.cmd || "", ch.type].join(" ");
      return matchQ(blob);
    });

    const comparison = (patch.comparison || []).filter(row => {
      if (!matchCat(row)) return false;
      if (!q || headerHit) return true;
      const blob = [pick(row.label, lang), pick(row.before, lang), pick(row.after, lang)].join(" ");
      return matchQ(blob);
    });

    const details = (patch.details || []).filter(sec => {
      if (!matchCat(sec)) return false;
      if (!q || headerHit) return true;
      const blob = [pick(sec.title, lang), ...pickList(sec.items, lang)].join(" ");
      return matchQ(blob);
    });

    const hasMatch = changes.length > 0 || comparison.length > 0 || details.length > 0 || (cat === "all" && headerHit);
    return { hasMatch, changes, comparison, details };
  }

  function renderCard(patch, lang, opts) {
    const options = opts || {};
    const t = getT(lang);
    const pid = patch.id || patch.version || "";
    const filtered = filterItems(patch, lang, options.category || "all", options.query || "");
    if (!filtered.hasMatch) return "";

    const badge = pick(patch.badge, lang) || patch.version;
    const title = pick(patch.title, lang);
    const tldrList = pickList(patch.tldr, lang).slice(0, 4);
    const audioAttr = (patch.audio || "").trim();
    const idleLabel = audioAttr ? t.statusIdleAudio : t.statusIdleTts;

    const actionsHtml = options.actionsHtml || "";

    const tldrHtml = tldrList.length
      ? `
        <section class="patch-tldr" aria-label="${esc(t.tldrTitle)}">
          <div class="patch-tldr-head">${ICON_BOLT}<span>${esc(t.tldrTitle)}</span></div>
          <ul class="patch-tldr-list">
            ${tldrList.map(line => `<li>${esc(line)}</li>`).join("")}
          </ul>
        </section>
      `
      : "";

    const changesHtml = filtered.changes.length
      ? `
        <ul class="patch-changes">
          ${filtered.changes.map(ch => {
            const bType = ["new", "improve", "adjust", "fix"].includes(ch.type) ? ch.type : "adjust";
            const bLabel = t.badges[bType] || t.badges.adjust;
            return `
              <li class="patch-change">
                <span class="pbadge pbadge-${bType}">[${esc(bLabel)}]</span>
                <span class="patch-change-text">${esc(pick(ch.text, lang))}${ch.cmd ? `<code class="patch-cmd">${esc(ch.cmd)}</code>` : ""}</span>
              </li>
            `;
          }).join("")}
        </ul>
      `
      : "";

    const tableHtml = filtered.comparison.length
      ? `
        <div class="patch-table-wrap">
          <table class="patch-table">
            <thead>
              <tr>
                <th>${esc(t.tableChange)}</th>
                <th>${esc(t.tableBefore)}</th>
                <th>${esc(t.tableAfter)}</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.comparison.map(row => `
                <tr>
                  <td class="col-change">${esc(pick(row.label, lang))}</td>
                  <td class="col-before">${esc(pick(row.before, lang))}</td>
                  <td class="col-after">${esc(pick(row.after, lang))}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `
      : "";

    const detailsHtml = filtered.details.length
      ? `
        <details class="patch-details">
          <summary>
            <span>${esc(t.detailsBtn)}</span>
            ${ICON_CHEVRON}
          </summary>
          <div class="patch-details-body">
            ${filtered.details.map(sec => `
              <div class="patch-detail-block">
                <h4>${esc(pick(sec.title, lang))}</h4>
                <ul>
                  ${pickList(sec.items, lang).map(item => `<li>${esc(item)}</li>`).join("")}
                </ul>
              </div>
            `).join("")}
          </div>
        </details>
      `
      : "";

    return `
      <article class="patch-card ${patch.latest ? "latest" : ""}" id="${esc(pid)}" data-patch-id="${esc(pid)}" data-lang="${esc(lang)}" data-audio="${esc(audioAttr)}">
        <div class="patch-top">
          <div class="patch-head">
            <div class="patch-meta-row">
              <span class="patch-badge">${esc(patch.version)} · ${esc(badge)}</span>
              <span class="patch-date">${esc(patch.date)}</span>
            </div>
            ${actionsHtml ? `<div class="patch-actions">${actionsHtml}</div>` : ""}
          </div>
          <div class="patch-audio" role="region" aria-label="${esc(t.listen)}">
            <div class="patch-audio-controls">
              <button type="button" class="patch-audio-btn" aria-pressed="false" onclick="window.ZPatchNotes.toggleAudio('${esc(pid)}')">
                ${ICON_PLAY}<span>${esc(t.listen)}</span>
              </button>
              <button type="button" class="patch-audio-stop" title="${esc(t.stop)}" aria-label="${esc(t.stop)}" onclick="window.ZPatchNotes.stopAll()">
                ${ICON_STOP}
              </button>
            </div>
            <div class="patch-audio-status" aria-live="polite">
              <span class="patch-audio-dot"></span>
              <span class="patch-audio-bars" aria-hidden="true"><span></span><span></span><span></span></span>
              <span class="patch-audio-status-text">${esc(idleLabel)}</span>
            </div>
          </div>
        </div>
        <h2 class="patch-title">${esc(title)}</h2>
        ${tldrHtml}
        ${changesHtml}
        ${tableHtml}
        ${detailsHtml}
      </article>
    `;
  }

  window.addEventListener("beforeunload", stopAll);

  window.ZPatchNotes = {
    renderCard,
    toggleAudio,
    stopAll
  };
})();
