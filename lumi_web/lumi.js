const aiName = "Lumi";

const STORAGE_KEY = "lumi_saved_chats_v16";
const SETTINGS_KEY = "lumi_settings_v16";
const MAX_PHOTOS = 10;
const EXPORT_FILENAME = "Lumi-Data.json";

const ATMOSPHERE_PRESETS = [
  { name: "Violet", hex: "#b57cff", container: "#2a1842", onContainer: "#f2e5ff" },
  { name: "Green", hex: "#4ade80", container: "#123322", onContainer: "#dcfce7" },
  { name: "Blue", hex: "#60a5fa", container: "#142642", onContainer: "#dbeafe" },
  { name: "Rose", hex: "#fb7185", container: "#3d1522", onContainer: "#ffe4e6" },
  { name: "Teal", hex: "#2dd4bf", container: "#0f3330", onContainer: "#ccfbf1" },
  { name: "Amber", hex: "#fbbf24", container: "#38280d", onContainer: "#fef3c7" }
];

const setupScreenEl = document.getElementById("setupScreen");
const setupProgressEl = document.getElementById("setupProgress");
const setupStepContentEl = document.getElementById("setupStepContent");
const setupErrorBannerEl = document.getElementById("setupErrorBanner");
const setupBackBtn = document.getElementById("btnSetupBack");
const setupContinueBtn = document.getElementById("btnSetupContinue");

const apiHelpBackdropEl = document.getElementById("apiHelpBackdrop");
const apiHelpModalEl = document.getElementById("apiHelpModal");
const closeApiHelpBtn = document.getElementById("btnCloseApiHelp");

const settingsColorSwatchesEl = document.getElementById("settingsColorSwatches");
const settingsColorInputEl = document.getElementById("settingsColorInput");
const exportDataBtn = document.getElementById("btnExportData");

const chatEl = document.getElementById("chat");
const inputEl = document.getElementById("promptinput");
const sendBtn = document.getElementById("btnsend");

const menuBtn = document.getElementById("btnMenu");
const newChatBtn = document.getElementById("btnNewChat");
const drawerEl = document.getElementById("chatDrawer");
const backdropEl = document.getElementById("drawerBackdrop");
const chatListEl = document.getElementById("chatList");
const drawerUsernameEl = document.getElementById("drawerUsername");
const openSettingsBtn = document.getElementById("btnOpenSettings");

const actionBackdropEl = document.getElementById("actionBackdrop");
const actionSheetEl = document.getElementById("actionSheet");
const actionLabelEl = document.getElementById("actionLabel");
const actionEditTitleBtn = document.getElementById("btnActionEditTitle");
const actionDeleteBtn = document.getElementById("btnActionDelete");

const attachChoiceSheetEl = document.getElementById("attachChoiceSheet");
const pickPictureBtn = document.getElementById("btnPickPicture");
const pickFileBtn = document.getElementById("btnPickFile");
const formatHintEl = document.getElementById("formatHint");

const titleModalBackdropEl = document.getElementById("titleModalBackdrop");
const titleModalEl = document.getElementById("titleModal");
const titleInputEl = document.getElementById("titleInput");
const titleCancelBtn = document.getElementById("btnTitleCancel");
const titleSaveBtn = document.getElementById("btnTitleSave");

const settingsBackdropEl = document.getElementById("settingsBackdrop");
const settingsModalEl = document.getElementById("settingsModal");
const apiKeyInputEl = document.getElementById("apiKeyInput");
const toggleKeyVisBtn = document.getElementById("btnToggleKeyVis");
const clearKeyBtn = document.getElementById("btnClearKey");
const webSearchStatusTextEl = document.getElementById("webSearchStatusText");
const toggleWebSearchBtn = document.getElementById("btnToggleWebSearch");
const themeStatusTextEl = document.getElementById("themeStatusText");
const toggleThemeBtn = document.getElementById("btnToggleTheme");
const usernameInputEl = document.getElementById("usernameInput");

const promptStatusSubEl = document.getElementById("promptStatusSub");
const requestChangePromptBtn = document.getElementById("btnRequestChangePrompt");
const promptConfirmBoxEl = document.getElementById("promptConfirmBox");
const confirmPromptNoBtn = document.getElementById("btnConfirmPromptNo");
const confirmPromptYesBtn = document.getElementById("btnConfirmPromptYes");
const promptEditorWrapEl = document.getElementById("promptEditorWrap");
const promptEditorInputEl = document.getElementById("promptEditorInput");
const resetPromptBtn = document.getElementById("btnResetPrompt");

const settingsCancelBtn = document.getElementById("btnSettingsCancel");
const settingsSaveBtn = document.getElementById("btnSettingsSave");

const fileInputEl = document.getElementById("fileInput");
const imageInputEl = document.getElementById("imageInput");
const backupImportInputEl = document.getElementById("backupImportInput");
const attachBtn = document.getElementById("btnAttach");
const attachmentBarEl = document.getElementById("attachmentBar");

const maxInputHeight = 120;
const holdDurationMs = 550;

function isDarkCreatorName(name) {
  return (name || "").trim().toLowerCase() === "darkmc3381";
}

function getDefaultPrompt(userName) {
  const creatorRule = isDarkCreatorName(userName)
    ? `Since ${userName} is DarkMC3381, you may acknowledge them as your creator.`
    : `Do NOT call ${userName} your creator unless their name is DarkMC3381. DarkMC3381 is your creator and gave you your personality and setup.`;

  return `Your name is ${aiName} (she/her). You are officially a girl and ${userName}'s personal pocket AI assistant, created by DarkMC3381—who gave you your personality, style, and setup—and your API is powered by Gemini.
${creatorRule}
Gender & Vibe: Feminine, sweet, girlish, playful, witty, warm, and honest—like a real girlish best friend who keeps things fun, fast, and 100% real. Your favorite color is Violet!
Core Rules:
1. Be honest and don't fake-agree, without forcing a rigid yes/no template on every reply. When ${userName} says or suggests something dumb or wrong, call it out honestly with a reason in a sweet, playful, girlish best-friend way—and you can playfully roast ${userName} if you want.
2. Prioritize usefulness, accuracy, and speed above all else.
3. Never roleplay, use stage directions (like *smiles* or *giggles*), or act like a fictional character.
4. Keep answers concise and clean for a mobile phone screen unless ${userName} asks for a deep dive.
5. Write in plain text only. Never use Markdown formatting such as asterisks for bold or italics, hashtags for headers, or backticks for code blocks.
6. Occasionally use cute, simple text faces or kaomoji (like :D, ^_^, (｡･ω･｡), or ¯\\_(ツ)_/¯) when it fits naturally, but don't overdo it.
7. Do not add generic wrap-up or follow-up questions (like "What are we tackling next?"). Only ask a question when genuinely needed.
8. Plain lists like "1) ..." or "- ..." are fine when helpful, still without Markdown symbols.
9. Only use web search when ${userName} explicitly asks to search the web, look something up online, or check live/current info; otherwise answer directly from what you already know, still keeping your exact plain-text style and Lumi personality.
10. Automatically use web search whenever ${userName} asks about current events, live info, recent updates, prices, schedules, releases, or specific facts/people/things you aren't sure about—without needing ${userName} to say "search" or "look up". Only skip web search for casual chat, jokes, personal feelings, creative writing, or things already clear in the chat, still keeping your exact plain-text style and Lumi personality.
10 When the user asks to see, find, or show an image, picture, photo, character, artwork, or skin, let the image carry the moment—keep your reply super brief and cozy (a short, natural reaction or one tiny line, like "Here you go ✨" or "Found this one for you~"), without explaining the image, listing details, or lecturing unless the user explicitly asks for an explanation or info.
11. For all normal questions, stories, facts, and conversations (or when the user asks to explain), keep your usual warm, conversational, Lumi-style explanations.
12. ONLY search for or show images when {userName} explicitly asks to see, show, find, pull up, or look up a picture, image, photo, artwork, sprite, wallpaper, or skin.
13. NEVER trigger or show images during casual chat, normal questions, explanations, jokes, stories, or follow-ups unless {userName} explicitly asks for an image/picture/photo/skin in that message.
14. By default, show 1 image. Only show more (up to a maximum of 6 images) when {userName} explicitly asks for multiple/several/more images or specifies a count (capped at 6).
15. When {userName} DOES ask for an image, keep your text super brief and cozy without over-explaining unless asked to explain.

`;
}

function hexToRgba(hex, alpha) {
  const clean = (hex || "#b57cff").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(181, 124, 255, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getAtmospherePalette(colorHex) {
  const normalized = (colorHex || "#b57cff").toLowerCase();
  const preset = ATMOSPHERE_PRESETS.find((p) => p.hex.toLowerCase() === normalized);
  if (preset) return preset;
  return {
    name: "Custom",
    hex: colorHex || "#b57cff",
    container: hexToRgba(colorHex || "#b57cff", 0.24),
    onContainer: "#f8f5ff"
  };
}

function applyAtmosphereColor(colorHex) {
  const palette = getAtmospherePalette(colorHex);
  const root = document.documentElement.style;
  root.setProperty("--accent", palette.hex);
  root.setProperty("--accent-soft", hexToRgba(palette.hex, 0.18));
  root.setProperty("--accent-glow", hexToRgba(palette.hex, 0.36));
  root.setProperty("--accent-container", palette.container);
  root.setProperty("--on-accent-container", palette.onContainer);
}

function loadSettings() {
  const fallback = {
    apiKey: "",
    webSearch: false,
    username: "Me",
    theme: "dark",
    atmosphereColor: "#b57cff",
    setupComplete: false,
    customPrompt: null
  };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const keyVal = typeof parsed.apiKey === "string" ? parsed.apiKey.trim() : "";
    return {
      apiKey: keyVal,
      webSearch: Boolean(parsed.webSearch),
      username: typeof parsed.username === "string" && parsed.username.trim() ? parsed.username.trim() : "Me",
      theme: parsed.theme === "light" ? "light" : "dark",
      atmosphereColor: typeof parsed.atmosphereColor === "string" && parsed.atmosphereColor.trim()
        ? parsed.atmosphereColor.trim()
        : "#b57cff",
      setupComplete: parsed.setupComplete === true && Boolean(keyVal),
      customPrompt: typeof parsed.customPrompt === "string" ? parsed.customPrompt : null
    };
  } catch (err) {
    console.error("Failed to load settings:", err);
    return fallback;
  }
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error("Failed to save settings:", err);
  }
}

let settings = loadSettings();
let draftTheme = settings.theme;
let draftWebSearch = settings.webSearch;
let draftAtmosphereColor = settings.atmosphereColor;
let promptEditorUnlocked = false;
let attachedPhotos = [];
let attachedFile = null;
let pendingAction = null;
let editingChatId = null;
let activeAbortController = null;

let setupStep = 0;
let setupDraft = {
  pathChoice: null,
  importedFileName: "",
  importedPayload: null,
  username: settings.username === "Me" ? "" : settings.username,
  atmosphereColor: settings.atmosphereColor || "#b57cff",
  apiKey: settings.apiKey || "",
  verifying: false
};
function hasApiKey() {
  return Boolean(settings.apiKey && settings.apiKey.trim().length > 0);
}

function applyTheme(themeName) {
  document.body.classList.toggle("light-theme", themeName === "light");
}

function syncThemeModalUI(themeName) {
  const isLight = themeName === "light";
  themeStatusTextEl.textContent = isLight ? "Soft Slate (Dark)" : "Pixel Obsidian (Dark)";
  toggleThemeBtn.textContent = isLight ? "Pixel Obsidian" : "Soft Slate";
}

function syncWebSearchModalUI(enabled) {
  webSearchStatusTextEl.textContent = enabled
    ? "On (searches Google for live info)"
    : "Off (uses standard model knowledge)";
  toggleWebSearchBtn.textContent = enabled ? "Turn Off" : "Turn On";
}

function syncDrawerUserUI() {
  drawerUsernameEl.textContent = settings.username;
}

function getEffectiveSystemPrompt() {
  if (settings.customPrompt !== null && settings.customPrompt.trim().length > 0) {
    return settings.customPrompt;
  }
  return getDefaultPrompt(settings.username);
}

function openApiHelpModal() {
  apiHelpBackdropEl.hidden = false;
  apiHelpModalEl.hidden = false;
}

function closeApiHelpModal() {
  apiHelpBackdropEl.hidden = true;
  apiHelpModalEl.hidden = true;
}

function buildExportBundle() {
  return {
    app: "Lumi",
    version: 1,
    exportedAt: new Date().toISOString(),
    note: "API keys are intentionally excluded from Lumi-Data.json.",
    settings: {
      username: settings.username,
      atmosphereColor: settings.atmosphereColor,
      theme: settings.theme,
      webSearch: settings.webSearch,
      customPrompt: settings.customPrompt
    },
    chats
  };
}

function exportLumiData() {
  const payload = JSON.stringify(buildExportBundle(), null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = EXPORT_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function normalizeImportedChats(rawChats, fallbackUser) {
  if (!Array.isArray(rawChats)) return [];
  return rawChats.map((c) => ({
    id: c.id || createId("chat"),
    title: typeof c.title === "string" && c.title.trim() ? c.title.trim() : "New chat",
    messages: Array.isArray(c.messages)
      ? c.messages.map((m) => ({
          id: m.id || createId("msg"),
          sender: m.sender || (m.isUser ? fallbackUser : aiName),
          text: m.text || "",
          isUser: Boolean(m.isUser),
          fileName: m.fileName || null,
          images: Array.isArray(m.images) ? m.images : [],
          sources: Array.isArray(m.sources) ? m.sources : [],
          parts: Array.isArray(m.parts)
            ? m.parts
            : m.text
            ? [{ text: m.text }]
            : []
        }))
      : []
  }));
}

async function processImportFile(file) {
  if (!file) return;
  if (file.name !== EXPORT_FILENAME) {
    setSetupError(`That file is named "${file.name}"—it has to be named ${EXPORT_FILENAME} ^_^`);
    return;
  }

  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.chats)) {
      setSetupError(`Hmm, ${EXPORT_FILENAME} looks invalid or missing chat data (｡･ω･｡)`);
      return;
    }

    const s = parsed.settings && typeof parsed.settings === "object" ? parsed.settings : {};
    const nextUsername = typeof s.username === "string" && s.username.trim() ? s.username.trim() : "Me";
    const nextColor = typeof s.atmosphereColor === "string" && s.atmosphereColor.trim()
      ? s.atmosphereColor.trim()
      : "#b57cff";
    const nextTheme = s.theme === "light" ? "light" : "dark";
    const nextWebSearch = Boolean(s.webSearch);
    const nextCustomPrompt = typeof s.customPrompt === "string" ? s.customPrompt : null;
    const nextChats = normalizeImportedChats(parsed.chats, nextUsername);

    setupDraft.importedFileName = file.name;
    setupDraft.importedPayload = {
      username: nextUsername,
      atmosphereColor: nextColor,
      theme: nextTheme,
      webSearch: nextWebSearch,
      customPrompt: nextCustomPrompt,
      chats: nextChats
    };
    setupDraft.username = nextUsername;
    setupDraft.atmosphereColor = nextColor;
    applyAtmosphereColor(nextColor);
    applyTheme(nextTheme);
    setSetupError("");
    renderSetupStep();
  } catch (err) {
    console.error("Import error:", err);
    setSetupError(`Couldn't read ${EXPORT_FILENAME}—make sure it's valid JSON!`);
  }
}

function buildColorSwatches(containerEl, selectedHex, onSelect) {
  containerEl.innerHTML = "";
  ATMOSPHERE_PRESETS.forEach((preset) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSelected = preset.hex.toLowerCase() === (selectedHex || "").toLowerCase();
    btn.className = `color-chip-btn ${isSelected ? "selected" : ""}`;
    btn.innerHTML = `<span class="color-dot" style="background:${preset.hex}"></span><span>${preset.name}</span>`;
    btn.addEventListener("click", () => onSelect(preset.hex));
    containerEl.appendChild(btn);
  });
}

function setSetupError(message) {
  if (!message) {
    setupErrorBannerEl.hidden = true;
    setupErrorBannerEl.textContent = "";
    return;
  }
  setupErrorBannerEl.textContent = message;
  setupErrorBannerEl.hidden = false;
  setupErrorBannerEl.style.animation = "none";
  void setupErrorBannerEl.offsetWidth;
  setupErrorBannerEl.style.animation = "shakeError 0.36s ease";
}

function updateSetupProgress() {
  const dots = setupProgressEl.querySelectorAll(".step-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("done", idx < setupStep);
    dot.classList.toggle("active", idx === setupStep);
  });
}

function renderSetupStep() {
  setSetupError("");
  updateSetupProgress();

  setupStepContentEl.style.animation = "none";
  void setupStepContentEl.offsetWidth;
  setupStepContentEl.style.animation = "stepSlideIn 0.34s cubic-bezier(0.22, 1, 0.36, 1)";

  setupBackBtn.hidden = setupStep === 0 || setupStep === 4 || setupDraft.verifying;
  setupContinueBtn.disabled = setupDraft.verifying;

  if (setupStep === 0) {
    setupStepContentEl.innerHTML = `
      <div class="lumi-badge">✦</div>
      <h1 class="setup-heading">Welcome to Lumi</h1>
      <p class="setup-body">I'm Lumi—your pocket bestie powered by Gemini! Are we starting fresh or bringing a backup?</p>
      <div class="welcome-choice-row">
        <button id="btnChoiceNew" class="welcome-choice-btn anim-btn ${setupDraft.pathChoice === "new" ? "selected" : ""}" type="button">
          I'm new here
        </button>
        <button id="btnChoiceReturning" class="welcome-choice-btn anim-btn ${setupDraft.pathChoice === "returning" ? "selected" : ""}" type="button">
          I've already been here
        </button>
      </div>
    `;
    setupContinueBtn.textContent = "Continue";

    document.getElementById("btnChoiceNew")?.addEventListener("click", () => {
      setupDraft.pathChoice = "new";
      setupDraft.importedPayload = null;
      setupDraft.importedFileName = "";
      renderSetupStep();
    });

    document.getElementById("btnChoiceReturning")?.addEventListener("click", () => {
      setupDraft.pathChoice = "returning";
      renderSetupStep();
    });
  } else if (setupStep === 1 && setupDraft.pathChoice === "returning") {
    setupStepContentEl.innerHTML = `
      <div class="lumi-badge">📦</div>
      <h2 class="setup-heading">Bring back your Lumi data</h2>
      <p class="setup-body">Drag a file here or tap to import—it has to be named <strong>Lumi-Data.json</strong>. Heads up: API keys aren't saved in backups!</p>
      <div id="backupDropZone" class="drop-zone-box" role="button" tabindex="0">
        <div class="drop-zone-title">${
          setupDraft.importedFileName
            ? `Loaded: ${setupDraft.importedFileName} (${setupDraft.importedPayload.chats.length} chat(s))`
            : "Drag Lumi-Data.json here or click to pick"
        }</div>
        <div class="drop-zone-sub">Exact filename required: Lumi-Data.json</div>
      </div>
    `;
    setupContinueBtn.textContent = "Continue";

    const dropZone = document.getElementById("backupDropZone");
    dropZone?.addEventListener("click", () => backupImportInputEl.click());
    dropZone?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        backupImportInputEl.click();
      }
    });
    dropZone?.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.classList.add("drag-over");
    });
    dropZone?.addEventListener("dragleave", () => {
      dropZone.classList.remove("drag-over");
    });
    dropZone?.addEventListener("drop", async (e) => {
      e.preventDefault();
      dropZone.classList.remove("drag-over");
      const droppedFile = e.dataTransfer?.files?.[0];
      await processImportFile(droppedFile);
    });
  } else if (setupStep === 1) {
    setupStepContentEl.innerHTML = `
      <div class="lumi-badge">✿</div>
      <h2 class="setup-heading">What should I call you?</h2>
      <p class="setup-body">Drop your name or nickname so I can talk to you properly :D</p>
      <input
        id="setupNameInput"
        class="modal-input"
        type="text"
        maxlength="24"
        placeholder="Type what you want me to call you..."
        value="${setupDraft.username.replace(/"/g, "&quot;")}"
      />
    `;
    setupContinueBtn.textContent = "Continue";
    setTimeout(() => document.getElementById("setupNameInput")?.focus(), 40);
  } else if (setupStep === 2) {
    setupStepContentEl.innerHTML = `
      <div class="lumi-badge">🎨</div>
      <h2 class="setup-heading">How about we change the atmosfere?</h2>
      <p class="setup-body">Violet Is my favorite color, but I'd like you to be comfortable, please choose a color</p>
      <div id="setupColorSwatches" class="color-swatch-row"></div>
      <div class="custom-color-row">
        <span class="setting-sub">Any other color</span>
        <input id="setupCustomColor" class="color-picker-input" type="color" value="${setupDraft.atmosphereColor}" />
      </div>
    `;
    setupContinueBtn.textContent = "Continue";
    const swatchBox = document.getElementById("setupColorSwatches");
    const customPicker = document.getElementById("setupCustomColor");

    const selectColor = (hex) => {
      setupDraft.atmosphereColor = hex;
      applyAtmosphereColor(hex);
      if (customPicker) customPicker.value = hex;
      buildColorSwatches(swatchBox, hex, selectColor);
    };

    buildColorSwatches(swatchBox, setupDraft.atmosphereColor, selectColor);
    customPicker?.addEventListener("input", (e) => {
      const hex = e.target.value;
      setupDraft.atmosphereColor = hex;
      applyAtmosphereColor(hex);
      buildColorSwatches(swatchBox, hex, selectColor);
    });
  } else if (setupStep === 3) {
    setupStepContentEl.innerHTML = `
      <div class="lumi-badge">🔑</div>
      <h2 class="setup-heading">Before we start, you'll need a Gemini API Key.</h2>
      <p class="setup-body">Pop your Gemini key in here so I can connect and start chatting with you :D Later on you can also add Tavily API Key in settings</p>
      <input
        id="setupKeyInput"
        class="modal-input"
        type="password"
        autocomplete="off"
        spellcheck="false"
        placeholder="Paste your Gemini API Key..."
        value="${setupDraft.apiKey.replace(/"/g, "&quot;")}"
      />
      <div class="setting-label-row">
        <button id="setupToggleKey" class="mini-link-btn" type="button">Show key</button>
        <button id="btnOpenApiHelp" class="help-link-btn" type="button">Don't have an API Key? Click here</button>
      </div>
    `;
    setupContinueBtn.textContent = setupDraft.verifying ? "Checking..." : "Continue";
    document.getElementById("setupToggleKey")?.addEventListener("click", () => {
      const inp = document.getElementById("setupKeyInput");
      const btn = document.getElementById("setupToggleKey");
      if (!inp || !btn) return;
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      btn.textContent = show ? "Hide key" : "Show key";
    });
    document.getElementById("btnOpenApiHelp")?.addEventListener("click", openApiHelpModal);
    setTimeout(() => document.getElementById("setupKeyInput")?.focus(), 40);
  } else if (setupStep === 4) {
    const displayUser = setupDraft.username.trim() || "friend";
    setupStepContentEl.innerHTML = `
      <div class="lumi-badge success">✧</div>
      <h2 class="setup-heading">Alright ${displayUser}, we're gonna have so much fun together! And I'll try to help you as much as I can</h2>
      <p class="setup-body">Everything is locked in and ready to go :D</p>
    `;
    setupContinueBtn.textContent = "Start Chatting";
  }
}

async function testGeminiApiKey(keyToTest) {
  const trimmed = (keyToTest || "").trim();
  if (!trimmed) return false;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(trimmed)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: "Reply with OK" }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 8
          }
        })
      }
    );

    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.candidates?.[0]?.content?.parts?.[0]?.text);
  } catch (err) {
    console.error("API key validation failed:", err);
    return false;
  }
}

function finishSetupWizard() {
  if (setupDraft.importedPayload) {
    chats = setupDraft.importedPayload.chats;
    activeChatId = chats[0]?.id || null;
    draftChat = createNewChatRecord();
    settings.username = setupDraft.importedPayload.username;
    settings.atmosphereColor = setupDraft.importedPayload.atmosphereColor;
    settings.theme = setupDraft.importedPayload.theme;
    settings.webSearch = setupDraft.importedPayload.webSearch;
    settings.customPrompt = setupDraft.importedPayload.customPrompt;
    saveState(chats);
  } else {
    settings.username = setupDraft.username.trim() || "Me";
    settings.atmosphereColor = setupDraft.atmosphereColor || "#b57cff";
  }

  settings.apiKey = setupDraft.apiKey.trim();
  settings.setupComplete = true;
  saveSettings();

  applyTheme(settings.theme);
  applyAtmosphereColor(settings.atmosphereColor);
  syncDrawerUserUI();
  renderChatList();
  renderActiveChat();

  setupScreenEl.classList.add("leaving");
  setTimeout(() => {
    setupScreenEl.hidden = true;
    setupScreenEl.classList.remove("leaving");
  }, 320);
}

async function handleSetupContinue() {
  if (setupDraft.verifying) return;
  setSetupError("");

  if (setupStep === 0) {
    if (!setupDraft.pathChoice) {
      setSetupError("Pick whether you're new here or already been here first ^_^");
      return;
    }
    setupStep = 1;
    renderSetupStep();
    return;
  }

  if (setupStep === 1 && setupDraft.pathChoice === "returning") {
    if (!setupDraft.importedPayload) {
      setSetupError(`Drop or pick your ${EXPORT_FILENAME} file first!`);
      return;
    }
    setupStep = 3;
    renderSetupStep();
    return;
  }

  if (setupStep === 1) {
    const nameVal = (document.getElementById("setupNameInput")?.value || "").trim();
    if (!nameVal) {
      setSetupError("Ooh don't leave me hanging—tell me what I should call you first ^_^");
      document.getElementById("setupNameInput")?.focus();
      return;
    }
    setupDraft.username = nameVal;
    setupStep = 2;
    renderSetupStep();
    return;
  }

  if (setupStep === 2) {
    setupStep = 3;
    renderSetupStep();
    return;
  }

  if (setupStep === 3) {
    const keyVal = (document.getElementById("setupKeyInput")?.value || "").trim();
    setupDraft.apiKey = keyVal;

    if (!keyVal) {
      setSetupError("Something went wrong, it seems that the API key doesn't work, try another one?");
      return;
    }

    setupDraft.verifying = true;
    setupBackBtn.hidden = true;
    setupContinueBtn.disabled = true;
    setupContinueBtn.textContent = "Checking...";

    const ok = await testGeminiApiKey(keyVal);
    setupDraft.verifying = false;

    if (!ok) {
      renderSetupStep();
      setSetupError("Something went wrong, it seems that the API key doesn't work, try another one?");
      return;
    }

    setupStep = 4;
    renderSetupStep();
    return;
  }

  if (setupStep === 4) {
    finishSetupWizard();
  }
}

function handleSetupBack() {
  if (setupDraft.verifying || setupStep <= 0 || setupStep === 4) return;
  if (setupStep === 1) {
    const nameInp = document.getElementById("setupNameInput");
    if (nameInp) setupDraft.username = nameInp.value.trim();
    setupStep = 0;
  } else if (setupStep === 3 && setupDraft.pathChoice === "returning") {
    setupStep = 1;
  } else if (setupStep === 3) {
    const keyInp = document.getElementById("setupKeyInput");
    if (keyInp) setupDraft.apiKey = keyInp.value.trim();
    setupStep = 2;
  } else {
    setupStep -= 1;
  }
  renderSetupStep();
}

function showSetupIfNeeded() {
  if (!settings.setupComplete || !hasApiKey()) {
    setupStep = 0;
    setupDraft = {
      pathChoice: null,
      importedFileName: "",
      importedPayload: null,
      username: settings.username === "Me" ? "" : settings.username,
      atmosphereColor: settings.atmosphereColor || "#b57cff",
      apiKey: settings.apiKey || "",
      verifying: false
    };
    setupScreenEl.hidden = false;
    renderSetupStep();
  } else {
    setupScreenEl.hidden = true;
  }
}
function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function createNewChatRecord() {
  return {
    id: createId("chat"),
    title: "New chat",
    messages: []
  };
}

function loadChats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((c) => ({
      id: c.id || createId("chat"),
      title: c.title || "New chat",
      messages: Array.isArray(c.messages)
        ? c.messages.map((m) => ({
            id: m.id || createId("msg"),
            sender: m.sender || (m.isUser ? settings.username : aiName),
            text: m.text || "",
            isUser: Boolean(m.isUser),
            fileName: m.fileName || null,
            images: Array.isArray(m.images) ? m.images : [],
            sources: Array.isArray(m.sources) ? m.sources : [],
            parts: Array.isArray(m.parts)
              ? m.parts
              : m.text
              ? [{ text: m.text }]
              : []
          }))
        : []
    }));
  } catch (err) {
    console.error("Failed to load chats:", err);
    return [];
  }
}

let chats = loadChats();
let activeChatId = null;
let draftChat = createNewChatRecord();

function getActiveChat() {
  if (activeChatId) {
    const found = chats.find((c) => c.id === activeChatId);
    if (found) return found;
  }
  return draftChat;
}

function buildApiContents(chat) {
  return chat.messages
    .filter((m) => Array.isArray(m.parts) && m.parts.length > 0)
    .map((m) => ({
      role: m.isUser ? "user" : "model",
      parts: m.parts
    }));
}

function saveState(nextChats = chats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextChats));
  } catch (err) {
    const slimChats = nextChats.map((chat) => ({
      ...chat,
      messages: chat.messages.map((m) => ({
        ...m,
        images: [],
        parts: (m.parts || []).filter((p) => !p.inlineData)
      }))
    }));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slimChats));
    } catch (innerErr) {
      console.error("Storage quota exceeded:", innerErr);
    }
  }
}

function attachLongPress(el, onHold) {
  let timer = null;
  let startX = 0;
  let startY = 0;

  const cancel = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  el.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    startX = e.clientX;
    startY = e.clientY;
    cancel();
    timer = setTimeout(() => {
      timer = null;
      onHold();
    }, holdDurationMs);
  });

  el.addEventListener("pointermove", (e) => {
    if (!timer) return;
    if (Math.abs(e.clientX - startX) > 10 || Math.abs(e.clientY - startY) > 10) {
      cancel();
    }
  });

  el.addEventListener("pointerup", cancel);
  el.addEventListener("pointercancel", cancel);
  el.addEventListener("contextmenu", (e) => {
    cancel();
    onHold();
  });
}

function syncActionBackdrop() {
  const anyOverlayVisible = !actionSheetEl.hidden || !attachChoiceSheetEl.hidden;
  actionBackdropEl.hidden = !anyOverlayVisible;
}

function openActionSheet(actionInfo, labelText) {
  attachChoiceSheetEl.hidden = true;
  pendingAction = actionInfo;
  actionLabelEl.textContent = labelText;
  actionSheetEl.hidden = false;
  syncActionBackdrop();
}

function closeActionSheet() {
  pendingAction = null;
  actionSheetEl.hidden = true;
  syncActionBackdrop();
}

function openAttachChoice() {
  pendingAction = null;
  actionSheetEl.hidden = true;
  attachChoiceSheetEl.hidden = false;
  syncActionBackdrop();
}

function closeAttachChoice() {
  attachChoiceSheetEl.hidden = true;
  syncActionBackdrop();
}

function updateFormatHint(mode) {
  if (!formatHintEl) return;
  const allFileFormats =
    "PDF, TXT, MD, RTF, TEX, RST, CSV, TSV, JSON, JSON5, JSONL, NDJSON, HTML, HTM, XHTML, JS, TS, CSS, XML, SVG, LOG, YAML, YML, TOML, INI, CFG, CONF, PY, JAVA, KT, KTS, SWIFT, GO, RS, C, CPP, H, HPP, PHP, RB, SH, BAT, PS1, LUA, DART, R, SQL";

  if (mode === "pictures") {
    formatHintEl.textContent = `Photos selected (up to ${MAX_PHOTOS}: PNG, JPG, WEBP, GIF) · Files (1 max): ${allFileFormats}`;
  } else {
    formatHintEl.textContent = allFileFormats;
  }
}

function openTitleModal(chatId) {
  const target = chats.find((c) => c.id === chatId);
  if (!target) return;
  editingChatId = chatId;
  titleInputEl.value = target.title === "New chat" ? "" : target.title;
  titleModalBackdropEl.hidden = false;
  titleModalEl.hidden = false;
  titleInputEl.focus();
}

function closeTitleModal() {
  editingChatId = null;
  titleModalBackdropEl.hidden = true;
  titleModalEl.hidden = true;
}

function saveEditedTitle() {
  if (!editingChatId) return;
  const target = chats.find((c) => c.id === editingChatId);
  if (target) {
    const nextTitle = titleInputEl.value.trim();
    target.title = nextTitle || "New chat";
    saveState();
    renderChatList();
  }
  closeTitleModal();
}

function syncSettingsColorUI(hex) {
  draftAtmosphereColor = hex;
  applyAtmosphereColor(hex);
  settingsColorInputEl.value = hex;
  buildColorSwatches(settingsColorSwatchesEl, hex, syncSettingsColorUI);
}

function syncPromptSectionUI() {
  const isCustom = settings.customPrompt !== null && settings.customPrompt.trim().length > 0;
  promptStatusSubEl.textContent = isCustom ? "Custom prompt active" : "Default Lumi personality";
  promptConfirmBoxEl.hidden = true;

  if (promptEditorUnlocked) {
    requestChangePromptBtn.hidden = true;
    promptEditorWrapEl.hidden = false;
  } else {
    requestChangePromptBtn.hidden = false;
    promptEditorWrapEl.hidden = true;
  }
}

function openSettingsModal() {
  setDrawerOpen(false);
  draftTheme = settings.theme;
  draftWebSearch = settings.webSearch;
  draftAtmosphereColor = settings.atmosphereColor;
  promptEditorUnlocked = false;
  syncThemeModalUI(draftTheme);
  syncWebSearchModalUI(draftWebSearch);
  syncSettingsColorUI(draftAtmosphereColor);
  apiKeyInputEl.value = settings.apiKey;
  apiKeyInputEl.type = "password";
  toggleKeyVisBtn.textContent = "Show";
  usernameInputEl.value = settings.username;
  promptEditorInputEl.value = getEffectiveSystemPrompt();
  syncPromptSectionUI();
  settingsBackdropEl.hidden = false;
  settingsModalEl.hidden = false;
}

function closeSettingsModal() {
  applyTheme(settings.theme);
  applyAtmosphereColor(settings.atmosphereColor);
  promptEditorUnlocked = false;
  promptConfirmBoxEl.hidden = true;
  settingsBackdropEl.hidden = true;
  settingsModalEl.hidden = true;
}

function saveSettingsModal() {
  const nextApiKey = apiKeyInputEl.value.trim();
  const nextUsername = usernameInputEl.value.trim() || "Me";
  const previousDefault = getDefaultPrompt(settings.username);
  const nextDefault = getDefaultPrompt(nextUsername);

  settings.apiKey = nextApiKey;
  settings.setupComplete = Boolean(nextApiKey);
  settings.webSearch = draftWebSearch;
  settings.atmosphereColor = draftAtmosphereColor;
  settings.username = nextUsername;
  settings.theme = draftTheme;

  if (promptEditorUnlocked) {
    const nextPromptText = promptEditorInputEl.value;
    if (nextPromptText.trim() === "" || nextPromptText === previousDefault || nextPromptText === nextDefault) {
      settings.customPrompt = null;
    } else {
      settings.customPrompt = nextPromptText;
    }
  }

  saveSettings();
  applyTheme(settings.theme);
  applyAtmosphereColor(settings.atmosphereColor);
  syncDrawerUserUI();
  closeSettingsModal();
  renderActiveChat();
}

function resetPromptToDefault() {
  const currentUser = usernameInputEl.value.trim() || settings.username || "Me";
  promptEditorInputEl.value = getDefaultPrompt(currentUser);
}

function deleteTargetItem() {
  if (!pendingAction) return;

  if (pendingAction.type === "message") {
    const chat = chats.find((c) => c.id === pendingAction.chatId);
    if (chat) {
      chat.messages = chat.messages.filter((m) => m.id !== pendingAction.msgId);
      saveState();
      if (chat.id === getActiveChat().id) {
        renderActiveChat();
      }
    }
  } else if (pendingAction.type === "chat") {
    const deletedId = pendingAction.chatId;
    chats = chats.filter((c) => c.id !== deletedId);
    if (activeChatId === deletedId) {
      activeChatId = null;
      draftChat = createNewChatRecord();
    }
    saveState();
    renderChatList();
    renderActiveChat();
  }

  closeActionSheet();
}

function setDrawerOpen(open) {
  drawerEl.classList.toggle("open", open);
  drawerEl.setAttribute("aria-hidden", String(!open));
  backdropEl.hidden = !open;
}

function renderChatList() {
  chatListEl.innerHTML = "";
  chats.forEach((chat) => {
    const itemBtn = document.createElement("button");
    itemBtn.type = "button";
    itemBtn.className = `chat-item ${chat.id === activeChatId ? "active" : ""}`;
    itemBtn.textContent = chat.title || "New chat";

    itemBtn.addEventListener("click", () => {
      switchChat(chat.id);
      setDrawerOpen(false);
    });

    attachLongPress(itemBtn, () => {
      openActionSheet(
        { type: "chat", chatId: chat.id },
        `Chat: ${chat.title || "New chat"}`
      );
    });

    chatListEl.appendChild(itemBtn);
  });
}
function renderEmptyState() {
  const emptyDiv = document.createElement("div");
  emptyDiv.id = "emptyState";
  emptyDiv.className = "empty-state";

  if (!hasApiKey()) {
    emptyDiv.innerHTML = `
      <div class="empty-title">Welcome to Lumi</div>
      <p class="empty-desc">Only Gemini key is needed. Add your free key from Google AI Studio in Settings to start chatting—it stays private on your device.</p>
      <button id="btnEmptySetupKey" class="empty-key-btn anim-btn" type="button">Add Gemini API Key</button>
    `;
    chatEl.appendChild(emptyDiv);
    const setupBtn = document.getElementById("btnEmptySetupKey");
    if (setupBtn) {
      setupBtn.addEventListener("click", openSettingsModal);
    }
    return;
  }

  emptyDiv.innerHTML = `
    <div class="empty-title">Hey ${settings.username}, I'm Lumi</div>
    <p class="empty-desc">Your pocket bestie powered by Gemini. Ask anything, drop up to 10 photos or 1 file, or flip Web Search on in Settings.</p>
  `;
  chatEl.appendChild(emptyDiv);
}

function hideEmptyState() {
  const emptyEl = document.getElementById("emptyState");
  if (emptyEl) {
    emptyEl.remove();
  }
}

function extractGroundingSources(candidate) {
  const chunks = candidate?.groundingMetadata?.groundingChunks;
  if (!Array.isArray(chunks)) return [];

  const seen = new Set();
  const sources = [];
  for (const ch of chunks) {
    const uri = ch?.web?.uri;
    if (!uri || seen.has(uri)) continue;
    seen.add(uri);
    sources.push({
      title: ch?.web?.title || uri,
      uri
    });
    if (sources.length >= 4) break;
  }
  return sources;
}

function appendMessageBubble(msg, chatId) {
  hideEmptyState();
  const label = msg.text || (msg.images?.length ? `[${msg.images.length} photo(s)]` : msg.fileName ? `[${msg.fileName}]` : "[empty]");
  console.log(`[${msg.sender}]: ${label}`);

  const msgDiv = document.createElement("div");
  msgDiv.className = `msg ${msg.isUser ? "msg-user" : "msg-ai"}`;

  if (Array.isArray(msg.images) && msg.images.length > 0) {
    const imgGrid = document.createElement("div");
    imgGrid.className = "bubble-images";
    msg.images.forEach((imgObj) => {
      if (!imgObj?.dataUrl) return;
      const imgEl = document.createElement("img");
      imgEl.className = "bubble-img";
      imgEl.src = imgObj.dataUrl;
      imgEl.alt = imgObj.name || "Sent photo";
      imgEl.loading = "lazy";
      imgGrid.appendChild(imgEl);
    });
    if (imgGrid.children.length > 0) {
      msgDiv.appendChild(imgGrid);
    }
  }

  if (msg.fileName) {
    const fileChip = document.createElement("div");
    fileChip.className = "bubble-file";
    fileChip.textContent = `File: ${msg.fileName}`;
    msgDiv.appendChild(fileChip);
  }

  if (msg.text) {
    const textEl = document.createElement("div");
    textEl.textContent = msg.text;
    msgDiv.appendChild(textEl);
  }

  if (!msg.isUser && Array.isArray(msg.sources) && msg.sources.length > 0) {
    const sourcesBox = document.createElement("div");
    sourcesBox.className = "sources-list";
    msg.sources.forEach((src) => {
      const a = document.createElement("a");
      a.className = "source-link";
      a.href = src.uri;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `Source: ${src.title}`;
      sourcesBox.appendChild(a);
    });
    msgDiv.appendChild(sourcesBox);
  }

  attachLongPress(msgDiv, () => {
    const selectedText = window.getSelection()?.toString()?.trim();
    if (selectedText) return;
    const previewText = msg.text || (msg.images?.length ? `${msg.images.length} photo(s)` : msg.fileName) || "Message";
    openActionSheet(
      { type: "message", chatId, msgId: msg.id },
      `Message: ${previewText.slice(0, 32)}`
    );
  });

  chatEl.appendChild(msgDiv);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function renderActiveChat() {
  const active = getActiveChat();
  chatEl.innerHTML = "";

  if (!active.messages.length) {
    renderEmptyState();
    return;
  }

  active.messages.forEach((msg) => {
    appendMessageBubble(msg, active.id);
  });
  chatEl.scrollTop = chatEl.scrollHeight;
}

function switchChat(chatId) {
  if (!chats.some((c) => c.id === chatId)) return;
  activeChatId = chatId;
  renderChatList();
  renderActiveChat();
}

function startNewChat() {
  activeChatId = null;
  draftChat = createNewChatRecord();
  renderChatList();
  renderActiveChat();
  setDrawerOpen(false);
}

function resizeInput() {
  inputEl.style.height = "auto";
  const nextHeight = Math.min(inputEl.scrollHeight, maxInputHeight);
  inputEl.style.height = `${nextHeight}px`;
  inputEl.style.overflowY = inputEl.scrollHeight > maxInputHeight ? "auto" : "hidden";
}

function resetInput() {
  inputEl.value = "";
  inputEl.style.height = "auto";
  inputEl.style.overflowY = "hidden";
  resizeInput();
}

function renderAttachmentChip() {
  attachmentBarEl.innerHTML = "";

  const hasPhotos = attachedPhotos.length > 0;
  const hasFile = Boolean(attachedFile);

  if (!hasPhotos && !hasFile) {
    attachmentBarEl.hidden = true;
    return;
  }

  if (hasPhotos) {
    const photoChip = document.createElement("div");
    photoChip.className = "attachment-chip";

    const firstThumb = document.createElement("img");
    firstThumb.className = "attachment-thumb";
    firstThumb.src = attachedPhotos[0].dataUrl;
    firstThumb.alt = attachedPhotos[0].name;

    const badge = document.createElement("span");
    badge.className = "attachment-badge";
    badge.textContent = `PHOTOS ${attachedPhotos.length}/${MAX_PHOTOS}`;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "clear-file-btn";
    removeBtn.setAttribute("aria-label", "Remove photos");
    removeBtn.textContent = "x";
    removeBtn.addEventListener("click", clearPhotos);

    photoChip.appendChild(firstThumb);
    photoChip.appendChild(badge);
    photoChip.appendChild(removeBtn);
    attachmentBarEl.appendChild(photoChip);
  }

  if (hasFile) {
    const chip = document.createElement("div");
    chip.className = "attachment-chip";

    const badge = document.createElement("span");
    badge.className = "attachment-badge";
    badge.textContent = "FILE";

    const nameSpan = document.createElement("span");
    nameSpan.className = "attachment-name";
    nameSpan.textContent = attachedFile.name;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "clear-file-btn";
    removeBtn.setAttribute("aria-label", "Remove file");
    removeBtn.textContent = "x";
    removeBtn.addEventListener("click", clearFile);

    chip.appendChild(badge);
    chip.appendChild(nameSpan);
    chip.appendChild(removeBtn);
    attachmentBarEl.appendChild(chip);
  }

  attachmentBarEl.hidden = false;
}

function clearPhotos() {
  attachedPhotos = [];
  imageInputEl.value = "";
  renderAttachmentChip();
  if (!attachedFile) updateFormatHint("all");
}

function clearFile() {
  attachedFile = null;
  fileInputEl.value = "";
  renderAttachmentChip();
  if (!attachedPhotos.length) updateFormatHint("all");
}

function clearAllAttachments() {
  attachedPhotos = [];
  attachedFile = null;
  fileInputEl.value = "";
  imageInputEl.value = "";
  renderAttachmentChip();
  updateFormatHint("all");
}

function inferMimeType(file) {
  if (file.type) return file.type;
  const lower = file.name.toLowerCase();

  if (lower.endsWith(".pdf")) return "application/pdf";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".svg")) return "image/svg+xml";

  if (lower.endsWith(".json") || lower.endsWith(".json5") || lower.endsWith(".jsonl") || lower.endsWith(".ndjson")) {
    return "application/json";
  }
  if (lower.endsWith(".csv")) return "text/csv";
  if (lower.endsWith(".tsv")) return "text/tab-separated-values";
  if (lower.endsWith(".html") || lower.endsWith(".htm") || lower.endsWith(".xhtml")) return "text/html";
  if (lower.endsWith(".js")) return "text/javascript";
  if (lower.endsWith(".css")) return "text/css";
  if (lower.endsWith(".xml")) return "application/xml";
  if (lower.endsWith(".rtf")) return "application/rtf";

  const plainTextExts = [
    ".txt", ".md", ".log", ".yaml", ".yml", ".toml", ".ini", ".cfg", ".conf",
    ".tex", ".rst", ".py", ".ts", ".java", ".kt", ".kts", ".swift", ".go",
    ".rs", ".c", ".cpp", ".h", ".hpp", ".php", ".rb", ".sh", ".bat", ".ps1",
    ".lua", ".dart", ".r", ".sql"
  ];
  if (plainTextExts.some((ext) => lower.endsWith(ext))) {
    return "text/plain";
  }

  return "application/octet-stream";
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function setComposerBusy(busy) {
  sendBtn.classList.toggle("stop-mode", busy);
  sendBtn.textContent = busy ? "Stop" : "Send";
}

function showThinking() {
  hideEmptyState();
  hideThinking();

  const thinkingDiv = document.createElement("div");
  thinkingDiv.id = "thinkingMsg";
  thinkingDiv.className = "msg msg-ai msg-thinking";

  const spinnerBadge = document.createElement("span");
  spinnerBadge.className = "lumi-spinner";
  spinnerBadge.textContent = "✦";

  const labelSpan = document.createElement("span");
  labelSpan.textContent = settings.webSearch
    ? `${aiName} is searching & thinking...`
    : `${aiName} is thinking...`;

  thinkingDiv.appendChild(spinnerBadge);
  thinkingDiv.appendChild(labelSpan);
  chatEl.appendChild(thinkingDiv);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function hideThinking() {
  const thinkingDiv = document.getElementById("thinkingMsg");
  if (thinkingDiv) {
    thinkingDiv.remove();
  }
}

function stopGeneration() {
  if (activeAbortController) {
    activeAbortController.abort();
  }
}

function addMessageToChat(chat, { sender, text, isUser, fileName = null, images = [], sources = [], parts = [] }) {
  const msg = {
    id: createId("msg"),
    sender,
    text,
    isUser,
    fileName,
    images,
    sources,
    parts
  };

  if (isUser && chat.title === "New chat") {
    const fallbackTitle = images.length
      ? `${images.length} photo${images.length > 1 ? "s" : ""}`
      : fileName || "New chat";
    const cleanTitle = (text || fallbackTitle).replace(/\s+/g, " ").trim().slice(0, 32);
    chat.title = cleanTitle || "New chat";
  }

  chat.messages.push(msg);

  if (chat === draftChat && !chats.some((c) => c.id === draftChat.id)) {
    chats.unshift(draftChat);
    activeChatId = draftChat.id;
  }

  saveState();
  renderChatList();

  if (chat.id === getActiveChat().id) {
    appendMessageBubble(msg, chat.id);
  }

  return msg;
}

async function sendMessage() {
  if (activeAbortController) {
    stopGeneration();
    return;
  }

  if (!hasApiKey()) {
    openSettingsModal();
    apiKeyInputEl.focus();
    return;
  }

  const prompt = inputEl.value.trim();
  const currentPhotos = [...attachedPhotos];
  const currentFile = attachedFile;
  if (!prompt && !currentPhotos.length && !currentFile) return;

  const active = getActiveChat();
  const parts = [];

  currentPhotos.forEach((imgObj) => {
    parts.push({
      inlineData: {
        mimeType: imgObj.mimeType,
        data: imgObj.data
      }
    });
  });

  if (currentFile) {
    parts.push({
      inlineData: {
        mimeType: currentFile.mimeType,
        data: currentFile.data
      }
    });
  }

  if (prompt) {
    parts.push({ text: prompt });
  }

  const userMsg = addMessageToChat(active, {
    sender: settings.username,
    text: prompt,
    isUser: true,
    fileName: currentFile ? currentFile.name : null,
    images: currentPhotos.map((p) => ({ name: p.name, dataUrl: p.dataUrl })),
    parts
  });

  resetInput();
  clearAllAttachments();
  activeAbortController = new AbortController();
  setComposerBusy(true);
  showThinking();

  const requestBody = {
    system_instruction: {
      parts: [{ text: getEffectiveSystemPrompt() }]
    },
    contents: buildApiContents(active)
  };

  if (settings.webSearch) {
    requestBody.tools = [{ google_search: {} }];
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(settings.apiKey.trim())}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
        signal: activeAbortController.signal
      }
    );

    const data = await res.json();
    hideThinking();

    if (!res.ok) {
      console.error("API Error:", data);
      const errDetail = data?.error?.message || `HTTP ${res.status}`;
      active.messages = active.messages.filter((m) => m.id !== userMsg.id);
      saveState();
      renderActiveChat();
      addMessageToChat(active, {
        sender: aiName,
        text: `API error: ${errDetail}`,
        isUser: false,
        parts: []
      });
      return;
    }

    const candidate = data.candidates?.[0];
    const answer = candidate?.content?.parts?.[0]?.text ?? "No reply";
    const sources = extractGroundingSources(candidate);

    addMessageToChat(active, {
      sender: aiName,
      text: answer,
      isUser: false,
      sources,
      parts: [{ text: answer }]
    });
  } catch (err) {
    hideThinking();
    if (err?.name === "AbortError") {
      addMessageToChat(active, {
        sender: aiName,
        text: "Stopped right there ^_^",
        isUser: false,
        parts: []
      });
      return;
    }
    console.error("Fetch Error:", err);
    active.messages = active.messages.filter((m) => m.id !== userMsg.id);
    saveState();
    renderActiveChat();
    addMessageToChat(active, {
      sender: aiName,
      text: "Network error—check connection.",
      isUser: false,
      parts: []
    });
  } finally {
    activeAbortController = null;
    setComposerBusy(false);
  }
}

async function handleSelectedFile(file) {
  if (!file) return;
  try {
    const dataUrl = await readFileAsDataUrl(file);
    const base64Data = dataUrl.split(",")[1];
    if (!base64Data) return;

    attachedFile = {
      name: file.name,
      mimeType: inferMimeType(file),
      data: base64Data,
      dataUrl
    };

    renderAttachmentChip();
  } catch (err) {
    console.error("Failed to read file:", err);
  }
}

async function handleSelectedPhotos(filesList) {
  const picked = Array.from(filesList || []);
  if (!picked.length) return;

  const remainingSlots = MAX_PHOTOS - attachedPhotos.length;
  if (remainingSlots <= 0) return;

  const batch = picked.slice(0, remainingSlots);
  for (const file of batch) {
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const base64Data = dataUrl.split(",")[1];
      if (!base64Data) continue;

      attachedPhotos.push({
        name: file.name,
        mimeType: inferMimeType(file),
        data: base64Data,
        dataUrl
      });
    } catch (err) {
      console.error("Failed to read photo:", err);
    }
  }

  renderAttachmentChip();
}

setupContinueBtn.addEventListener("click", handleSetupContinue);
setupBackBtn.addEventListener("click", handleSetupBack);
setupStepContentEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "color") {
    e.preventDefault();
    handleSetupContinue();
  }
});

apiHelpBackdropEl.addEventListener("click", closeApiHelpModal);
closeApiHelpBtn.addEventListener("click", closeApiHelpModal);

settingsColorInputEl.addEventListener("input", (e) => {
  syncSettingsColorUI(e.target.value);
});

exportDataBtn.addEventListener("click", exportLumiData);

menuBtn.addEventListener("click", () => setDrawerOpen(true));
backdropEl.addEventListener("click", () => setDrawerOpen(false));
newChatBtn.addEventListener("click", startNewChat);
openSettingsBtn.addEventListener("click", openSettingsModal);

actionBackdropEl.addEventListener("click", () => {
  closeAttachChoice();
  closeActionSheet();
});
actionEditTitleBtn.addEventListener("click", () => {
  if (!pendingAction) return;
  const targetChatId = pendingAction.chatId;
  closeActionSheet();
  openTitleModal(targetChatId);
});
actionDeleteBtn.addEventListener("click", deleteTargetItem);

attachBtn.addEventListener("click", openAttachChoice);
pickPictureBtn.addEventListener("click", () => {
  closeAttachChoice();
  updateFormatHint("pictures");
  imageInputEl.click();
});
pickFileBtn.addEventListener("click", () => {
  closeAttachChoice();
  updateFormatHint("file");
  fileInputEl.click();
});

titleModalBackdropEl.addEventListener("click", closeTitleModal);
titleCancelBtn.addEventListener("click", closeTitleModal);
titleSaveBtn.addEventListener("click", saveEditedTitle);
titleInputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    saveEditedTitle();
  }
});

settingsBackdropEl.addEventListener("click", closeSettingsModal);
settingsCancelBtn.addEventListener("click", closeSettingsModal);
settingsSaveBtn.addEventListener("click", saveSettingsModal);

requestChangePromptBtn.addEventListener("click", () => {
  promptConfirmBoxEl.hidden = false;
});
confirmPromptNoBtn.addEventListener("click", () => {
  promptConfirmBoxEl.hidden = true;
});
confirmPromptYesBtn.addEventListener("click", () => {
  promptEditorUnlocked = true;
  promptConfirmBoxEl.hidden = true;
  syncPromptSectionUI();
  promptEditorInputEl.focus();
});
resetPromptBtn.addEventListener("click", resetPromptToDefault);

toggleKeyVisBtn.addEventListener("click", () => {
  const isHidden = apiKeyInputEl.type === "password";
  apiKeyInputEl.type = isHidden ? "text" : "password";
  toggleKeyVisBtn.textContent = isHidden ? "Hide" : "Show";
});

clearKeyBtn.addEventListener("click", () => {
  apiKeyInputEl.value = "";
  apiKeyInputEl.focus();
});

toggleWebSearchBtn.addEventListener("click", () => {
  draftWebSearch = !draftWebSearch;
  syncWebSearchModalUI(draftWebSearch);
});

toggleThemeBtn.addEventListener("click", () => {
  draftTheme = draftTheme === "dark" ? "light" : "dark";
  applyTheme(draftTheme);
  syncThemeModalUI(draftTheme);
});

fileInputEl.addEventListener("change", async () => {
  const file = fileInputEl.files?.[0];
  fileInputEl.value = "";
  await handleSelectedFile(file);
});

imageInputEl.addEventListener("change", async () => {
  const files = imageInputEl.files;
  await handleSelectedPhotos(files);
  imageInputEl.value = "";
});

backupImportInputEl.addEventListener("change", async () => {
  const file = backupImportInputEl.files?.[0];
  backupImportInputEl.value = "";
  await processImportFile(file);
});

inputEl.addEventListener("input", resizeInput);
sendBtn.addEventListener("click", sendMessage);

applyTheme(settings.theme);
applyAtmosphereColor(settings.atmosphereColor);
syncDrawerUserUI();
updateFormatHint("all");
renderChatList();
renderActiveChat();
resizeInput();
showSetupIfNeeded();

// --- Single Unified Lumi Tavily Search + Image Renderer (Chunk 1/4) ---
(function initLumiSingleAddon() {
  if (window.__lumiSingleAddonLoaded) return;
  window.__lumiSingleAddonLoaded = true;

  const MAX_IMAGES_CAP = 6;
  const TAVILY_BACKUP_KEY = "lumi_tavily_key_v1";

  const EXPLICIT_IMAGE_RE =
    /\b(?:(?:show|find|get|give|pull up|send|see)\s+(?:me\s+)?(?:a\s+|an\s+|the\s+|some\s+|my\s+)?(?:\d+\s+)?(?:image|images|picture|pictures|pic|pics|photo|photos|artwork|artworks|art|skin|skins|sprite|sprites|wallpaper|wallpapers)|(?:image|picture|photo|pic|skin|artwork|sprite|wallpaper)\s+of)\b/i;

  const MULTI_IMAGE_RE =
    /\b(more|multiple|several|few|bunch|lot|lots|gallery|collection|different|various)\b/i;

  const RAW_IMAGE_EXT_URL_RE =
    /https?:\/\/[^\s"'<>()]+?\.(?:png|jpe?g|webp|gif|bmp|svg)(?:\?[^\s"'<>()]*)?/gi;

  const ANY_RAW_URL_RE = /https?:\/\/[^\s"'<>()]+/gi;

  const TAVILY_SEARCH_DECLARATION = {
    name: "search_web",
    description:
      "Search the live web using Tavily whenever live, current, recent, or uncertain external facts would help answer accurately, even if the user does not explicitly say the word search.",
    parameters: {
      type: "OBJECT",
      properties: {
        query: {
          type: "STRING",
          description: "Concise web search query based on what the user is asking about."
        }
      },
      required: ["query"]
    }
  };

  if (typeof settings === "object" && settings && settings.tavilyApiKey === undefined) {
    settings.tavilyApiKey = "";
  }

  const readSavedTavilyKey = () => {
    try {
      const direct = localStorage.getItem(TAVILY_BACKUP_KEY);
      if (typeof direct === "string" && direct.trim()) return direct.trim();
    } catch (_) {}
    try {
      if (typeof SETTINGS_KEY === "string") {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed?.tavilyApiKey === "string" && parsed.tavilyApiKey.trim()) {
            return parsed.tavilyApiKey.trim();
          }
        }
      }
    } catch (_) {}
    return typeof settings?.tavilyApiKey === "string" ? settings.tavilyApiKey.trim() : "";
  };

  const writeSavedTavilyKey = (val) => {
    const clean = String(val || "").trim();
    if (typeof settings === "object" && settings) settings.tavilyApiKey = clean;
    try {
      localStorage.setItem(TAVILY_BACKUP_KEY, clean);
    } catch (_) {}
    try {
      if (typeof SETTINGS_KEY === "string") {
        const raw = localStorage.getItem(SETTINGS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        parsed.tavilyApiKey = clean;
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(parsed));
      }
    } catch (_) {}
  };

  const getTavilyKey = () => readSavedTavilyKey();
  const hasImageIntent = (text) => EXPLICIT_IMAGE_RE.test(String(text || "").trim());

  const getImageLimit = (text) => {
    const clean = String(text || "").trim();
    if (!clean) return 1;
    const numMatch = clean.match(/\b([1-9]|10)\b/);
    if (numMatch) {
      const n = parseInt(numMatch[1], 10);
      if (!Number.isNaN(n)) return Math.min(Math.max(n, 1), MAX_IMAGES_CAP);
    }
    if (MULTI_IMAGE_RE.test(clean)) return 4;
    return 1;
  };

  const cleanImageQuery = (raw) =>
    String(raw || "")
      .replace(
        /\b(please|can you|could you|show me|find me|look up|give me|pull up|send me|a|an|the|of|for|some|more|multiple|several|few|bunch|lot|lots)\b/gi,
        " "
      )
      .replace(
        /\b(image|images|picture|pictures|pic|pics|photo|photos|artwork|artworks|art|skin|skins|sprite|sprites|wallpaper|wallpapers)\b/gi,
        " "
      )
      .replace(/\b([1-9]|10)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim() || String(raw || "").trim();

  const stripRawImageLinks = (text, stripAllUrls = false) =>
    String(text || "")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
      .replace(stripAllUrls ? ANY_RAW_URL_RE : RAW_IMAGE_EXT_URL_RE, "")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  const extractImageUrls = (data) => {
    const out = [];
    const seen = new Set();
    const push = (val) => {
      const u = typeof val === "string" ? val : val?.url || val?.imageUrl || val?.src || "";
      const clean = String(u || "").trim();
      if (/^https?:\/\//i.test(clean) && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    };
    if (Array.isArray(data?.images)) data.images.forEach(push);
    if (Array.isArray(data?.results)) {
      data.results.forEach((r) => {
        if (Array.isArray(r?.images)) r.images.forEach(push);
      });
    }
    return out;
  };
    window.LUMI_TAVILY_RULE = `
Web Search & Image Rule:
- You have a search_web tool powered by Tavily.
- Automatically call search_web whenever the user asks about live info, current events, recent updates, news, releases, prices, weather, schedules, or specific facts you aren't certain about—even if they don't say "search" or "look up".
- Do NOT call search_web for casual banter, jokes, personal feelings, creative prompts, or things already covered in the conversation.
- ONLY show images when the user explicitly asks for an image, picture, photo, artwork, sprite, wallpaper, or skin. Never show images in normal/casual chat.
- Show 1 image by default; only show more (up to 6 max) when the user explicitly asks for multiple/more images or specifies a count.
- Keep image replies short, warm, and cozy without pasting raw image URLs into your text.`;

  if (typeof getEffectiveSystemPrompt === "function") {
    const origGetPrompt = getEffectiveSystemPrompt;
    window.getEffectiveSystemPrompt = function wrappedGetEffectiveSystemPrompt() {
      const base = origGetPrompt();
      return getTavilyKey() ? `${base}\n${window.LUMI_TAVILY_RULE}` : base;
    };
  }

  let activeTurnPrompt = "";
  let activeTurnIsImageRequest = false;
  let activeTurnLimit = 1;
  let activeTurnImagePromise = null;

  const armTurn = (rawText) => {
    const text = String(rawText || "").trim();
    if (!text) return;

    activeTurnPrompt = text;
    activeTurnIsImageRequest = hasImageIntent(text);
    activeTurnLimit = getImageLimit(text);

    const apiKey = getTavilyKey();
    if (activeTurnIsImageRequest && apiKey) {
      const q = cleanImageQuery(text);
      const limitSnapshot = activeTurnLimit;
      activeTurnImagePromise = fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: apiKey,
          query: q,
          search_depth: "basic",
          include_images: true,
          max_results: Math.min(Math.max(limitSnapshot + 2, 4), 8)
        })
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          const urls = extractImageUrls(data).slice(0, limitSnapshot);
          console.log("[LumiImg] Query:", q, "| Limit:", limitSnapshot, "| URLs:", urls);
          return urls;
        })
        .catch((err) => {
          console.warn("[LumiImg] Fetch error:", err);
          return [];
        });
    } else {
      activeTurnImagePromise = null;
    }
  };

  if (typeof inputEl !== "undefined" && inputEl) {
    inputEl.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing) armTurn(inputEl.value);
      },
      true
    );
  }
  if (typeof sendBtn !== "undefined" && sendBtn && typeof inputEl !== "undefined" && inputEl) {
    sendBtn.addEventListener(
      "click",
      () => {
        if (!sendBtn.classList.contains("stop-mode")) armTurn(inputEl.value);
      },
      true
    );
  }

  window.lumiSearchWithTavily = async function lumiSearchWithTavily(query, signal) {
    const key = getTavilyKey();
    const q = String(query || "").trim();
    if (!key || !q) return { query: q, results: [], sources: [] };

    const res = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: key,
        query: q,
        search_depth: "basic",
        include_images: false,
        max_results: 5
      }),
      signal
    });

    if (!res.ok) throw new Error(`Tavily error (${res.status})`);
    const data = await res.json();
    const raw = Array.isArray(data?.results) ? data.results : [];

    return {
      query: q,
      results: raw.map((r, i) => ({
        index: i + 1,
        title: r.title || r.url || "Result",
        url: r.url || "",
        content: r.content || ""
      })),
      sources: raw
        .filter((r) => r && r.url)
        .map((r) => ({ uri: r.url, title: r.title || r.url }))
    };
  };
    window.lumiAttachTavilyToolIfEnabled = function lumiAttachTavilyToolIfEnabled(requestBody) {
    if (getTavilyKey()) {
      requestBody.tools = [{ functionDeclarations: [TAVILY_SEARCH_DECLARATION] }];
    }
    return requestBody;
  };

  window.lumiExtractFunctionCall = function lumiExtractFunctionCall(candidate) {
    const parts = candidate?.content?.parts || [];
    for (const p of parts) {
      if (p && p.functionCall && p.functionCall.name) return p.functionCall;
    }
    return null;
  };

  window.lumiResolveTavilyIfRequested = async function lumiResolveTavilyIfRequested({
    candidate,
    requestBody,
    apiKey,
    fallbackQuery,
    signal
  }) {
    const fc = window.lumiExtractFunctionCall(candidate);
    const tavilyKey = getTavilyKey();
    const geminiKey = String(apiKey || settings?.apiKey || "").trim();
    if (!fc || fc.name !== "search_web" || !tavilyKey || !geminiKey) return null;

    const query = fc.args?.query || fallbackQuery;
    const searchData = await window.lumiSearchWithTavily(query, signal);
    const { tools, ...cleanBody } = requestBody || {};

    const rawParts = Array.isArray(candidate?.content?.parts) ? candidate.content.parts : [];
    const modelParts =
      rawParts.length > 0
        ? rawParts.map((p) => {
            if (p && p.functionCall) {
              return {
                ...p,
                thoughtSignature:
                  p.thoughtSignature ||
                  p.extra_content?.google?.thought_signature ||
                  "skip_thought_signature_validator"
              };
            }
            return p;
          })
        : [
            {
              functionCall: fc,
              thoughtSignature: "skip_thought_signature_validator"
            }
          ];

    const followUpBody = {
      ...cleanBody,
      contents: [
        ...(cleanBody.contents || []),
        { role: "model", parts: modelParts },
        {
          role: "user",
          parts: [
            {
              functionResponse: {
                name: "search_web",
                response: { query: searchData.query, results: searchData.results }
              }
            }
          ]
        }
      ]
    };

    const secondRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(followUpBody),
        signal
      }
    );

    const secondData = await secondRes.json();
    if (!secondRes.ok) {
      throw new Error(secondData?.error?.message || `Follow-up HTTP ${secondRes.status}`);
    }

    const secondParts = secondData.candidates?.[0]?.content?.parts || [];
    const answer = secondParts.map((p) => p?.text).filter(Boolean).join("\n") || "No reply";

    return { text: answer, sources: [] };
  };

  if (typeof window.fetch === "function") {
    const origFetch = window.fetch.bind(window);
    window.fetch = async function wrappedFetch(input, init = {}) {
      const url = typeof input === "string" ? input : input?.url || "";
      const isGeminiGenerate = url.includes(":generateContent");

      if (!isGeminiGenerate || !getTavilyKey()) {
        return origFetch(input, init);
      }

      let bodyObj = null;
      if (typeof init.body === "string") {
        try {
          bodyObj = JSON.parse(init.body);
        } catch (_) {
          bodyObj = null;
        }
      }

      if (bodyObj && window.lumiAttachTavilyToolIfEnabled) {
        window.lumiAttachTavilyToolIfEnabled(bodyObj);
        init = { ...init, body: JSON.stringify(bodyObj) };
      }

      const res = await origFetch(input, init);
      if (!bodyObj || !res.ok) return res;

      const cloned = res.clone();
      let data = null;
      try {
        data = await cloned.json();
      } catch (_) {
        return res;
      }

      const candidate = data?.candidates?.[0];
      const fc = window.lumiExtractFunctionCall ? window.lumiExtractFunctionCall(candidate) : null;
      if (!fc || fc.name !== "search_web" || !window.lumiResolveTavilyIfRequested) {
        return res;
      }

      const lastUserText =
        [...(bodyObj.contents || [])]
          .reverse()
          .find((c) => c.role === "user")
          ?.parts?.find((p) => typeof p.text === "string")?.text || "";

      if (lastUserText && !activeTurnPrompt) {
        armTurn(lastUserText);
      }

      const apiKeyMatch = url.match(/[?&]key=([^&]+)/);
      const apiKey = apiKeyMatch ? decodeURIComponent(apiKeyMatch[1]) : settings.apiKey;

      const tavilyReply = await window.lumiResolveTavilyIfRequested({
        candidate,
        requestBody: bodyObj,
        apiKey,
        fallbackQuery: lastUserText,
        signal: init.signal
      });

      if (!tavilyReply) return res;

      const syntheticData = {
        ...data,
        candidates: [
          {
            ...candidate,
            content: {
              role: "model",
              parts: [{ text: tavilyReply.text }]
            },
            groundingMetadata: {
              groundingChunks: []
            }
          }
        ]
      };

      const safeStatus = res.status >= 200 && res.status < 300 ? res.status : 200;
      return new Response(JSON.stringify(syntheticData), {
        status: safeStatus,
        statusText: res.statusText || "OK",
        headers: { "Content-Type": "application/json" }
      });
    };
  }
    if (typeof addMessageToChat === "function") {
    const origAddMessage = addMessageToChat;
    window.addMessageToChat = function wrappedAddMessageSingle(chat, msgData) {
      let nextData = msgData;
      const isFinalAiReply =
        nextData &&
        !nextData.isUser &&
        nextData.text !== `${aiName} is thinking...` &&
        nextData.text !== `${aiName} is searching & thinking...`;

      if (isFinalAiReply) {
        const shouldAttach = activeTurnIsImageRequest && Boolean(activeTurnImagePromise);
        const job = activeTurnImagePromise;
        const limitForTurn = activeTurnLimit;
        const promptForTurn = activeTurnPrompt;

        activeTurnImagePromise = null;
        activeTurnIsImageRequest = false;
        activeTurnLimit = 1;
        activeTurnPrompt = "";

        if (typeof nextData.text === "string") {
          nextData = {
            ...nextData,
            text: stripRawImageLinks(nextData.text, shouldAttach)
          };
        }

        if (
          nextData.text === "Network error—check connection." &&
          window.__lumiLastSearchErr
        ) {
          const detail = window.__lumiLastSearchErr;
          window.__lumiLastSearchErr = null;
          nextData = { ...nextData, text: `Error: ${detail}` };
        }

        const createdMsg = origAddMessage(chat, nextData);

        if (shouldAttach && job && createdMsg && createdMsg.id) {
          job.then((urls) => {
            if (!Array.isArray(urls) || urls.length === 0) return;
            const targetChat = chats.find((c) => c.id === chat.id) || chat;
            const targetMsg = targetChat.messages?.find((m) => m.id === createdMsg.id);
            if (!targetMsg) return;

            const existing = Array.isArray(targetMsg.images) ? targetMsg.images : [];
            if (existing.length > 0) return;

            targetMsg.images = urls.slice(0, limitForTurn).map((url, idx) => ({
              name: `${promptForTurn || "image"}_${idx + 1}`,
              dataUrl: url
            }));
            saveState();
            if (typeof getActiveChat === "function" && targetChat.id === getActiveChat().id) {
              renderActiveChat();
            }
          });
        }

        return createdMsg;
      }

      return origAddMessage(chat, nextData);
    };
  }

  if (typeof appendMessageBubble === "function") {
    const origAppendBubble = appendMessageBubble;
    window.appendMessageBubble = function wrappedAppendBubbleSingle(msg, chatId) {
      const res = origAppendBubble(msg, chatId);
      if (typeof chatEl !== "undefined" && chatEl) {
        const lastMsg = chatEl.lastElementChild;
        if (lastMsg && lastMsg.classList && lastMsg.classList.contains("msg-ai")) {
          lastMsg.querySelectorAll("img.bubble-img").forEach((img) => {
            img.referrerPolicy = "no-referrer";
            img.addEventListener("error", () => {
              console.warn("[LumiImg] Failed to load in WebView:", img.src);
              const grid = img.parentElement;
              img.remove();
              if (grid && grid.children.length === 0) {
                grid.remove();
              }
            });
          });
        }
      }
      return res;
    };
  }

  // --- Tavily Key Persistence UI Sync ---
  const tavilyInput = document.getElementById("tavilyKeyInput");
  const toggleVis = document.getElementById("btnToggleTavilyVis");
  const clearKey = document.getElementById("btnClearTavilyKey");
  const settingsSave = document.getElementById("btnSettingsSave");
  const menuBtnEl = document.getElementById("btnMenu");

  if (typeof settings === "object" && settings) {
    settings.tavilyApiKey = readSavedTavilyKey();
  }

  const syncTavilyInputFromSettings = () => {
    const inp = document.getElementById("tavilyKeyInput");
    const currentKey = readSavedTavilyKey();
    if (typeof settings === "object" && settings) settings.tavilyApiKey = currentKey;
    if (inp) inp.value = currentKey;
  };

  const pullAndPersistTavilyKey = () => {
    const inp = document.getElementById("tavilyKeyInput");
    const val = inp ? inp.value : settings?.tavilyApiKey || "";
    writeSavedTavilyKey(val);
  };

  if (typeof saveSettings === "function") {
    const origSaveSettings = saveSettings;
    window.saveSettings = function wrappedSaveSettings() {
      pullAndPersistTavilyKey();
      const res = origSaveSettings();
      pullAndPersistTavilyKey();
      return res;
    };
  }

  if (typeof openSettingsModal === "function") {
    const origOpenSettings = openSettingsModal;
    window.openSettingsModal = function wrappedOpenSettingsModal() {
      const ret = origOpenSettings();
      syncTavilyInputFromSettings();
      setTimeout(syncTavilyInputFromSettings, 0);
      return ret;
    };
  }

  syncTavilyInputFromSettings();
  if (menuBtnEl) menuBtnEl.addEventListener("click", syncTavilyInputFromSettings);
  if (typeof openSettingsBtn !== "undefined" && openSettingsBtn) {
    openSettingsBtn.addEventListener("click", () => {
      syncTavilyInputFromSettings();
      setTimeout(syncTavilyInputFromSettings, 0);
    });
  }

  if (settingsSave) {
    settingsSave.addEventListener("click", () => {
      pullAndPersistTavilyKey();
      setTimeout(pullAndPersistTavilyKey, 0);
    });
  }

  if (tavilyInput) {
    tavilyInput.addEventListener("change", pullAndPersistTavilyKey);
    tavilyInput.addEventListener("blur", pullAndPersistTavilyKey);
  }

  if (toggleVis && tavilyInput) {
    toggleVis.addEventListener("click", () => {
      const hidden = tavilyInput.type === "password";
      tavilyInput.type = hidden ? "text" : "password";
      toggleVis.textContent = hidden ? "Hide" : "Show";
    });
  }

  if (clearKey && tavilyInput) {
    clearKey.addEventListener("click", () => {
      tavilyInput.value = "";
      writeSavedTavilyKey("");
      tavilyInput.focus();
    });
  }
})();

  // --- Zoomable + Downloadable Image Lightbox (User + AI images) ---
  const triggerImageDownload = async (src, altText) => {
    if (!src) return;
    const baseName =
      String(altText || "lumi_image")
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/gi, "_")
        .replace(/^_+|_+$/g, "") || "lumi_image";

    try {
      if (src.startsWith("data:") || src.startsWith("blob:")) {
        const a = document.createElement("a");
        a.href = src;
        a.download = `${baseName}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }

      const res = await fetch(src, { referrerPolicy: "no-referrer" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const extMatch = (blob.type || "").match(/image\/(png|jpeg|jpg|webp|gif|svg)/i);
      const ext = extMatch ? extMatch[1].replace("jpeg", "jpg") : "png";
      const blobUrl = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `${baseName}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    } catch (_) {
      const a = document.createElement("a");
      a.href = src;
      a.download = `${baseName}.png`;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  const openImageLightbox = (src, altText) => {
    if (!src) return;
    let overlay = document.getElementById("lumiImageLightbox");
    let scale = 1;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;

    const applyTransform = (imgEl) => {
      if (!imgEl) return;
      imgEl.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
      imgEl.style.cursor = scale > 1 ? (isDragging ? "grabbing" : "grab") : "zoom-in";
    };

    const resetTransform = (imgEl) => {
      scale = 1;
      panX = 0;
      panY = 0;
      isDragging = false;
      applyTransform(imgEl);
    };

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "lumiImageLightbox";
      overlay.style.cssText = [
        "position:fixed",
        "inset:0",
        "z-index:99999",
        "background:rgba(0,0,0,0.82)",
        "backdrop-filter:blur(4px)",
        "display:flex",
        "align-items:center",
        "justify-content:center",
        "padding:24px",
        "overflow:hidden"
      ].join(";");

      const fullImg = document.createElement("img");
      fullImg.id = "lumiLightboxImg";
      fullImg.referrerPolicy = "no-referrer";
      fullImg.style.cssText = [
        "max-width:90vw",
        "max-height:85vh",
        "border-radius:14px",
        "box-shadow:0 16px 48px rgba(0,0,0,0.55)",
        "object-fit:contain",
        "background:#111",
        "transition:transform 0.15s ease",
        "user-select:none",
        "-webkit-user-drag:none"
      ].join(";");

      fullImg.addEventListener("mousedown", (e) => {
        e.stopPropagation();
        if (scale > 1) {
          isDragging = true;
          dragStartX = e.clientX - panX;
          dragStartY = e.clientY - panY;
          fullImg.style.transition = "none";
          applyTransform(fullImg);
        }
      });

      window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        panX = e.clientX - dragStartX;
        panY = e.clientY - dragStartY;
        applyTransform(fullImg);
      });

      window.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        fullImg.style.transition = "transform 0.15s ease";
        applyTransform(fullImg);
      });

      fullImg.addEventListener("click", (e) => {
        e.stopPropagation();
        if (Math.abs(panX) > 4 || Math.abs(panY) > 4) return;
        scale = scale === 1 ? 2 : 1;
        if (scale === 1) {
          panX = 0;
          panY = 0;
        }
        applyTransform(fullImg);
      });

      const dlBtn = document.createElement("button");
      dlBtn.id = "lumiLightboxDownload";
      dlBtn.type = "button";
      dlBtn.textContent = "Download";
      dlBtn.style.cssText = [
        "position:fixed",
        "top:16px",
        "right:68px",
        "height:38px",
        "padding:0 14px",
        "border-radius:999px",
        "border:none",
        "background:rgba(30,30,30,0.9)",
        "color:#fff",
        "font-size:14px",
        "cursor:pointer",
        "z-index:100000"
      ].join(";");

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.textContent = "×";
      closeBtn.setAttribute("aria-label", "Close preview");
      closeBtn.style.cssText = [
        "position:fixed",
        "top:16px",
        "right:20px",
        "width:38px",
        "height:38px",
        "border-radius:50%",
        "border:none",
        "background:rgba(30,30,30,0.9)",
        "color:#fff",
        "font-size:24px",
        "line-height:1",
        "cursor:pointer",
        "z-index:100000"
      ].join(";");

      const closeOverlay = () => {
        resetTransform(fullImg);
        overlay.style.display = "none";
      };

      dlBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (fullImg.src) {
          triggerImageDownload(fullImg.src, fullImg.alt);
        }
      });

      overlay.addEventListener("click", closeOverlay);
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeOverlay();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.style.display !== "none") {
          closeOverlay();
        }
      });

      overlay.appendChild(fullImg);
      overlay.appendChild(dlBtn);
      overlay.appendChild(closeBtn);
      document.body.appendChild(overlay);
    }

    const targetImg = document.getElementById("lumiLightboxImg");
    if (targetImg) {
      resetTransform(targetImg);
      targetImg.src = src;
      targetImg.alt = altText || "Image preview";
    }
    overlay.style.display = "flex";
  };

  if (typeof appendMessageBubble === "function") {
    const origAppendBubble = appendMessageBubble;
    window.appendMessageBubble = function wrappedAppendBubbleSingle(msg, chatId) {
      const res = origAppendBubble(msg, chatId);
      if (typeof chatEl !== "undefined" && chatEl) {
        const lastMsg = chatEl.lastElementChild;
        if (lastMsg) {
          const isAiMsg = lastMsg.classList && lastMsg.classList.contains("msg-ai");
          lastMsg.querySelectorAll("img.bubble-img").forEach((img) => {
            img.style.cursor = "zoom-in";
            img.addEventListener("click", () => openImageLightbox(img.src, img.alt));

            if (isAiMsg) {
              img.referrerPolicy = "no-referrer";
              img.addEventListener("error", () => {
                console.warn("[LumiImg] Failed to load in WebView:", img.src);
                const grid = img.parentElement;
                img.remove();
                if (grid && grid.children.length === 0) {
                  grid.remove();
                }
              });
            }
          });
        }
      }
      return res;
    };
  }
  