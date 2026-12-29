// ANWAR_AI_MARKETING — Interactive App Controller
(function () {
  const toastEl = document.getElementById("toast");
  let lastAudioSpeechText = "";

  // === MALE & FEMALE AI AVATARS (Head-to-Chest Executive Portraits) ===
  const AVATARS = {
    male: {
      name: "Anwar (Male AI CMO)",
      pitch: 0.92,
      svg: `<svg class="avatar-svg" viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mbg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
          <linearGradient id="msuit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="120" height="140" fill="url(#mbg)"/>
        <!-- Shoulders & Chest Blazer -->
        <path d="M10 140 C12 106, 26 92, 46 88 L74 88 C94 92, 108 106, 110 140 Z" fill="url(#msuit)"/>
        <!-- Crisp White Shirt V-Chest -->
        <polygon points="46,88 60,126 74,88" fill="#f8fafc"/>
        <!-- Executive Tie -->
        <polygon points="56,94 64,94 62,102 65,124 60,132 55,124 58,102" fill="#4f46e5"/>
        <!-- Blazer Lapels & Pocket Square -->
        <polygon points="46,88 38,104 48,112 58,128 48,92" fill="#334155"/>
        <polygon points="74,88 82,104 72,112 62,128 72,92" fill="#334155"/>
        <polygon points="78,118 90,115 89,122 77,123" fill="#38bdf8"/>
        <!-- Neck -->
        <rect x="51" y="72" width="18" height="20" rx="7" fill="#e5ae87"/>
        <!-- Ears -->
        <circle cx="37" cy="52" r="5" fill="#eab58e"/>
        <circle cx="83" cy="52" r="5" fill="#eab58e"/>
        <!-- Head -->
        <ellipse cx="60" cy="50" rx="22" ry="25" fill="#f1c29b"/>
        <!-- Hair -->
        <path d="M37 46 C36 26, 48 18, 60 18 C73 18, 84 27, 83 46 C80 35, 72 30, 60 30 C48 30, 41 35, 37 46 Z" fill="#0f172a"/>
        <!-- Eyebrows & Eyes -->
        <path d="M47 45 Q52 42 56 44" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M64 44 Q68 42 73 45" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="50" r="2.3" fill="#0f172a"/>
        <circle cx="68" cy="50" r="2.3" fill="#0f172a"/>
        <!-- Confident Smile -->
        <path d="M52 61 Q60 67 68 61" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    female: {
      name: "Sara (Female AI CMO)",
      pitch: 1.15,
      svg: `<svg class="avatar-svg" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#831843"/>
            <stop offset="100%" stop-color="#6366f1"/>
          </linearGradient>
          <linearGradient id="fsuit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#1e1b4b"/>
          </linearGradient>
          <linearGradient id="fblouse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fce7f3"/>
            <stop offset="100%" stop-color="#f9a8d4"/>
          </linearGradient>
        </defs>
        <rect width="120" height="160" fill="url(#fbg)"/>
        <!-- Back Flowing Hair -->
        <path d="M31 54 C29 22, 43 13, 60 13 C77 13, 91 22, 89 54 L92 100 C82 96, 38 96, 28 100 Z" fill="#1e1b4b"/>
        <!-- Upper Body / Shoulders to Mid-Chest Tailored Blazer -->
        <path d="M12 160 C14 128, 22 96, 46 88 L74 88 C98 96, 106 128, 108 160 Z" fill="url(#fsuit)"/>
        <!-- Fitted Silk Blouse & Bust Contour -->
        <path d="M46 88 Q60 100 74 88 L78 160 L42 160 Z" fill="url(#fblouse)"/>
        <!-- Subtle Tailored Jacket Shading & Lapels -->
        <path d="M46 88 L34 114 L44 126 L48 160 L54 160 L50 112 Z" fill="#4338ca"/>
        <path d="M74 88 L86 114 L76 126 L72 160 L66 160 L70 112 Z" fill="#4338ca"/>
        <!-- Subtle Bust Shadow Lines for Natural Portrait Depth -->
        <path d="M44 142 Q52 147 59 142" stroke="#ec4899" stroke-opacity="0.35" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M61 142 Q68 147 76 142" stroke="#ec4899" stroke-opacity="0.35" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <!-- Pearl Necklace Detail -->
        <circle cx="51" cy="95" r="2.2" fill="#fff"/>
        <circle cx="56" cy="98" r="2.2" fill="#fff"/>
        <circle cx="60" cy="99" r="2.4" fill="#fff"/>
        <circle cx="64" cy="98" r="2.2" fill="#fff"/>
        <circle cx="69" cy="95" r="2.2" fill="#fff"/>
        <!-- Neck -->
        <rect x="52" y="70" width="16" height="20" rx="7" fill="#ecc09e"/>
        <!-- Head -->
        <ellipse cx="60" cy="48" rx="20.5" ry="23.5" fill="#f6cdb0"/>
        <!-- Front Hair Sweep -->
        <path d="M39.5 44 C42.5 28, 52 22, 60 22 C68 22, 77.5 28, 80.5 44 C76.5 33, 68 29, 60 29 C52 29, 43.5 33, 39.5 44 Z" fill="#1e1b4b"/>
        <!-- Eyebrows & Eyes -->
        <path d="M47 43 Q52 41 56 43" stroke="#1e1b4b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M64 43 Q68 41 73 43" stroke="#1e1b4b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="48" r="2.3" fill="#0f172a"/>
        <circle cx="68" cy="48" r="2.3" fill="#0f172a"/>
        <!-- Warm Smile -->
        <path d="M53 59 Q60 64.5 67 59" stroke="#be185d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`
    }
  };

  let currentAvatar = localStorage.getItem("anwar_avatar") === "female" ? "female" : "male";

  function renderAvatarSwitcher() {
    const pm = document.getElementById("avatar-preview-male");
    const pf = document.getElementById("avatar-preview-female");
    if (pm) pm.innerHTML = AVATARS.male.svg;
    if (pf) pf.innerHTML = AVATARS.female.svg;

    document.querySelectorAll(".avatar-choice").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.avatar === currentAvatar);
    });
    // Refresh existing bot chat avatars live when user switches
    document.querySelectorAll(".chat-avatar.bot-avatar").forEach((el) => {
      el.innerHTML = AVATARS[currentAvatar].svg;
    });
  }

  document.querySelectorAll(".avatar-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentAvatar = btn.dataset.avatar === "female" ? "female" : "male";
      localStorage.setItem("anwar_avatar", currentAvatar);
      renderAvatarSwitcher();
      showToast(`Switched AI Avatar to ${AVATARS[currentAvatar].name}`);
    });
  });

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function copyText(text) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => showToast("Copied to clipboard!"));
  }

  function speakText(text, preferBangla) {
    if (!("speechSynthesis" in window)) {
      showToast("Speech synthesis is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const isFemale = currentAvatar === "female";
    const genderRx = isFemale
      ? /(female|zira|samantha|nabanita|tanisha|heera|kalpana|google.*female|aria|jenny)/i
      : /(male|david|mark|daniel|pradeep|bashkar|ravi|guy|george)/i;

    if (preferBangla) {
      const bnVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("bn"));
      const picked = bnVoices.find((v) => genderRx.test(v.name)) || bnVoices[0];
      if (picked) utter.voice = picked;
      utter.lang = "bn-BD";
    } else {
      const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
      const picked = enVoices.find((v) => genderRx.test(v.name)) || enVoices[0];
      if (picked) utter.voice = picked;
      utter.lang = "en-US";
    }
    utter.rate = 1.0;
    utter.pitch = AVATARS[currentAvatar].pitch;
    window.speechSynthesis.speak(utter);
    showToast(`Playing ${AVATARS[currentAvatar].name} voice...`);
  }

  // === ADMIN PANEL GATE (HIDES FREE AI TOOLS, MARKETING LOGICS & NEUROMARKETING LAB FROM NON-ADMINS) ===
  const ADMIN_ONLY_PANELS = ["tools", "logics", "neuro"];
  let isAdminUnlocked = sessionStorage.getItem("anwar_admin_unlocked") === "1";

  function syncAdminUI() {
    const adminNavIds = ["nav-btn-tools", "nav-btn-logics", "nav-btn-neuro"];
    adminNavIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = isAdminUnlocked ? "flex" : "none";
    });
    const statusPill = document.getElementById("admin-status-pill");
    const loginCard = document.getElementById("admin-login-card");
    const unlockedCard = document.getElementById("admin-unlocked-card");

    if (statusPill) {
      statusPill.textContent = isAdminUnlocked ? "Unlocked" : "Locked";
      statusPill.style.background = isAdminUnlocked ? "#d1fae5" : "#fee2e2";
      statusPill.style.color = isAdminUnlocked ? "#065f46" : "#991b1b";
    }
    if (loginCard) loginCard.style.display = isAdminUnlocked ? "none" : "block";
    if (unlockedCard) unlockedCard.style.display = isAdminUnlocked ? "block" : "none";
  }

  function switchPanel(target) {
    if (ADMIN_ONLY_PANELS.includes(target) && !isAdminUnlocked) {
      showToast("Admin password required to access this section!");
      target = "admin";
    }
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.panel === target));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    const panelEl = document.getElementById(`panel-${target}`);
    if (panelEl) panelEl.classList.add("active");
  }

  // Sidebar Navigation
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchPanel(btn.dataset.panel));
  });

  const adminLoginForm = document.getElementById("admin-login-form");
  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("admin-password-input");
      const errEl = document.getElementById("admin-login-error");
      const pwd = input.value;
      let ok = false;

      try {
        const resp = await fetch("/api/admin-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: pwd })
        });
        const data = await resp.json();
        ok = Boolean(data && data.ok);
      } catch (_) {
        // Fallback when opened directly via file:// without server
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pwd));
        const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
        ok = hex === "f1866337682d4bea4e61bcf33f2a2f3d4acd27c32145778ec1c12ade39188611";
      }

      if (ok) {
        isAdminUnlocked = true;
        sessionStorage.setItem("anwar_admin_unlocked", "1");
        input.value = "";
        errEl.style.display = "none";
        syncAdminUI();
        showToast("Admin Panel unlocked! Admin tools & labs are now visible.");
      } else {
        errEl.style.display = "block";
        showToast("Wrong Admin Password!");
      }
    });
  }

  const openAdminToolsBtn = document.getElementById("btn-open-admin-tools");
  if (openAdminToolsBtn) openAdminToolsBtn.addEventListener("click", () => switchPanel("tools"));

  const openAdminLogicsBtn = document.getElementById("btn-open-admin-logics");
  if (openAdminLogicsBtn) openAdminLogicsBtn.addEventListener("click", () => switchPanel("logics"));

  const openAdminNeuroBtn = document.getElementById("btn-open-admin-neuro");
  if (openAdminNeuroBtn) openAdminNeuroBtn.addEventListener("click", () => switchPanel("neuro"));

  const adminLogoutBtn = document.getElementById("btn-admin-logout");
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", () => {
      isAdminUnlocked = false;
      sessionStorage.removeItem("anwar_admin_unlocked");
      syncAdminUI();
      switchPanel("admin");
      showToast("Admin logged out. Admin sections are now hidden.");
    });
  }

  // Creative Studio Sub-tabs
  document.querySelectorAll(".subtab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.subtab;
      document.querySelectorAll(".subtab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".subpanel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`subtab-${target}`).classList.add("active");
    });
  });

  // === 1. AI AGENT CHAT ===
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  function wrapWithAvatar(role, msgNode) {
    const row = document.createElement("div");
    row.className = `msg-row ${role === "bot" ? "bot-row" : "user-row"}`;
    if (role === "bot") {
      const av = document.createElement("div");
      av.className = "chat-avatar bot-avatar";
      av.title = AVATARS[currentAvatar].name;
      av.innerHTML = AVATARS[currentAvatar].svg;
      row.appendChild(av);
    }
    row.appendChild(msgNode);
    return row;
  }

  function appendMessage(role, text, meta, extra) {
    const div = document.createElement("div");
    div.className = `msg ${role}`;
    if (meta) {
      const m = document.createElement("div");
      m.className = "msg-meta";
      m.textContent = meta;
      div.appendChild(m);
    }
    const body = document.createElement("div");
    body.textContent = text;
    div.appendChild(body);

    if (extra && (extra.copyable || extra.speakable)) {
      const actions = document.createElement("div");
      actions.className = "msg-actions";
      if (extra.copyable) {
        const cBtn = document.createElement("button");
        cBtn.type = "button";
        cBtn.className = "msg-action-btn";
        cBtn.textContent = "📋 Copy Content";
        cBtn.addEventListener("click", () => copyText(text));
        actions.appendChild(cBtn);
      }
      if (extra.speakable) {
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "msg-action-btn";
        sBtn.textContent = "🔊 Listen Preview";
        sBtn.addEventListener("click", () => speakText(text.slice(0, 500), extra.lang === "bn"));
        actions.appendChild(sBtn);
      }
      div.appendChild(actions);
    }

    if (extra && Array.isArray(extra.options) && extra.options.length > 0) {
      const optWrap = document.createElement("div");
      optWrap.className = "msg-options";
      extra.options.forEach((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "msg-opt-btn";
        b.textContent = opt.label;
        b.addEventListener("click", () => handleChatSend(opt.label, opt.value));
        optWrap.appendChild(b);
      });
      div.appendChild(optWrap);
    }

    chatMessages.appendChild(wrapWithAvatar(role, div));
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function renderBotTurn(turn) {
    appendMessage("bot", turn.text, `${AVATARS[currentAvatar].name} • ${turn.mode}`, turn);
  }

  async function handleChatSend(message, optionValue) {
    const clean = (message || "").trim();
    if (!clean) return;
    appendMessage("user", clean);
    chatInput.value = "";
    const result = await window.AnwarAgent.processInput(clean, "", optionValue);
    renderBotTurn(result);
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleChatSend(chatInput.value);
  });

  const restartBtn = document.getElementById("btn-restart-wizard");
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      chatMessages.innerHTML = "";
      renderBotTurn(window.AnwarAgent.getWelcomeTurn());
      showToast("Started new interactive brief!");
    });
  }

  // Launch interactive welcome turn on load
  renderBotTurn(window.AnwarAgent.getWelcomeTurn());

  // === 0. DIRECT MARKETING CONSULTANCY CHAT (TEXT + AUDIO INPUT + PICTURE INPUT — EN & বাংলা) ===
  const consultForm = document.getElementById("consult-form");
  const consultInput = document.getElementById("consult-input");
  const consultMessages = document.getElementById("consult-messages");
  const consultLang = document.getElementById("consult-lang");
  const consultWeb = document.getElementById("consult-web");
  const consultAttachBar = document.getElementById("consult-attach-preview");
  const consultImgInput = document.getElementById("consult-image-input");
  const consultAudioInput = document.getElementById("consult-audio-input");
  const btnConsultImg = document.getElementById("btn-consult-img");
  const btnConsultAudio = document.getElementById("btn-consult-audio");
  const btnConsultMic = document.getElementById("btn-consult-mic");

  let pendingImage = null; // { name, dataUrl, width, height }
  let pendingAudio = null; // { name, objectUrl }
  let activeRecognition = null;

  function renderAttachPreview() {
    if (!consultAttachBar) return;
    consultAttachBar.innerHTML = "";
    if (!pendingImage && !pendingAudio) {
      consultAttachBar.classList.remove("has-items");
      return;
    }
    consultAttachBar.classList.add("has-items");

    if (pendingImage) {
      const chip = document.createElement("div");
      chip.className = "attach-chip";
      chip.innerHTML = `<img src="${pendingImage.dataUrl}" alt="preview" /><span>🖼️ ${pendingImage.name}</span><button type="button" class="attach-remove" title="Remove">✕</button>`;
      chip.querySelector(".attach-remove").addEventListener("click", () => {
        pendingImage = null;
        if (consultImgInput) consultImgInput.value = "";
        renderAttachPreview();
      });
      consultAttachBar.appendChild(chip);
    }

    if (pendingAudio) {
      const chip = document.createElement("div");
      chip.className = "attach-chip";
      chip.innerHTML = `<span>🎵 ${pendingAudio.name}</span><button type="button" class="attach-remove" title="Remove">✕</button>`;
      chip.querySelector(".attach-remove").addEventListener("click", () => {
        pendingAudio = null;
        if (consultAudioInput) consultAudioInput.value = "";
        renderAttachPreview();
      });
      consultAttachBar.appendChild(chip);
    }
  }

  if (btnConsultImg && consultImgInput) {
    btnConsultImg.addEventListener("click", () => consultImgInput.click());
    consultImgInput.addEventListener("change", () => {
      const file = consultImgInput.files && consultImgInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        const probe = new Image();
        probe.onload = () => {
          pendingImage = { name: file.name, dataUrl, width: probe.width, height: probe.height };
          renderAttachPreview();
          showToast(`Picture attached: ${file.name}`);
        };
        probe.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  if (btnConsultAudio && consultAudioInput) {
    btnConsultAudio.addEventListener("click", () => consultAudioInput.click());
    consultAudioInput.addEventListener("change", () => {
      const file = consultAudioInput.files && consultAudioInput.files[0];
      if (!file) return;
      pendingAudio = { name: file.name, objectUrl: URL.createObjectURL(file) };
      renderAttachPreview();
      showToast(`Audio attached: ${file.name}`);
    });
  }

  // Live Microphone Voice-to-Text Input (Bangla & English)
  if (btnConsultMic) {
    btnConsultMic.addEventListener("click", () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        showToast("Voice mic not supported in this browser — use 🎵 Audio Upload instead!");
        return;
      }
      if (activeRecognition) {
        activeRecognition.stop();
        activeRecognition = null;
        btnConsultMic.classList.remove("recording");
        return;
      }
      const rec = new SpeechRec();
      rec.lang = consultLang.value === "en" ? "en-US" : "bn-BD";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      activeRecognition = rec;
      btnConsultMic.classList.add("recording");
      showToast(rec.lang === "bn-BD" ? "🎙️ বাংলায় বলুন — শুনছি..." : "🎙️ Speak now — listening...");

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        consultInput.value = (consultInput.value ? consultInput.value + " " : "") + transcript;
        showToast("Voice captured!");
      };
      rec.onerror = () => {
        showToast("Mic stopped or permission denied.");
      };
      rec.onend = () => {
        activeRecognition = null;
        btnConsultMic.classList.remove("recording");
      };
      rec.start();
    });
  }

  function appendConsultMsg(role, text, meta, extra) {
    const div = document.createElement("div");
    div.className = `msg ${role}`;
    if (meta) {
      const m = document.createElement("div");
      m.className = "msg-meta";
      m.textContent = meta;
      div.appendChild(m);
    }

    if (extra && extra.attachedImage) {
      const im = document.createElement("img");
      im.className = "chat-user-img";
      im.src = extra.attachedImage.dataUrl;
      im.alt = extra.attachedImage.name;
      div.appendChild(im);
    }

    if (extra && extra.attachedAudio) {
      const au = document.createElement("audio");
      au.className = "chat-user-audio";
      au.controls = true;
      au.src = extra.attachedAudio.objectUrl;
      div.appendChild(au);
    }

    const body = document.createElement("div");
    body.textContent = text;
    div.appendChild(body);

    if (extra && Array.isArray(extra.webResults) && extra.webResults.length > 0) {
      const linksBox = document.createElement("div");
      linksBox.style.marginTop = "10px";
      linksBox.style.fontSize = "12.5px";
      linksBox.innerHTML = `<strong style="color:#0f766e;">🔗 Web Sources:</strong> ` + extra.webResults
        .map((r) => `<a href="${r.url}" target="_blank" rel="noopener" style="color:#966c06;margin-right:10px;text-decoration:underline;font-weight:700;">${r.title} ↗</a>`)
        .join(" ");
      div.appendChild(linksBox);
    }

    if (role === "bot" && extra && !extra.loading) {
      const actions = document.createElement("div");
      actions.className = "msg-actions";
      const cBtn = document.createElement("button");
      cBtn.type = "button";
      cBtn.className = "msg-action-btn";
      cBtn.textContent = "📋 Copy Answer";
      cBtn.addEventListener("click", () => copyText(text));
      actions.appendChild(cBtn);

      const sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.className = "msg-action-btn";
      sBtn.textContent = "🔊 Listen Preview";
      sBtn.addEventListener("click", () => speakText(text.slice(0, 500), extra.lang === "bn"));
      actions.appendChild(sBtn);
      div.appendChild(actions);

      if (Array.isArray(extra.related) && extra.related.length > 0) {
        const relWrap = document.createElement("div");
        relWrap.className = "msg-options";
        extra.related.forEach((opt) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "msg-opt-btn";
          b.textContent = `❓ ${opt.label}`;
          b.addEventListener("click", () => handleConsultSend(opt.value));
          relWrap.appendChild(b);
        });
        div.appendChild(relWrap);
      }
    }

    const wrapped = wrapWithAvatar(role, div);
    consultMessages.appendChild(wrapped);
    consultMessages.scrollTop = consultMessages.scrollHeight;
    return wrapped;
  }

  async function handleConsultSend(question) {
    const clean = (question || "").trim();
    const imgSnap = pendingImage;
    const audSnap = pendingAudio;

    if (!clean && !imgSnap && !audSnap) {
      showToast("Type a question, speak via 🎙️, or attach a 🖼️ picture / 🎵 audio!");
      return;
    }

    const displayPrompt =
      clean ||
      (imgSnap && audSnap
        ? `Attached Picture (${imgSnap.name}) & Audio (${audSnap.name}) — please review for marketing!`
        : imgSnap
          ? `Attached Picture (${imgSnap.name}) — please review & suggest ad copy!`
          : `Attached Audio (${audSnap.name}) — please give voiceover & marketing tips!`);

    appendConsultMsg("user", displayPrompt, null, { attachedImage: imgSnap, attachedAudio: audSnap });
    consultInput.value = "";
    pendingImage = null;
    pendingAudio = null;
    if (consultImgInput) consultImgInput.value = "";
    if (consultAudioInput) consultAudioInput.value = "";
    renderAttachPreview();

    const loadingNode = appendConsultMsg(
      "bot",
      consultWeb.checked ? "🔎 Analyzing input + Searching Internet + FAQ Database..." : "📚 Analyzing input + Checking Marketing Database...",
      `${AVATARS[currentAvatar].name} • Working`,
      { loading: true }
    );

    const res = await window.AnwarConsultant.chat({
      query: displayPrompt,
      langMode: consultLang.value,
      useWebSearch: consultWeb.checked && !imgSnap && !audSnap ? true : consultWeb.checked,
      apiKey: ""
    });

    let mediaNotes = "";
    if (imgSnap) {
      const aspect = (imgSnap.width / Math.max(1, imgSnap.height)).toFixed(2);
      const bestPlat = aspect > 1.3 ? "YouTube Thumbnail / Web Banner (16:9)" : aspect < 0.85 ? "Reels / TikTok / Story (9:16)" : "Facebook / Instagram Feed (1:1 or 4:5)";
      mediaNotes +=
        `\n\n🖼️ PICTURE REVIEW (${imgSnap.name} • ${imgSnap.width}×${imgSnap.height}px):\n` +
        `• Best Platform Fit: ${bestPlat}\n` +
        `• Neuromarketing Visual Tip: Keep headline under 5 words, add a contrasting CTA badge, and use Canva (1-Click top bar) for crisp Bangla/English overlay text!\n` +
        `• বাংলা ছবি টিপস: এই ছবিটি ${bestPlat}-এর জন্য দারুণ মানাবে — Canva-তে Hind Siliguri ফন্টে একটি স্পষ্ট অফার ব্যাজ যোগ করলে CTR অনেক বাড়বে!`;
    }
    if (audSnap) {
      mediaNotes +=
        `\n\n🎵 AUDIO REVIEW (${audSnap.name}):\n` +
        `• Pro Audio Tip: Clean background noise free with Adobe Podcast Enhance, keep the hook inside the first 3 seconds, and add animated CapCut captions (70% watch muted).\n` +
        `• বাংলা অডিও টিপস: অডিওর প্রথম ৩ সেকেন্ডে আকর্ষণীয় হুক রাখুন এবং ভিডিওতে CapCut দিয়ে বড় ক্যাপশন দিন!`;
    }

    loadingNode.remove();
    appendConsultMsg("bot", res.text + mediaNotes, `${AVATARS[currentAvatar].name} • ${res.mode}`, res);
  }

  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleConsultSend(consultInput.value);
    });
  }

  document.querySelectorAll("#consult-faq-chips .chip").forEach((chip) => {
    chip.addEventListener("click", () => handleConsultSend(chip.dataset.q));
  });

  // === 0B. 6 SPECIALIZED FREE AI AGENTS (AUTO-ROTATION & LIVE IMAGE) ===
  document.querySelectorAll("#spec-subtabs .subtab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.spectab;
      document.querySelectorAll("#spec-subtabs .subtab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll("#panel-specialists .subpanel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`spectab-${target}`).classList.add("active");
    });
  });

  // 1. Writing Content Agent
  const btnSpWrite = document.getElementById("btn-sp-write");
  if (btnSpWrite) {
    btnSpWrite.addEventListener("click", async () => {
      const outEl = document.getElementById("sp-w-out");
      const engEl = document.getElementById("sp-w-engine");
      outEl.textContent = "🔄 Auto-rotating free AI writing engine... please wait...";
      engEl.textContent = "Generating...";
      const res = await window.AnwarSpecialists.writeContent({
        topic: document.getElementById("sp-w-topic").value,
        contentType: document.getElementById("sp-w-type").value,
        tone: document.getElementById("sp-w-tone").value,
        lang: document.getElementById("sp-w-lang").value
      });
      outEl.textContent = res.text;
      engEl.textContent = res.engine;
      showToast(`Written via ${res.engine}`);
    });
    document.getElementById("btn-sp-w-speak").addEventListener("click", () => {
      const lang = document.getElementById("sp-w-lang").value;
      speakText(document.getElementById("sp-w-out").textContent.slice(0, 500), lang === "bn");
    });
  }

  // 2. Live AI Picture Making Agent
  function runLivePicture() {
    const prompt = document.getElementById("sp-p-prompt").value.trim() || "Luxury golden marketing product poster";
    const style = document.getElementById("sp-p-style").value;
    const mood = document.getElementById("sp-p-mood").value;
    const ratio = document.getElementById("sp-p-ratio").value;
    const stage = document.getElementById("sp-p-stage");
    const dlBtn = document.getElementById("btn-sp-pic-dl");
    const regenBtn = document.getElementById("btn-sp-pic-regen");

    const pic = window.AnwarSpecialists.buildPictureUrl({ prompt, style, mood, ratio });
    stage.innerHTML = `<div style="color:#966c06;font-weight:700;padding:24px;">🎨 Generating your real AI picture (100% Free, Zero Key)...<br/><small style="color:#57534e;">Usually takes 4–10 seconds</small></div>`;

    const img = new Image();
    img.alt = prompt;
    img.onload = () => {
      stage.innerHTML = "";
      stage.appendChild(img);
      dlBtn.href = pic.url;
      dlBtn.style.display = "inline-flex";
      regenBtn.style.display = "inline-flex";
      showToast("AI Picture generated!");
    };
    img.onerror = () => {
      stage.innerHTML = `<div style="padding:18px;color:#7c2d12;font-size:13.5px;"><strong>Live image server busy or offline.</strong><br/>Click below to open your ready prompt in a 100% Free Unlimited Generator (Perchance / Pollinations) or Canva:<br/><div style="margin-top:10px;background:#fff;padding:10px;border-radius:8px;border:1px solid #dfd6c3;font-size:12px;">${pic.fullPrompt}</div></div>`;
      dlBtn.href = pic.url;
      dlBtn.style.display = "inline-flex";
      regenBtn.style.display = "inline-flex";
    };
    img.src = pic.url;
  }

  const btnSpPic = document.getElementById("btn-sp-pic");
  if (btnSpPic) {
    btnSpPic.addEventListener("click", runLivePicture);
    document.getElementById("btn-sp-pic-regen").addEventListener("click", runLivePicture);
  }

  // 3. Research Paper Agent
  const btnSpResearch = document.getElementById("btn-sp-research");
  if (btnSpResearch) {
    btnSpResearch.addEventListener("click", async () => {
      const outEl = document.getElementById("sp-r-out");
      const engEl = document.getElementById("sp-r-engine");
      outEl.textContent = "🔎 Searching live web sources & drafting academic Research Paper...";
      engEl.textContent = "Researching...";
      const res = await window.AnwarSpecialists.makeResearchPaper({
        topic: document.getElementById("sp-r-topic").value,
        level: document.getElementById("sp-r-level").value,
        citation: document.getElementById("sp-r-cite").value,
        lang: document.getElementById("sp-r-lang").value
      });
      outEl.textContent = res.text;
      engEl.textContent = res.engine;
      showToast("Research Paper ready!");
    });
  }

  // 4. Essay Maker Agent
  const btnSpEssay = document.getElementById("btn-sp-essay");
  if (btnSpEssay) {
    btnSpEssay.addEventListener("click", async () => {
      const outEl = document.getElementById("sp-e-out");
      const engEl = document.getElementById("sp-e-engine");
      outEl.textContent = "📝 Auto-rotating free AI engine to write your Essay...";
      engEl.textContent = "Writing...";
      const res = await window.AnwarSpecialists.makeEssay({
        topic: document.getElementById("sp-e-topic").value,
        essayType: document.getElementById("sp-e-type").value,
        length: document.getElementById("sp-e-len").value,
        lang: document.getElementById("sp-e-lang").value
      });
      outEl.textContent = res.text;
      engEl.textContent = res.engine;
      showToast("Essay generated!");
    });
  }

  // 5. Note Maker Agent
  const btnSpNote = document.getElementById("btn-sp-note");
  if (btnSpNote) {
    btnSpNote.addEventListener("click", async () => {
      const outEl = document.getElementById("sp-n-out");
      const engEl = document.getElementById("sp-n-engine");
      outEl.textContent = "📒 Creating structured study notes & revision flashcards...";
      engEl.textContent = "Building Notes...";
      const res = await window.AnwarSpecialists.makeNotes({
        topic: document.getElementById("sp-n-topic").value,
        format: document.getElementById("sp-n-fmt").value,
        lang: document.getElementById("sp-n-lang").value
      });
      outEl.textContent = res.text;
      engEl.textContent = res.engine;
      showToast("Study Notes ready!");
    });
  }

  // 6. Book Cover Maker Agent
  const btnSpBook = document.getElementById("btn-sp-book");
  if (btnSpBook) {
    btnSpBook.addEventListener("click", () => {
      const res = window.AnwarSpecialists.makeBookCover({
        title: document.getElementById("sp-b-title").value,
        subtitle: document.getElementById("sp-b-sub").value,
        author: document.getElementById("sp-b-author").value,
        genre: document.getElementById("sp-b-genre").value,
        mood: document.getElementById("sp-b-mood").value
      });
      const preview = document.getElementById("sp-b-preview");
      const outEl = document.getElementById("sp-b-out");
      const dlBtn = document.getElementById("btn-sp-book-dl");

      preview.innerHTML = `
        <div class="book-cover-stage">
          <img src="${res.url}" alt="${res.title}" onerror="this.style.opacity=0.2" />
          <div class="book-cover-overlay">
            <div>
              <div class="book-cover-title">${res.title}</div>
              <div class="book-cover-sub">${res.subtitle}</div>
            </div>
            <div class="book-cover-author">${res.author}</div>
          </div>
        </div>
      `;
      outEl.textContent = res.blurb;
      dlBtn.href = res.url;
      dlBtn.style.display = "inline-flex";
      showToast("Live AI Book Cover & Blurb generated!");
    });
  }

  // === 0C. 9 FREE AIs HUB (GEMINI, CHATGPT, GROK, CLAUDE, DEEPSEEK, LLAMA + 3 FREE AIs) ===
  const FREE_AI_HUB_LIST = [
    {
      name: "Google Gemini (Free)",
      badge: "Best Bangla + EN",
      url: "https://gemini.google.com",
      desc: "Free Google AI for Bangla & English marketing copy, strategy, research, essays, and brainstorming."
    },
    {
      name: "ChatGPT (Free Version)",
      badge: "Everyday Free AI",
      url: "https://chatgpt.com",
      desc: "Free everyday chat, ad headlines, email sequences, scripts, and marketing ideas with zero payment."
    },
    {
      name: "Grok (Free)",
      badge: "Real-Time Trends",
      url: "https://grok.com",
      desc: "xAI's free assistant for live social trends, bold marketing hooks, and fast image generation."
    },
    {
      name: "Claude (Free Version)",
      badge: "Natural Writing",
      url: "https://claude.ai",
      desc: "Anthropic's free tier for human-sounding storytelling, long-form articles, essays, and landing pages."
    },
    {
      name: "DeepSeek (100% Free)",
      badge: "Unlimited Free",
      url: "https://chat.deepseek.com",
      desc: "100% free unlimited AI chat & DeepThink reasoning for research papers, strategy, and coding."
    },
    {
      name: "Meta AI (Llama)",
      badge: "Unlimited • Llama",
      url: "https://www.meta.ai",
      desc: "Powered by Meta Llama — 100% free unlimited chat plus instant free AI image generation."
    },
    {
      name: "Duck.ai (Free AI #7)",
      badge: "No Signup • Free",
      url: "https://duck.ai",
      desc: "100% free anonymous multi-model AI chat (GPT, Claude, Llama, Mistral) with zero login or payment."
    },
    {
      name: "Qwen Chat (Free AI #8)",
      badge: "Unlimited Free",
      url: "https://chat.qwen.ai",
      desc: "Alibaba's 100% free unlimited AI with strong Bangla & English writing, web search, and image generation."
    },
    {
      name: "HuggingChat (Free AI #9)",
      badge: "Open Source Free",
      url: "https://huggingface.co/chat",
      desc: "100% free open-source AI models with built-in live web search and zero credit limits."
    }
  ];

  function renderFreeAiHub() {
    const grid = document.getElementById("free-ai-hub-grid");
    if (!grid) return;
    grid.innerHTML = "";
    FREE_AI_HUB_LIST.forEach((ai) => {
      const card = document.createElement("div");
      card.className = "tool-card";
      card.innerHTML = `
        <div class="tool-top">
          <div class="tool-name">${ai.name}</div>
          <span class="badge badge-green">${ai.badge}</span>
        </div>
        <div style="font-size:13px;color:#292524;">${ai.desc}</div>
        <div style="margin-top:auto;padding-top:8px;">
          <a href="${ai.url}" target="_blank" rel="noopener" class="btn hub-launch-btn" style="width:100%;text-decoration:none;">Copy Prompt &amp; Open ${ai.name.split(" ")[0]} ↗</a>
        </div>
      `;
      const launchLink = card.querySelector(".hub-launch-btn");
      launchLink.addEventListener("click", () => {
        const promptVal = (document.getElementById("hub-quick-prompt")?.value || "").trim();
        if (promptVal && navigator.clipboard) {
          navigator.clipboard.writeText(promptVal).catch(() => {});
          showToast(`Prompt copied! Paste it directly in ${ai.name.split(" ")[0]}.`);
        }
      });
      grid.appendChild(card);
    });
  }

  const btnCopyHub = document.getElementById("btn-copy-hub-prompt");
  if (btnCopyHub) {
    btnCopyHub.addEventListener("click", () => {
      const val = document.getElementById("hub-quick-prompt").value.trim();
      if (!val) {
        showToast("Write a prompt in the box first!");
        return;
      }
      copyText(val);
    });
    document.getElementById("btn-clear-hub-prompt").addEventListener("click", () => {
      document.getElementById("hub-quick-prompt").value = "";
      showToast("Prompt cleared.");
    });
  }

  // === 1A. MARKETING TRAINING PROGRAM (SCHEDULE -> CHAPTER -> EXAM -> RETAKE/UNLOCK) ===
  const COURSE = window.ANWAR_TRAINING_COURSE || [];
  let trainingState = (function loadTraining() {
    try {
      const raw = JSON.parse(localStorage.getItem("anwar_training_state") || "{}");
      return {
        passedChapters: Array.isArray(raw.passedChapters) ? raw.passedChapters : [],
        activeChapter: Number(raw.activeChapter) || 1,
        mode: "lesson",
        lastResult: null
      };
    } catch (_) {
      return { passedChapters: [], activeChapter: 1, mode: "lesson", lastResult: null };
    }
  })();

  function saveTraining() {
    localStorage.setItem(
      "anwar_training_state",
      JSON.stringify({
        passedChapters: trainingState.passedChapters,
        activeChapter: trainingState.activeChapter
      })
    );
  }

  function maxUnlockedChapter() {
    return Math.min(COURSE.length, trainingState.passedChapters.length + 1);
  }

  function renderTraining() {
    const grid = document.getElementById("training-schedule-grid");
    const stage = document.getElementById("training-stage");
    const cert = document.getElementById("training-cert");
    const pctLabel = document.getElementById("training-pct-label");
    const bar = document.getElementById("training-progress-bar");
    const pill = document.getElementById("training-progress-pill");
    if (!grid || !stage || COURSE.length === 0) return;

    const passedCount = trainingState.passedChapters.length;
    const pct = Math.round((passedCount / COURSE.length) * 100);
    pctLabel.textContent = `${pct}% Completed (${passedCount} / ${COURSE.length} Chapters Passed)`;
    bar.style.width = `${pct}%`;
    if (pill) pill.textContent = `${passedCount}/${COURSE.length}`;

    const unlocked = maxUnlockedChapter();
    if (trainingState.activeChapter > unlocked) trainingState.activeChapter = unlocked;

    // Render 6-chapter schedule cards
    grid.innerHTML = "";
    COURSE.forEach((ch) => {
      const isPassed = trainingState.passedChapters.includes(ch.chapter);
      const isLocked = ch.chapter > unlocked;
      const isActive = ch.chapter === trainingState.activeChapter;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chapter-tile ${isActive ? "active-ch" : ""} ${isPassed ? "passed" : ""} ${isLocked ? "locked" : ""}`;
      const statusBadge = isPassed
        ? `<span class="badge badge-green">✅ Passed</span>`
        : isLocked
          ? `<span class="badge">🔒 Locked</span>`
          : `<span class="badge badge-amber">📖 Active</span>`;

      btn.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:800;color:#966c06;">${ch.schedule} • Ch ${ch.chapter}</span>
          ${statusBadge}
        </div>
        <div style="font-size:13.5px;font-weight:700;margin-bottom:4px;">${ch.title}</div>
        <div style="font-size:11.5px;color:#57534e;">⏱ ${ch.duration} • 4-Question Exam</div>
      `;
      btn.addEventListener("click", () => {
        if (isLocked) {
          showToast(`Pass Chapter ${unlocked} Exam first to unlock Chapter ${ch.chapter}!`);
          return;
        }
        trainingState.activeChapter = ch.chapter;
        trainingState.mode = "lesson";
        trainingState.lastResult = null;
        saveTraining();
        renderTraining();
      });
      grid.appendChild(btn);
    });

    const ch = COURSE.find((c) => c.chapter === trainingState.activeChapter) || COURSE[0];
    const isAlreadyPassed = trainingState.passedChapters.includes(ch.chapter);

    if (trainingState.mode === "lesson") {
      const lessonItems = ch.lessons
        .map((l, idx) => `<li style="margin-bottom:10px;line-height:1.6;"><strong>Lesson ${idx + 1}:</strong> ${l}</li>`)
        .join("");

      stage.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <div>
            <span class="badge">${ch.schedule} • Chapter ${ch.chapter} of ${COURSE.length}</span>
            <h3 style="margin-top:8px;font-size:20px;">${ch.title}</h3>
            <div style="font-size:13.5px;color:#be185d;font-weight:600;margin-top:2px;">${ch.bnTitle}</div>
          </div>
          ${isAlreadyPassed ? `<span class="badge badge-green">✅ Exam Already Passed</span>` : `<span class="badge badge-amber">Step 1: Study Chapter</span>`}
        </div>
        <ul style="padding-left:20px;margin:14px 0;font-size:14px;color:#1c1917;">${lessonItems}</ul>
        <div class="bn-box" style="margin-bottom:16px;"><strong>🇧🇩 বাংলা সারাংশ:</strong> ${ch.bnSummary}</div>
        <div class="btn-row">
          <button id="btn-start-exam" class="btn btn-accent">✅ Mark Chapter ${ch.chapter} Completed & Take Exam 📝</button>
          <button id="btn-listen-chapter" class="btn btn-secondary">🔊 Listen Chapter Summary</button>
        </div>
      `;

      document.getElementById("btn-start-exam").addEventListener("click", () => {
        trainingState.mode = "exam";
        trainingState.lastResult = null;
        renderTraining();
      });
      document.getElementById("btn-listen-chapter").addEventListener("click", () => {
        speakText(`${ch.title}. ${ch.lessons.join(" ")}`, false);
      });
    } else {
      // Exam Mode
      const questionsHtml = ch.exam
        .map((item, qIdx) => {
          const optsHtml = item.options
            .map(
              (opt, oIdx) => `
              <label class="exam-opt">
                <input type="radio" name="exam_q_${qIdx}" value="${oIdx}" />
                <span>${opt}</span>
              </label>`
            )
            .join("");
          return `
            <div class="exam-q-card">
              <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Q${qIdx + 1}. ${item.q}</div>
              ${optsHtml}
            </div>`;
        })
        .join("");

      stage.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div>
            <span class="badge badge-amber">📝 Chapter ${ch.chapter} Exam (Pass Mark: 75% / 3 of 4)</span>
            <h3 style="margin-top:6px;">${ch.title}</h3>
          </div>
          <button id="btn-back-lesson" class="btn btn-secondary">⬅ Review Chapter ${ch.chapter}</button>
        </div>
        <form id="chapter-exam-form">
          ${questionsHtml}
          <button type="submit" class="btn" style="width:100%;">Submit Chapter ${ch.chapter} Exam 🎯</button>
        </form>
        <div id="exam-feedback-area"></div>
      `;

      document.getElementById("btn-back-lesson").addEventListener("click", () => {
        trainingState.mode = "lesson";
        renderTraining();
      });

      document.getElementById("chapter-exam-form").addEventListener("submit", (e) => {
        e.preventDefault();
        let score = 0;
        const reviewLines = [];
        for (let i = 0; i < ch.exam.length; i++) {
          const checked = document.querySelector(`input[name="exam_q_${i}"]:checked`);
          if (!checked) {
            showToast(`Please answer Question ${i + 1} before submitting!`);
            return;
          }
          const picked = Number(checked.value);
          const correct = ch.exam[i].answer;
          if (picked === correct) {
            score++;
            reviewLines.push(`✅ Q${i + 1}: Correct — ${ch.exam[i].explain}`);
          } else {
            reviewLines.push(`❌ Q${i + 1}: Correct answer is "${ch.exam[i].options[correct]}" — ${ch.exam[i].explain}`);
          }
        }

        const passed = score >= 3; // 75% pass mark
        const feedbackEl = document.getElementById("exam-feedback-area");
        if (passed) {
          if (!trainingState.passedChapters.includes(ch.chapter)) {
            trainingState.passedChapters.push(ch.chapter);
            saveTraining();
          }
          const hasNext = ch.chapter < COURSE.length;
          feedbackEl.innerHTML = `
            <div class="alert-pass">
              <h4 style="margin-bottom:6px;">🎉 CONGRATULATIONS! You Passed Chapter ${ch.chapter} Exam (${score}/${ch.exam.length})!</h4>
              <p style="font-size:13.5px;margin-bottom:10px;">অভিনন্দন! আপনি অধ্যায় ${ch.chapter}-এর পরীক্ষায় উত্তীর্ণ হয়েছেন। ${hasNext ? `অধ্যায় ${ch.chapter + 1} এখন আনলক হয়েছে!` : "আপনি পুরো মার্কেটিং ট্রেনিং প্রোগ্রাম সফলভাবে শেষ করেছেন!"}</p>
              <div style="font-size:12.5px;white-space:pre-line;margin-bottom:12px;">${reviewLines.join("\n")}</div>
              ${hasNext ? `<button id="btn-next-chapter" type="button" class="btn btn-accent">➡️ Proceed to Chapter ${ch.chapter + 1}</button>` : ""}
            </div>
          `;
          if (hasNext) {
            document.getElementById("btn-next-chapter").addEventListener("click", () => {
              trainingState.activeChapter = ch.chapter + 1;
              trainingState.mode = "lesson";
              saveTraining();
              renderTraining();
            });
          } else {
            renderTraining();
          }
        } else {
          feedbackEl.innerHTML = `
            <div class="alert-fail">
              <h4 style="margin-bottom:6px;">⚠️ Exam Not Passed (${score}/${ch.exam.length}) — Advice: Retake Chapter ${ch.chapter} Again!</h4>
              <p style="font-size:13.5px;margin-bottom:10px;">
                <strong>Mentor Advice (EN):</strong> You need at least 3/4 (75%) to unlock Chapter ${Math.min(COURSE.length, ch.chapter + 1)}. Please review Chapter ${ch.chapter} carefully and retake the exam — mastering each step ensures real marketing results!<br/>
                <strong>মেন্টর পরামর্শ (বাংলা):</strong> পরবর্তী অধ্যায়ে যাওয়ার আগে কমপক্ষে ৩/৪ পেতে হবে। অনুগ্রহ করে <strong>অধ্যায় ${ch.chapter} আবার ভালো করে পড়ুন</strong> এবং পুনরায় পরীক্ষা দিন!
              </p>
              <div style="font-size:12.5px;white-space:pre-line;margin-bottom:12px;">${reviewLines.join("\n")}</div>
              <button id="btn-retake-chapter" type="button" class="btn" style="background:#ef4444;">🔁 Retake Chapter ${ch.chapter} Lesson Again</button>
            </div>
          `;
          document.getElementById("btn-retake-chapter").addEventListener("click", () => {
            trainingState.mode = "lesson";
            renderTraining();
            showToast(`Reviewing Chapter ${ch.chapter} — you got this!`);
          });
        }
      });
    }

    // Show Mastery Certificate when all 6 chapters passed
    if (passedCount === COURSE.length) {
      cert.style.display = "block";
      cert.innerHTML = `
        <div style="font-size:34px;margin-bottom:8px;">🏆</div>
        <h3 style="font-size:22px;color:#fcd34d;margin-bottom:6px;">ANWAR_AI_MARKETING — PRO MASTERY CERTIFIED!</h3>
        <p style="font-size:14px;color:#e2e8f0;max-width:640px;margin:0 auto 10px;">
          Congratulations! You have completed all 6 Chapters and passed every exam across Marketing Foundations, Neuromarketing, Bilingual Copywriting, Paid Ads & Funnels, Free AI Content Production, and Pro Scaling!
        </p>
        <div style="font-size:13px;color:#6ee7b7;font-weight:700;">অভিনন্দন! আপনি সম্পূর্ণ ১২-দিনের প্রো মার্কেটিং ট্রেনিং প্রোগ্রাম সফলভাবে সম্পন্ন করেছেন।</div>
      `;
    } else {
      cert.style.display = "none";
    }
  }

  const resetTrainBtn = document.getElementById("btn-reset-training");
  if (resetTrainBtn) {
    resetTrainBtn.addEventListener("click", () => {
      trainingState = { passedChapters: [], activeChapter: 1, mode: "lesson", lastResult: null };
      saveTraining();
      renderTraining();
      showToast("Training progress reset to Chapter 1.");
    });
  }

  // === 1P & 1S. PRODUCT MARKETING & SERVICE MARKETING STUDIOS ===
  function runPmGen() {
    document.getElementById("pm-output").textContent = window.AnwarGenerator.generateProductMarketing({
      name: document.getElementById("pm-name").value,
      category: document.getElementById("pm-cat").value,
      usp: document.getElementById("pm-usp").value,
      offer: document.getElementById("pm-offer").value,
      lang: document.getElementById("pm-lang").value
    });
  }

  function runSmGen() {
    document.getElementById("sm-output").textContent = window.AnwarGenerator.generateServiceMarketing({
      name: document.getElementById("sm-name").value,
      type: document.getElementById("sm-type").value,
      client: document.getElementById("sm-client").value,
      proof: document.getElementById("sm-proof").value,
      lang: document.getElementById("sm-lang").value
    });
  }

  document.getElementById("btn-gen-pm").addEventListener("click", () => {
    runPmGen();
    showToast("Product Marketing plan generated!");
  });

  document.getElementById("btn-speak-pm").addEventListener("click", () => {
    const lang = document.getElementById("pm-lang").value;
    speakText(document.getElementById("pm-output").textContent.slice(0, 500), lang === "bn");
  });

  document.getElementById("btn-gen-sm").addEventListener("click", () => {
    runSmGen();
    showToast("Service Marketing plan generated!");
  });

  document.getElementById("btn-speak-sm").addEventListener("click", () => {
    const lang = document.getElementById("sm-lang").value;
    speakText(document.getElementById("sm-output").textContent.slice(0, 500), lang === "bn");
  });

  // === 1B. FACEBOOK & YOUTUBE CONTENT BUTTONS ===
  function runFbGen() {
    const out = window.AnwarGenerator.generateFacebookContent({
      topic: document.getElementById("fb-topic").value,
      type: document.getElementById("fb-type").value,
      lang: document.getElementById("fb-lang").value,
      neuro: document.getElementById("fb-neuro").value
    });
    document.getElementById("fb-output").textContent = out;
  }

  function runYtGen() {
    const out = window.AnwarGenerator.generateYouTubeContent({
      topic: document.getElementById("yt-topic").value,
      format: document.getElementById("yt-format").value,
      lang: document.getElementById("yt-lang").value
    });
    document.getElementById("yt-output").textContent = out;
  }

  document.getElementById("btn-gen-fb").addEventListener("click", () => {
    runFbGen();
    showToast("Facebook content generated!");
  });

  document.getElementById("btn-speak-fb").addEventListener("click", () => {
    const lang = document.getElementById("fb-lang").value;
    speakText(document.getElementById("fb-output").textContent.slice(0, 500), lang === "bn");
  });

  document.getElementById("btn-gen-yt").addEventListener("click", () => {
    runYtGen();
    showToast("YouTube content generated!");
  });

  document.getElementById("btn-speak-yt").addEventListener("click", () => {
    const lang = document.getElementById("yt-lang").value;
    speakText(document.getElementById("yt-output").textContent.slice(0, 500), lang === "bn");
  });

  // === 1D & 1E. INSTAGRAM CONTENT & ANY PROMOTIONAL CONTENT (PURE TEXT) ===
  function downloadPlainTxt(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
  }

  const btnGenIg = document.getElementById("btn-gen-ig");
  if (btnGenIg) {
    btnGenIg.addEventListener("click", () => {
      const topic = document.getElementById("ig-topic").value.trim();
      if (!topic) {
        showToast("Please enter your Instagram product or topic first!");
        document.getElementById("ig-topic").focus();
        return;
      }
      const out = window.AnwarGenerator.generateInstagramPureText({
        topic,
        audience: document.getElementById("ig-audience").value,
        format: document.getElementById("ig-format").value,
        offer: document.getElementById("ig-offer").value,
        lang: document.getElementById("ig-lang").value
      });
      document.getElementById("ig-output").textContent = out;
      showToast("Pure text Instagram content generated!");
    });
    document.getElementById("btn-dl-ig").addEventListener("click", () => {
      downloadPlainTxt("instagram-content.txt", document.getElementById("ig-output").textContent);
      showToast("Downloaded instagram-content.txt");
    });
  }

  const btnGenAp = document.getElementById("btn-gen-ap");
  if (btnGenAp) {
    btnGenAp.addEventListener("click", () => {
      const name = document.getElementById("ap-name").value.trim();
      if (!name) {
        showToast("Please enter your business, product, or event name first!");
        document.getElementById("ap-name").focus();
        return;
      }
      const out = window.AnwarGenerator.generateAnyPromoPureText({
        name,
        channel: document.getElementById("ap-channel").value,
        audience: document.getElementById("ap-audience").value,
        offer: document.getElementById("ap-offer").value,
        benefit: document.getElementById("ap-benefit").value,
        lang: document.getElementById("ap-lang").value
      });
      document.getElementById("ap-output").textContent = out;
      showToast("Pure text promotional content generated!");
    });
    document.getElementById("btn-dl-ap").addEventListener("click", () => {
      downloadPlainTxt("promotional-content.txt", document.getElementById("ap-output").textContent);
      showToast("Downloaded promotional-content.txt");
    });
  }

  // === 2. BILINGUAL PROMO GENERATOR ===
  const promoOutput = document.getElementById("promo-output");

  function runPromoGen() {
    const cfg = {
      product: document.getElementById("promo-product").value,
      audience: document.getElementById("promo-audience").value,
      benefit: document.getElementById("promo-benefit").value,
      offer: document.getElementById("promo-offer").value,
      language: document.getElementById("promo-lang").value,
      platform: document.getElementById("promo-platform").value,
      framework: document.getElementById("promo-framework").value,
      neuro: document.getElementById("promo-neuro").value,
      tone: document.getElementById("promo-tone").value
    };
    promoOutput.textContent = window.AnwarGenerator.generatePromo(cfg);
  }

  document.getElementById("btn-generate-promo").addEventListener("click", () => {
    runPromoGen();
    showToast("Promo generated!");
  });

  document.getElementById("btn-copy-promo").addEventListener("click", () => copyText(promoOutput.textContent));

  document.getElementById("btn-download-promo").addEventListener("click", () => {
    const blob = new Blob([promoOutput.textContent], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "anwar-ai-marketing-promo.txt";
    a.click();
    showToast("Downloaded promo .txt!");
  });

  document.getElementById("btn-speak-promo").addEventListener("click", () => {
    const lang = document.getElementById("promo-lang").value;
    speakText(promoOutput.textContent.slice(0, 500), lang === "bn");
  });

  document.getElementById("btn-stop-speech").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    showToast("Audio stopped.");
  });

  // === 3. AI CREATIVE STUDIO ===
  document.getElementById("btn-gen-img").addEventListener("click", () => {
    const prompt = window.AnwarGenerator.generateImagePrompt({
      subject: document.getElementById("img-subject").value,
      style: document.getElementById("img-style").value,
      mood: document.getElementById("img-mood").value,
      ratio: document.getElementById("img-ratio").value,
      headline: document.getElementById("img-headline").value
    });
    document.getElementById("img-output").textContent = prompt;
    showToast("AI Image Prompt ready!");
  });

  document.getElementById("btn-gen-aud").addEventListener("click", () => {
    const res = window.AnwarGenerator.generateAudioScript({
      product: document.getElementById("aud-product").value,
      offer: document.getElementById("aud-offer").value,
      duration: document.getElementById("aud-duration").value,
      lang: document.getElementById("aud-lang").value
    });
    document.getElementById("aud-output").textContent = res.fullText;
    lastAudioSpeechText = res.speechText;
    showToast("Audio & Jingle script generated!");
  });

  document.getElementById("btn-play-aud").addEventListener("click", () => {
    const lang = document.getElementById("aud-lang").value;
    const text = lastAudioSpeechText || document.getElementById("aud-output").textContent;
    speakText(text, lang === "bn");
  });

  document.getElementById("btn-gen-vid").addEventListener("click", () => {
    const out = window.AnwarGenerator.generateVideoBlueprint({
      product: document.getElementById("vid-product").value,
      goal: document.getElementById("vid-goal").value,
      style: document.getElementById("vid-style").value,
      duration: document.getElementById("vid-duration").value
    });
    document.getElementById("vid-output").textContent = out;
    showToast("Video storyboard generated!");
  });

  document.querySelectorAll(".copy-target").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = document.getElementById(btn.dataset.target);
      copyText(el.textContent);
    });
  });

  // === 4. FREE AI TOOLS DIRECTORY ===
  const toolsGrid = document.getElementById("tools-grid");
  const toolSearch = document.getElementById("tool-search");
  let activeCategory = "All";

  function renderTools() {
    const q = toolSearch.value.trim().toLowerCase();
    const list = window.ANWAR_FREE_TOOLS.filter((t) => {
      const catOk = activeCategory === "All" || t.category === activeCategory;
      const searchOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.useCase.toLowerCase().includes(q) ||
        t.tip.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    toolsGrid.innerHTML = "";
    list.forEach((t) => {
      const card = document.createElement("div");
      card.className = "tool-card";
      card.innerHTML = `
        <div class="tool-top">
          <div>
            <div class="tool-name">${t.name}</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:2px;">${t.category}</div>
          </div>
          <span class="badge badge-green">${t.badge}</span>
        </div>
        <div style="font-size:13px;color:#e2e8f0;">${t.useCase}</div>
        <div style="font-size:12px;color:#93c5fd;"><strong>Free Tier:</strong> ${t.freeTier}</div>
        <div class="tip-box"><strong>Pro Tip:</strong> ${t.tip}</div>
        <div style="margin-top:auto;padding-top:6px;">
          <a href="${t.url}" target="_blank" rel="noopener" class="btn btn-secondary" style="width:100%;text-decoration:none;">Launch Free Tool ↗</a>
        </div>
      `;
      toolsGrid.appendChild(card);
    });
  }

  document.querySelectorAll("#panel-tools .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      document.querySelectorAll("#panel-tools .chip").forEach((b) => (b.style.background = ""));
      btn.style.background = "rgba(99, 102, 241, 0.45)";
      renderTools();
    });
  });
  toolSearch.addEventListener("input", renderTools);
  document.getElementById("tool-count-pill").textContent = `${window.ANWAR_FREE_TOOLS.length} Free`;

  // === 5. MARKETING LOGICS + ROI CALCULATOR ===
  function renderLogics() {
    const grid = document.getElementById("logics-grid");
    grid.innerHTML = "";
    window.ANWAR_MARKETING_LOGICS.forEach((l) => {
      const card = document.createElement("div");
      card.className = "tool-card";
      const stepsHtml = l.steps.map((s) => `<li style="margin-bottom:5px;">${s}</li>`).join("");
      card.innerHTML = `
        <div class="tool-top">
          <div class="tool-name">${l.name}</div>
          <span class="badge">${l.tag}</span>
        </div>
        <p style="font-size:13.5px;color:#cbd5e1;">${l.summary}</p>
        <ul style="padding-left:18px;font-size:13px;color:#e2e8f0;">${stepsHtml}</ul>
        <div class="bn-box"><strong>বাংলা টিপস:</strong> ${l.banglaTip}</div>
      `;
      grid.appendChild(card);
    });
  }

  function updateCalculator() {
    const budget = Math.max(1, Number(document.getElementById("calc-budget").value) || 0);
    const price = Math.max(0, Number(document.getElementById("calc-price").value) || 0);
    const orders = Math.max(1, Number(document.getElementById("calc-orders").value) || 0);

    const rev = price * orders;
    const roas = rev / budget;
    const cpa = budget / orders;
    const roi = ((rev - budget) / budget) * 100;

    document.getElementById("res-rev").textContent = rev.toLocaleString();
    document.getElementById("res-roas").textContent = `${roas.toFixed(2)}x`;
    document.getElementById("res-cpa").textContent = Math.round(cpa).toLocaleString();
    document.getElementById("res-roi").textContent = `${Math.round(roi)}%`;
  }

  ["calc-budget", "calc-price", "calc-orders"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalculator);
  });

  // === 6. NEUROMARKETING LAB ===
  function renderNeuro() {
    const grid = document.getElementById("neuro-grid");
    grid.innerHTML = "";
    window.ANWAR_NEUROMARKETING.forEach((n) => {
      const card = document.createElement("div");
      card.className = "tool-card";
      card.innerHTML = `
        <div class="tool-top">
          <div>
            <div class="tool-name">${n.name}</div>
            <div style="font-size:12px;color:#94a3b8;">Trigger: ${n.brainTrigger}</div>
          </div>
          <span class="badge badge-amber">${n.impact}</span>
        </div>
        <p style="font-size:13px;color:#cbd5e1;"><strong>Science:</strong> ${n.science}</p>
        <p style="font-size:13px;color:#e2e8f0;"><strong>How to Apply:</strong> ${n.howToUse}</p>
        <div class="tip-box"><strong>EN Example:</strong> "${n.enExample}"</div>
        <div class="bn-box"><strong>বাংলা উদাহরণ:</strong> "${n.bnExample}"</div>
      `;
      grid.appendChild(card);
    });
  }

  // Initialize all views
  syncAdminUI();
  renderAvatarSwitcher();
  appendConsultMsg(
    "bot",
    "👋 আসসালামু আলাইকুম ও স্বাগতম ANWAR_AI_MARKETING Direct Consultancy Chat-এ!\n" +
      "আপনি সরাসরি যেকোনো মার্কেটিং প্রশ্ন বাংলা অথবা ইংরেজিতে করতে পারেন। আমি লাইভ ইন্টারনেট সার্চ + আমাদের প্রো মার্কেটিং ও নিউরোমার্কেটিং ডাটাবেজ থেকে সাথে সাথে বাংলা ও ইংরেজি উভয় ভাষায় উত্তর দেব!\n\n" +
      "Ask any marketing, Facebook/TikTok ads, pricing, SEO, neuromarketing, or AI tools question below — or switch between Male (Anwar) & Female (Sara) AI Avatars in the sidebar!",
    `${AVATARS[currentAvatar].name} • Live Consultancy Chat (Web + FAQ DB)`
  );
  renderTools();
  renderFreeAiHub();
  renderTraining();
  renderLogics();
  renderNeuro();
  updateCalculator();
  runPromoGen();
  runFbGen();
  runYtGen();
  runPmGen();
  runSmGen();
})();
