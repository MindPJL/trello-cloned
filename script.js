const storageKey = "trello_clone_boards_v5";
const workspaceStorageKey = "trello_clone_workspace_v1";
const userSettingsStorageKey = "trello_clone_user_settings_v1";
const loginScreen = document.getElementById("loginScreen");
const loginForm = document.getElementById("loginForm");
const loginUser = document.getElementById("loginUser");
const loginPass = document.getElementById("loginPass");
const loginError = document.getElementById("loginError");

const authStorageKey = "trello_clone_auth_v1";

const defaultBoards = [
  {
    id: crypto.randomUUID(),
    name: "Meu quadro do Trello",
    visibility: "Workspace",
    cover: "gradient-cover-4",
    boardBg: "gradient-cover-4",
    viewedAt: Date.now(),
    lists: [
      { id: crypto.randomUUID(), title: "To Do", cards: ["Primeira tarefa"] },
      { id: crypto.randomUUID(), title: "Doing", cards: [] },
      { id: crypto.randomUUID(), title: "Done", cards: [] }
    ]
  }
];

let boards = loadBoards();
let currentRoute = "boards";
let currentBoardId = null;
let currentCreateBg = "bg-photo-1";
let currentVisibility = "Workspace";

let workspaceData = loadWorkspaceData();
let userSettingsData = loadUserSettingsData();

const pages = {
  boards: document.getElementById("page-boards"),
  templates: document.getElementById("page-templates"),
  home: document.getElementById("page-home"),
  members: document.getElementById("page-members"),
  workspaceSettings: document.getElementById("page-workspace-settings"),
  userSettings: document.getElementById("page-user-settings"),
  billing: document.getElementById("page-billing"),
  boardView: document.getElementById("page-board-view")
};

const boardGrid = document.getElementById("boardGrid");
const homeRecentList = document.getElementById("homeRecentList");

const createBtn = document.getElementById("createBtn");
const createMenu = document.getElementById("createMenu");

const appsToggle = document.getElementById("appsToggle");
const appsMenu = document.getElementById("appsMenu");

const announceBtn = document.getElementById("announceBtn");
const announceMenu = document.getElementById("announceMenu");

const notifBtn = document.getElementById("notifBtn");
const notifMenu = document.getElementById("notifMenu");

const helpBtn = document.getElementById("helpBtn");
const helpMenu = document.getElementById("helpMenu");

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");

const workspaceToggle = document.getElementById("workspaceToggle");
const workspaceLinks = document.getElementById("workspaceLinks");
const workspaceChevron = document.getElementById("workspaceChevron");

const globalSearch = document.getElementById("globalSearch");
const brandHome = document.getElementById("brandHome");

const createBoardOverlay = document.getElementById("createBoardOverlay");
const createBoardModal = document.getElementById("createBoardModal");
const openCreateBoardModal = document.getElementById("openCreateBoardModal");
const closeCreateBoardModal = document.getElementById("closeCreateBoardModal");
const createBoardBackBtn = document.getElementById("createBoardBackBtn");
const boardPreview = document.getElementById("boardPreview");
const boardTitleInput = document.getElementById("boardTitleInput");
const boardTitleError = document.getElementById("boardTitleError");
const submitCreateBoard = document.getElementById("submitCreateBoard");

const visibilityToggle = document.getElementById("visibilityToggle");
const visibilityDropdown = document.getElementById("visibilityDropdown");
const visibilitySelected = document.getElementById("visibilitySelected");
const bgButtons = document.querySelectorAll(".bg-thumb, .bg-color");
const visibilityOptions = document.querySelectorAll(".visibility-option");

const homeCreateBoardBtn = document.getElementById("homeCreateBoardBtn");
const homeCreateWorkspaceBoard = document.getElementById("homeCreateWorkspaceBoard");
const goTemplatesFromCreate = document.getElementById("goTemplatesFromCreate");

const boardShell = document.getElementById("boardShell");
const boardViewTitle = document.getElementById("boardViewTitle");
const boardColumnsArea = document.getElementById("boardColumnsArea");

const inboxAddCardBtn = document.getElementById("inboxAddCardBtn");
const viewsToggle = document.getElementById("viewsToggle");
const viewsMenu = document.getElementById("viewsMenu");
const closeViewsMenu = document.getElementById("closeViewsMenu");
const boardMenuToggle = document.getElementById("boardMenuToggle");
const boardSideMenu = document.getElementById("boardSideMenu");
const closeBoardSideMenu = document.getElementById("closeBoardSideMenu");
const collapseListsBtn = document.getElementById("collapseListsBtn");

const openUserSettingsBtn = document.getElementById("openUserSettingsBtn");
const logoutButtons = [...document.querySelectorAll(".profile-link")].filter(
  btn => btn.textContent.trim().toLowerCase() === "log out"
);

const settingsWorkspaceTitle = document.getElementById("settingsWorkspaceTitle");
const settingsWorkspaceNameSide = document.getElementById("settingsWorkspaceNameSide");
const settingsWorkspaceAvatar = document.getElementById("settingsWorkspaceAvatar");
const settingsWorkspaceMini = document.getElementById("settingsWorkspaceMini");
const userSettingsWorkspaceNameMini = document.getElementById("userSettingsWorkspaceNameMini");

const renameWorkspaceBtn = document.getElementById("renameWorkspaceBtn");
const renameWorkspaceInline = document.getElementById("renameWorkspaceInline");
const renameWorkspaceInput = document.getElementById("renameWorkspaceInput");
const saveWorkspaceRename = document.getElementById("saveWorkspaceRename");
const cancelWorkspaceRename = document.getElementById("cancelWorkspaceRename");

const workspaceAiToggle = document.getElementById("workspaceAiToggle");

const workspaceSettingsPanel = document.getElementById("workspace-settings-panel");
const userSettingsPanel = document.getElementById("user-settings-panel");
const settingsPanelButtons = document.querySelectorAll("[data-settings-panel]");

const emailFrequencyInputs = document.querySelectorAll('input[name="emailFrequency"]');
const notifSelectAll = document.getElementById("notifSelectAll");
const notifPrefInputs = document.querySelectorAll(".notif-pref");

const colorblindToggle = document.getElementById("colorblindToggle");
const keyboardToggle = document.getElementById("keyboardToggle");
const disableSuggestionsBtn = document.getElementById("disableSuggestionsBtn");

function isLoggedIn() {
  return localStorage.getItem(authStorageKey) === "true";
}

function showLogin() {
  loginScreen?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function hideLogin() {
  loginScreen?.classList.add("hidden");
  document.body.style.overflow = "";
}

function handleLoginSubmit(e) {
  e.preventDefault();

  const user = loginUser?.value.trim();
  const pass = loginPass?.value.trim();

  if (user === "admin" && pass === "admin") {
    localStorage.setItem(authStorageKey, "true");
    loginError?.classList.add("hidden");
    hideLogin();
    return;
  }

  loginError?.classList.remove("hidden");
}

function initLoginScreen() {
  if (isLoggedIn()) {
    hideLogin();
  } else {
    showLogin();
  }

  loginForm?.addEventListener("submit", handleLoginSubmit);
}

function loadBoards() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [...defaultBoards];

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length) return parsed;
    return [...defaultBoards];
  } catch {
    return [...defaultBoards];
  }
}

function saveBoards() {
  localStorage.setItem(storageKey, JSON.stringify(boards));
}

function loadWorkspaceData() {
  const saved = localStorage.getItem(workspaceStorageKey);

  

  if (!saved) {
    return {
      name: "Área de trabalho do Trello",
      aiEnabled: false
    };
  }

  try {
    return {
      name: "Área de trabalho do Trello",
      aiEnabled: false,
      ...JSON.parse(saved)
    };
  } catch {
    return {
      name: "Área de trabalho do Trello",
      aiEnabled: false
    };
  }
}

function saveWorkspaceData() {
  localStorage.setItem(workspaceStorageKey, JSON.stringify(workspaceData));
}

function loadUserSettingsData() {
  const saved = localStorage.getItem(userSettingsStorageKey);

  const fallback = {
    activePanel: "workspace-settings",
    emailFrequency: "periodically",
    suggestionsDisabled: false,
    colorblindMode: false,
    keyboardShortcuts: true,
    notifPrefs: {
      comments: true,
      dueDates: true,
      removed: true,
      attachments: true,
      cardsCreated: true,
      cardsMoved: true,
      cardsArchived: true
    }
  };

  if (!saved) return fallback;

  try {
    const parsed = JSON.parse(saved);
    return {
      ...fallback,
      ...parsed,
      notifPrefs: {
        ...fallback.notifPrefs,
        ...(parsed.notifPrefs || {})
      }
    };
  } catch {
    return fallback;
  }
}

function saveUserSettingsData() {
  localStorage.setItem(userSettingsStorageKey, JSON.stringify(userSettingsData));
}

function isLoggedIn() {
  return localStorage.getItem(authStorageKey) === "true";
}

function showLogin() {
  loginScreen?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function hideLogin() {
  loginScreen?.classList.add("hidden");
  document.body.style.overflow = "";
}

function logout() {
  localStorage.removeItem(authStorageKey);

  if (loginUser) loginUser.value = "";
  if (loginPass) loginPass.value = "";
  loginError?.classList.add("hidden");

  closeAllMenus();
  closeBoardMenus();
  navigate("boards");
  showLogin();
}

function handleLoginSubmit(e) {
  e.preventDefault();

  const user = loginUser?.value.trim();
  const pass = loginPass?.value.trim();

  if (user === "admin" && pass === "admin") {
    localStorage.setItem(authStorageKey, "true");
    loginError?.classList.add("hidden");
    hideLogin();
    return;
  }

  loginError?.classList.remove("hidden");
}

function initLoginScreen() {
  if (isLoggedIn()) {
    hideLogin();
  } else {
    showLogin();
  }

  loginForm?.addEventListener("submit", handleLoginSubmit);

  logoutButtons.forEach(btn => {
    btn.addEventListener("click", logout);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getBoardById(id) {
  return boards.find(board => board.id === id);
}

function getCurrentBoard() {
  return getBoardById(currentBoardId);
}

function getWorkspaceInitial(name) {
  return (name || "A").trim().charAt(0).toUpperCase();
}

function applyWorkspaceNameToSidebar() {
  const name = workspaceData.name || "Área de trabalho do Trello";
  const initial = getWorkspaceInitial(name);

  const workspaceSelectorText = document.querySelector("#workspaceToggle .workspace-left span");
  if (workspaceSelectorText) workspaceSelectorText.textContent = name;

  document.querySelectorAll(".workspace-avatar").forEach(el => {
    el.textContent = initial;
  });

  document.querySelectorAll(".workspace-head-avatar").forEach(el => {
    el.textContent = initial;
  });

  document.querySelectorAll(".board-sub").forEach(el => {
    el.textContent = name;
  });

  // Update workspace name in boards page headline
  const boardsHomeTitle = document.querySelector("#page-boards .boards-home-title-row h1");
  const classicWorkspaceName = document.getElementById("classicWorkspaceName");
  const classicWorkspaceAvatar = document.getElementById("classicWorkspaceAvatar");

  if (boardsHomeTitle) boardsHomeTitle.textContent = name;
  

  if (settingsWorkspaceTitle) settingsWorkspaceTitle.textContent = name;
  if (settingsWorkspaceNameSide) settingsWorkspaceNameSide.textContent = name;
  if (settingsWorkspaceAvatar) settingsWorkspaceAvatar.textContent = initial;
  if (settingsWorkspaceMini) settingsWorkspaceMini.textContent = initial;
  if (userSettingsWorkspaceNameMini) userSettingsWorkspaceNameMini.textContent = name;
  if (classicWorkspaceName) classicWorkspaceName.textContent = name;
  if (classicWorkspaceAvatar) classicWorkspaceAvatar.textContent = initial;

  syncWorkspacePageNames();
}

function renderWorkspaceSettingsUI() {
  applyWorkspaceNameToSidebar();

  if (workspaceAiToggle) {
    workspaceAiToggle.classList.toggle("active", !!workspaceData.aiEnabled);
  }
}

function renderUserSettingsUI() {
  if (workspaceSettingsPanel && userSettingsPanel) {
    const showWorkspace = userSettingsData.activePanel === "workspace-settings";
    workspaceSettingsPanel.classList.toggle("hidden", !showWorkspace);
    userSettingsPanel.classList.toggle("hidden", showWorkspace);
  }

  settingsPanelButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.settingsPanel === userSettingsData.activePanel);
  });

  emailFrequencyInputs.forEach(input => {
    input.checked = input.value === userSettingsData.emailFrequency;
  });

  notifPrefInputs.forEach(input => {
    input.checked = !!userSettingsData.notifPrefs[input.value];
  });

  if (notifSelectAll) {
    notifSelectAll.checked = [...notifPrefInputs].every(input => input.checked);
  }

  if (colorblindToggle) {
    colorblindToggle.classList.toggle("active", !!userSettingsData.colorblindMode);
  }

  if (keyboardToggle) {
    keyboardToggle.classList.toggle("active", !!userSettingsData.keyboardShortcuts);
  }

  if (disableSuggestionsBtn) {
    disableSuggestionsBtn.textContent = userSettingsData.suggestionsDisabled
      ? "Enable suggestions"
      : "Disable suggestions";
  }

  applyWorkspaceNameToSidebar();
}

function renderPersonalSettingsUI() {
  emailFrequencyInputsUser.forEach(input => {
    input.checked = input.value === userSettingsData.emailFrequency;
  });

  notifPrefInputsUser.forEach(input => {
    input.checked = !!userSettingsData.notifPrefs[input.value];
  });

  if (notifSelectAllUser) {
    notifSelectAllUser.checked = [...notifPrefInputsUser].every(input => input.checked);
  }

  if (colorblindToggleUser) {
    colorblindToggleUser.checked = !!userSettingsData.colorblindMode;
  }

  if (keyboardToggleUser) {
    keyboardToggleUser.checked = !!userSettingsData.keyboardShortcuts;
  }

  if (disableSuggestionsBtnUser) {
    disableSuggestionsBtnUser.textContent = userSettingsData.suggestionsDisabled
      ? "Enable suggestions"
      : "Disable suggestions";
  }
}

function setActiveNav(route) {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.route === route);
  });

  document.querySelectorAll(".workspace-link").forEach(btn => {
    btn.classList.toggle("active-workspace-link", btn.dataset.route === route && route === "boards");
  });
}

function navigate(route) {
  currentRoute = route;

  Object.values(pages).forEach(page => {
    if (page) page.classList.remove("active");
  });

  document.body.classList.remove("board-mode");

  if (route === "boards") pages.boards?.classList.add("active");
  else if (route === "templates") pages.templates?.classList.add("active");
  else if (route === "home") pages.home?.classList.add("active");
  else if (route === "members") pages.members?.classList.add("active");
  else if (route === "workspace-settings") pages.workspaceSettings?.classList.add("active");
  else if (route === "user-settings") pages.userSettings?.classList.add("active");
  else if (route === "billing") pages.billing?.classList.add("active");

  if (["boards", "templates", "home"].includes(route)) {
    setActiveNav(route);
  } else {
    document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".workspace-link").forEach(btn => btn.classList.remove("active-workspace-link"));
  }

  if (route === "workspace-settings") {
    userSettingsData.activePanel = "workspace-settings";
    saveUserSettingsData();
    renderWorkspaceSettingsUI();
    renderUserSettingsUI();
  }

  if (route === "user-settings") {
    pages.userSettings?.classList.add("active");
    openPersonalPanel(currentPersonalPage || "cards");
  }

  closeBoardMenus();
  closeAllMenus();
}

function renderBoards() {
  if (!boardGrid) return;

  boardGrid.innerHTML = "";

  const searchInput = document.getElementById("workspaceBoardsSearch");
  const term = (searchInput?.value || "").trim().toLowerCase();

  const filteredBoards = boards.filter(board =>
    board.name.toLowerCase().includes(term)
  );

  filteredBoards.forEach(board => {
    const tile = document.createElement("button");
    tile.className = "board-tile";
    tile.innerHTML = `
      <div class="board-cover ${board.cover || "gradient-cover-4"}"></div>
      <div class="board-info">
        <div class="board-name">${escapeHtml(board.name)}</div>
      </div>
    `;
    tile.addEventListener("click", () => openBoard(board.id));
    boardGrid.appendChild(tile);
  });

  const createTile = document.createElement("button");
  createTile.className = "create-board-tile";
  createTile.textContent = "Create new board";
  createTile.addEventListener("click", openCreateBoardFlow);
  boardGrid.appendChild(createTile);
}

function renderRecent() {
  const homeRecent = document.getElementById("homeRecentList");
  const recentBoardsGrid = document.getElementById("recentBoardsGrid");

  const sorted = [...boards]
    .sort((a, b) => (b.viewedAt || 0) - (a.viewedAt || 0))
    .slice(0, 4);

  if (homeRecent) {
    homeRecent.innerHTML = "";

    sorted.forEach(board => {
      const line = document.createElement("button");
      line.className = "home-create-board-link";
      line.innerHTML = `
        <span class="plus-box ${board.cover || "gradient-cover-4"}" style="border-radius:6px;color:transparent;">.</span>
        <span style="text-align:left;">
          <strong style="display:block;color:#dce2ea;font-size:14px;">${escapeHtml(board.name)}</strong>
          <span style="color:#9ba4b5;font-size:13px;">${escapeHtml(workspaceData.name)}</span>
        </span>
      `;
      line.addEventListener("click", () => openBoard(board.id));
      homeRecent.appendChild(line);
    });
  }

  if (recentBoardsGrid) {
    recentBoardsGrid.innerHTML = "";

    sorted.forEach(board => {
      const card = document.createElement("button");
      card.className = "classic-recent-card";
      card.innerHTML = `
        <div class="classic-recent-cover ${board.cover || "gradient-cover-4"}"></div>
        <div class="classic-recent-name">${escapeHtml(board.name)}</div>
      `;
      card.addEventListener("click", () => openBoard(board.id));
      recentBoardsGrid.appendChild(card);
    });
  }
}

function applyBoardBackground(board) {
  if (!boardShell) return;

  const bg = board.boardBg || "gradient-cover-4";

  boardShell.style.backgroundSize = "cover";
  boardShell.style.backgroundPosition = "center";
  boardShell.style.backgroundRepeat = "no-repeat";

  if (bg === "gradient-cover-1") {
    boardShell.style.backgroundImage =
      "linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.22)), linear-gradient(135deg, #8d59f2, #db6ca3)";
  } else if (bg === "gradient-cover-2") {
    boardShell.style.backgroundImage =
      "linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.22)), linear-gradient(135deg, #185cc4, #2ea6ff)";
  } else if (bg === "gradient-cover-3") {
    boardShell.style.backgroundImage =
      "linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.22)), linear-gradient(135deg, #4e3ca8, #d56ab0)";
  } else if (bg === "gradient-cover-5") {
    boardShell.style.backgroundImage =
      "linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.22)), linear-gradient(135deg, #03142b, #173860, #0a74ca)";
  } else {
    boardShell.style.backgroundImage =
      'linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.22)), url("https://images.unsplash.com/photo-1414490929659-9a12b7e31907?q=80&w=2000&auto=format&fit=crop")';
  }
}

function openBoard(id) {
  const board = getBoardById(id);
  if (!board) return;

  currentBoardId = id;
  board.viewedAt = Date.now();
  saveBoards();
  renderRecent();

  if (boardViewTitle) boardViewTitle.textContent = board.name;

  applyBoardBackground(board);
  renderBoardColumns();

  Object.values(pages).forEach(page => {
    if (page) page.classList.remove("active");
  });

  pages.boardView?.classList.add("active");
  document.body.classList.add("board-mode");

  closeAllMenus();
  closeBoardMenus();
}

function closeAllMenus() {
  createMenu?.classList.add("hidden");
  appsMenu?.classList.add("hidden");
  announceMenu?.classList.add("hidden");
  notifMenu?.classList.add("hidden");
  helpMenu?.classList.add("hidden");
  profileMenu?.classList.add("hidden");
  visibilityDropdown?.classList.add("hidden");
}

function closeBoardMenus() {
  viewsMenu?.classList.add("hidden");
  boardSideMenu?.classList.add("hidden");
}

function toggleMenu(menu) {
  if (!menu) return;
  const willOpen = menu.classList.contains("hidden");
  closeAllMenus();
  if (willOpen) menu.classList.remove("hidden");
}

function openCreateBoardFlow() {
  closeAllMenus();
  createBoardOverlay?.classList.remove("hidden");
  createBoardModal?.classList.remove("hidden");
  visibilityDropdown?.classList.add("hidden");
}

function closeCreateBoardFlow() {
  createBoardOverlay?.classList.add("hidden");
  createBoardModal?.classList.add("hidden");
  visibilityDropdown?.classList.add("hidden");
}

function resetCreateBoardModal() {
  currentCreateBg = "bg-photo-1";
  currentVisibility = "Workspace";

  if (boardPreview) {
    boardPreview.className = "create-board-preview bg-photo-1";
  }

  if (visibilitySelected) visibilitySelected.textContent = "Workspace";

  bgButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.bg === "bg-photo-1");
  });

  visibilityOptions.forEach(opt => {
    opt.classList.toggle("active", opt.dataset.value === "Workspace");
  });

  if (boardTitleInput) {
    boardTitleInput.value = "";
    boardTitleInput.classList.remove("valid");
    boardTitleInput.classList.add("invalid");
  }

  boardTitleError?.classList.remove("hidden");
  setCreateSubmitState(false);
}

function setCreateSubmitState(enabled) {
  submitCreateBoard?.classList.toggle("disabled", !enabled);
}

function validateBoardTitle() {
  const value = boardTitleInput?.value.trim() || "";
  const valid = value.length > 0;

  if (valid) {
    boardTitleInput?.classList.remove("invalid");
    boardTitleInput?.classList.add("valid");
    boardTitleError?.classList.add("hidden");
  } else {
    boardTitleInput?.classList.remove("valid");
    boardTitleInput?.classList.add("invalid");
    boardTitleError?.classList.remove("hidden");
  }

  setCreateSubmitState(valid);
  return valid;
}

function mapCreateBgToBoardCover(bg) {
  if (bg === "bg-photo-1") return "gradient-cover-4";
  if (bg === "bg-photo-2") return "gradient-cover-3";
  if (bg === "bg-photo-3") return "gradient-cover-5";
  if (bg === "bg-photo-4") return "gradient-cover-3";
  if (bg === "color-1") return "gradient-cover-2";
  if (bg === "color-2") return "gradient-cover-2";
  if (bg === "color-3") return "gradient-cover-2";
  if (bg === "color-4") return "gradient-cover-3";
  if (bg === "color-5") return "gradient-cover-3";
  return "gradient-cover-4";
}

function mapCreateBgToBoardBg(bg) {
  return mapCreateBgToBoardCover(bg);
}

function createBoard() {
  if (!validateBoardTitle()) return;

  const newBoard = {
    id: crypto.randomUUID(),
    name: boardTitleInput.value.trim(),
    visibility: currentVisibility,
    cover: mapCreateBgToBoardCover(currentCreateBg),
    boardBg: mapCreateBgToBoardBg(currentCreateBg),
    viewedAt: Date.now(),
    lists: [
      { id: crypto.randomUUID(), title: "To Do", cards: [] },
      { id: crypto.randomUUID(), title: "Doing", cards: [] },
      { id: crypto.randomUUID(), title: "Done", cards: [] }
    ]
  };

  boards.unshift(newBoard);
  saveBoards();
  renderBoards();
  renderRecent();
  closeCreateBoardFlow();
  openBoard(newBoard.id);
}

function renderBoardColumns() {
  const board = getCurrentBoard();
  if (!board || !boardColumnsArea) return;

  if (!Array.isArray(board.lists)) {
    board.lists = [];
  }

  boardColumnsArea.innerHTML = "";

  board.lists.forEach(list => {
    const listEl = document.createElement("div");
    listEl.className = "board-list";
    listEl.dataset.listId = list.id;

    listEl.innerHTML = `
      <div class="board-list-header">
        <div class="list-title">${escapeHtml(list.title)}</div>
        <div class="list-header-actions">
          <button class="list-action-btn collapse-one-btn" title="Collapse">＋</button>
          <button class="list-menu-btn" title="Menu">⋯</button>
        </div>
      </div>

      <div class="list-content">
        <div class="cards-wrap" data-list-id="${list.id}">
          ${list.cards.map(card => `<button class="card-item">${escapeHtml(card)}</button>`).join("")}
        </div>
      </div>

      <div class="list-footer">
        <button class="add-card-btn">＋ Add a card</button>

        <div class="add-card-form hidden">
          <textarea class="add-card-textarea" placeholder="Enter a title or paste a link"></textarea>
          <div class="add-card-actions">
            <button class="confirm-add-btn">Add card</button>
            <button class="cancel-add-btn">✕</button>
          </div>
        </div>
      </div>
    `;

    const addBtn = listEl.querySelector(".add-card-btn");
    const form = listEl.querySelector(".add-card-form");
    const textarea = listEl.querySelector(".add-card-textarea");
    const confirmBtn = listEl.querySelector(".confirm-add-btn");
    const cancelBtn = listEl.querySelector(".cancel-add-btn");
    const collapseBtn = listEl.querySelector(".collapse-one-btn");

    addBtn.addEventListener("click", () => {
      form.classList.remove("hidden");
      addBtn.classList.add("hidden");
      textarea.focus();
    });

    cancelBtn.addEventListener("click", () => {
      form.classList.add("hidden");
      addBtn.classList.remove("hidden");
      textarea.value = "";
    });

    confirmBtn.addEventListener("click", () => {
      const value = textarea.value.trim();
      if (!value) return;

      const current = getCurrentBoard();
      const targetList = current.lists.find(l => l.id === list.id);
      if (!targetList.cards) targetList.cards = [];
      targetList.cards.push(value);

      saveBoards();
      renderBoardColumns();
    });

    textarea.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        confirmBtn.click();
      }
    });

    collapseBtn.addEventListener("click", () => {
      listEl.classList.toggle("collapsed");
    });

    boardColumnsArea.appendChild(listEl);
  });

  const addListTile = document.createElement("div");
  addListTile.className = "add-list-tile";
  addListTile.innerHTML = `
    <button class="add-list-btn">＋ Add another list</button>

    <div class="add-list-form hidden" style="padding:10px;">
      <input class="add-list-input" type="text" placeholder="Enter list title..." />
      <div class="add-list-actions">
        <button class="confirm-add-btn">Add list</button>
        <button class="cancel-add-btn">✕</button>
      </div>
    </div>
  `;

  const addListBtn = addListTile.querySelector(".add-list-btn");
  const addListForm = addListTile.querySelector(".add-list-form");
  const addListInput = addListTile.querySelector(".add-list-input");
  const confirmListBtn = addListTile.querySelector(".confirm-add-btn");
  const cancelListBtn = addListTile.querySelector(".cancel-add-btn");

  addListBtn.addEventListener("click", () => {
    addListBtn.classList.add("hidden");
    addListForm.classList.remove("hidden");
    addListInput.focus();
  });

  cancelListBtn.addEventListener("click", () => {
    addListBtn.classList.remove("hidden");
    addListForm.classList.add("hidden");
    addListInput.value = "";
  });

  confirmListBtn.addEventListener("click", () => {
    const value = addListInput.value.trim();
    if (!value) return;

    const current = getCurrentBoard();
    current.lists.push({
      id: crypto.randomUUID(),
      title: value,
      cards: []
    });

    saveBoards();
    renderBoardColumns();
  });

  addListInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      confirmListBtn.click();
    }
  });

  boardColumnsArea.appendChild(addListTile);

  enableDragAndDrop();
}

function enableDragAndDrop() {
  const board = getCurrentBoard();
  if (!board || typeof Sortable === "undefined") return;

  if (boardColumnsArea._sortableInstance) {
    boardColumnsArea._sortableInstance.destroy();
  }

  boardColumnsArea._sortableInstance = Sortable.create(boardColumnsArea, {
    animation: 180,
    draggable: ".board-list",
    onEnd: () => {
      const orderedIds = [...boardColumnsArea.querySelectorAll(".board-list")]
        .map(el => el.dataset.listId);

      board.lists = orderedIds
        .map(id => board.lists.find(list => list.id === id))
        .filter(Boolean);

      saveBoards();
    }
  });

  document.querySelectorAll(".cards-wrap").forEach(cardsWrap => {
    if (cardsWrap._sortableInstance) {
      cardsWrap._sortableInstance.destroy();
    }

    cardsWrap._sortableInstance = Sortable.create(cardsWrap, {
      group: "trello-cards",
      animation: 180,
      draggable: ".card-item",
      onEnd: syncCardsFromDOM
    });
  });
}

function syncCardsFromDOM() {
  const board = getCurrentBoard();
  if (!board) return;

  document.querySelectorAll(".cards-wrap").forEach(wrap => {
    const listId = wrap.dataset.listId;
    const list = board.lists.find(l => l.id === listId);
    if (!list) return;

    list.cards = [...wrap.querySelectorAll(".card-item")]
      .map(card => card.textContent.trim());
  });

  saveBoards();
}

document.querySelectorAll("[data-route]").forEach(btn => {
  btn.addEventListener("click", () => {
    const route = btn.dataset.route;
    navigate(route);
  });
});

brandHome?.addEventListener("click", () => navigate("boards"));

workspaceToggle?.addEventListener("click", () => {
  workspaceLinks?.classList.toggle("hidden");
  if (workspaceChevron && workspaceLinks) {
    workspaceChevron.textContent = workspaceLinks.classList.contains("hidden") ? "⌄" : "⌃";
  }
});

createBtn?.addEventListener("click", e => {
  e.stopPropagation();
  toggleMenu(createMenu);
});

appsToggle?.addEventListener("click", e => {
  e.stopPropagation();
  toggleMenu(appsMenu);
});

announceBtn?.addEventListener("click", e => {
  e.stopPropagation();
  toggleMenu(announceMenu);
});

notifBtn?.addEventListener("click", e => {
  e.stopPropagation();
  toggleMenu(notifMenu);
});

helpBtn?.addEventListener("click", e => {
  e.stopPropagation();
  toggleMenu(helpMenu);
});

profileBtn?.addEventListener("click", e => {
  e.stopPropagation();
  toggleMenu(profileMenu);
});

document.querySelectorAll(".popular-template-card, .jira-card, .featured-cat, .template-big-card, .template-cat").forEach(btn => {
  btn.addEventListener("click", () => navigate("templates"));
});

goTemplatesFromCreate?.addEventListener("click", () => {
  closeAllMenus();
  navigate("templates");
});

homeCreateBoardBtn?.addEventListener("click", openCreateBoardFlow);
homeCreateWorkspaceBoard?.addEventListener("click", openCreateBoardFlow);

openCreateBoardModal?.addEventListener("click", () => {
  resetCreateBoardModal();
  openCreateBoardFlow();
});

closeCreateBoardModal?.addEventListener("click", closeCreateBoardFlow);
createBoardBackBtn?.addEventListener("click", closeCreateBoardFlow);
createBoardOverlay?.addEventListener("click", closeCreateBoardFlow);

boardTitleInput?.addEventListener("input", validateBoardTitle);

bgButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentCreateBg = btn.dataset.bg;
    bgButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    if (boardPreview) {
      boardPreview.className = "create-board-preview";
      boardPreview.classList.add(currentCreateBg);
    }
  });
});

visibilityToggle?.addEventListener("click", e => {
  e.stopPropagation();
  visibilityDropdown?.classList.toggle("hidden");
});

visibilityOptions.forEach(opt => {
  opt.addEventListener("click", () => {
    currentVisibility = opt.dataset.value;
    if (visibilitySelected) visibilitySelected.textContent = currentVisibility;

    visibilityOptions.forEach(o => o.classList.remove("active"));
    opt.classList.add("active");

    visibilityDropdown?.classList.add("hidden");
  });
});

submitCreateBoard?.addEventListener("click", () => {
  if (submitCreateBoard.classList.contains("disabled")) return;
  createBoard();
});

inboxAddCardBtn?.addEventListener("click", () => {
  const current = getCurrentBoard();
  if (!current || !current.lists?.length) return;

  current.lists[0].cards.unshift("New inbox item");
  saveBoards();
  renderBoardColumns();
});

viewsToggle?.addEventListener("click", e => {
  e.stopPropagation();
  boardSideMenu?.classList.add("hidden");
  viewsMenu?.classList.toggle("hidden");
});

closeViewsMenu?.addEventListener("click", () => {
  viewsMenu?.classList.add("hidden");
});

boardMenuToggle?.addEventListener("click", e => {
  e.stopPropagation();
  viewsMenu?.classList.add("hidden");
  boardSideMenu?.classList.toggle("hidden");
});

closeBoardSideMenu?.addEventListener("click", () => {
  boardSideMenu?.classList.add("hidden");
});

collapseListsBtn?.addEventListener("click", () => {
  document.querySelectorAll(".board-list").forEach(list => {
    list.classList.toggle("collapsed");
  });
});

openUserSettingsBtn?.addEventListener("click", () => {
  closeAllMenus();
  openPersonalPanel("settings");
  navigate("user-settings");
});

renameWorkspaceBtn?.addEventListener("click", () => {
  if (!renameWorkspaceInline || !renameWorkspaceInput) return;
  renameWorkspaceInline.classList.remove("hidden");
  renameWorkspaceInput.value = workspaceData.name;
  renameWorkspaceInput.focus();
  renameWorkspaceInput.select();
});

saveWorkspaceRename?.addEventListener("click", () => {
  const value = renameWorkspaceInput?.value.trim();
  if (!value) return;

  workspaceData.name = value;
  saveWorkspaceData();
  renderWorkspaceSettingsUI();
  renderUserSettingsUI();
  renderBoards();
  renderRecent();
  renameWorkspaceInline?.classList.add("hidden");
});

cancelWorkspaceRename?.addEventListener("click", () => {
  renameWorkspaceInline?.classList.add("hidden");
});

renameWorkspaceInput?.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    saveWorkspaceRename?.click();
  }

  if (e.key === "Escape") {
    renameWorkspaceInline?.classList.add("hidden");
  }
});

workspaceAiToggle?.addEventListener("click", () => {
  workspaceData.aiEnabled = !workspaceData.aiEnabled;
  saveWorkspaceData();
  renderWorkspaceSettingsUI();
});

emailFrequencyInputs.forEach(input => {
  input.addEventListener("change", () => {
    userSettingsData.emailFrequency = input.value;
    saveUserSettingsData();
  });
});

notifPrefInputs.forEach(input => {
  input.addEventListener("change", () => {
    userSettingsData.notifPrefs[input.value] = input.checked;
    saveUserSettingsData();
    renderUserSettingsUI();
  });
});

notifSelectAll?.addEventListener("change", () => {
  notifPrefInputs.forEach(input => {
    input.checked = notifSelectAll.checked;
    userSettingsData.notifPrefs[input.value] = notifSelectAll.checked;
  });
  saveUserSettingsData();
  renderUserSettingsUI();
});

colorblindToggle?.addEventListener("click", () => {
  userSettingsData.colorblindMode = !userSettingsData.colorblindMode;
  saveUserSettingsData();
  renderUserSettingsUI();
});

keyboardToggle?.addEventListener("click", () => {
  userSettingsData.keyboardShortcuts = !userSettingsData.keyboardShortcuts;
  saveUserSettingsData();
  renderUserSettingsUI();
});

disableSuggestionsBtn?.addEventListener("click", () => {
  userSettingsData.suggestionsDisabled = !userSettingsData.suggestionsDisabled;
  saveUserSettingsData();
  renderUserSettingsUI();
});

globalSearch?.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;

  const term = globalSearch.value.trim().toLowerCase();

  if (!term) {
    navigate("boards");
    return;
  }

  const matchBoard = boards.find(b => b.name.toLowerCase().includes(term));

  if (
    term.includes("template") ||
    term.includes("jira") ||
    term.includes("business") ||
    term.includes("design")
  ) {
    navigate("templates");
    return;
  }

  if (term.includes("home")) {
    navigate("home");
    return;
  }

  if (matchBoard) {
    openBoard(matchBoard.id);
    return;
  }

  navigate("boards");
});

document.addEventListener("click", e => {
  const insideCreate = createMenu?.contains(e.target) || createBtn?.contains(e.target);
  const insideApps = appsMenu?.contains(e.target) || appsToggle?.contains(e.target);
  const insideAnn = announceMenu?.contains(e.target) || announceBtn?.contains(e.target);
  const insideNotif = notifMenu?.contains(e.target) || notifBtn?.contains(e.target);
  const insideHelp = helpMenu?.contains(e.target) || helpBtn?.contains(e.target);
  const insideProfile = profileMenu?.contains(e.target) || profileBtn?.contains(e.target);
  const insideVisibility = visibilityDropdown?.contains(e.target) || visibilityToggle?.contains(e.target);
  const insideViews = viewsMenu?.contains(e.target) || viewsToggle?.contains(e.target);
  const insideBoardMenu = boardSideMenu?.contains(e.target) || boardMenuToggle?.contains(e.target);

  if (!insideCreate) createMenu?.classList.add("hidden");
  if (!insideApps) appsMenu?.classList.add("hidden");
  if (!insideAnn) announceMenu?.classList.add("hidden");
  if (!insideNotif) notifMenu?.classList.add("hidden");
  if (!insideHelp) helpMenu?.classList.add("hidden");
  if (!insideProfile) profileMenu?.classList.add("hidden");
  if (!insideVisibility) visibilityDropdown?.classList.add("hidden");
  if (!insideViews) viewsMenu?.classList.add("hidden");
  if (!insideBoardMenu) boardSideMenu?.classList.add("hidden");
});

renderBoards();
renderRecent();
renderWorkspaceSettingsUI();
renderUserSettingsUI();
navigate("boards");
workspaceLinks?.classList.add("hidden");
resetCreateBoardModal();

const workspaceBoardsSearch = document.getElementById("workspaceBoardsSearch");

workspaceBoardsSearch?.addEventListener("input", renderBoards);

document.querySelectorAll(".workspace-page-close").forEach(btn => {
  btn.addEventListener("click", () => navigate("boards"));
});

function syncWorkspacePageNames() {
  const name = workspaceData.name || "Área de trabalho do Trello";
  const initial = getWorkspaceInitial(name);

  const cardsWorkspaceName = document.getElementById("cardsWorkspaceName");
  const cardsWorkspaceAvatar = document.getElementById("cardsWorkspaceAvatar");

  if (cardsWorkspaceName) cardsWorkspaceName.textContent = name;
  if (cardsWorkspaceAvatar) cardsWorkspaceAvatar.textContent = initial;
}

syncWorkspacePageNames();

document.querySelectorAll(".settings-side-link, .workspace-page-link").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".settings-side-link, .workspace-page-link").forEach(b => {
      if (!b.dataset.route && !b.id) b.classList.remove("active");
    });

    if (!btn.dataset.route && !btn.id) {
      btn.classList.add("active");
    }
  });
});

const personalPageButtons = document.querySelectorAll("[data-personal-page]");
const personalPanels = {
  profile: document.getElementById("personal-profile-panel"),
  activity: document.getElementById("personal-activity-panel"),
  cards: document.getElementById("personal-cards-panel"),
  settings: document.getElementById("personal-settings-panel"),
  labs: document.getElementById("personal-labs-panel")
};

let currentPersonalPage = "cards";

function openPersonalPanel(panelName = "cards") {
  currentPersonalPage = panelName;

  personalPageButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.personalPage === panelName);
  });

  Object.entries(personalPanels).forEach(([key, panel]) => {
    if (!panel) return;
    panel.classList.toggle("active", key === panelName);
    panel.classList.toggle("hidden", key !== panelName);
  });

  if (panelName === "settings") {
    renderPersonalSettingsUI();
  }
}

personalPageButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    openPersonalPanel(btn.dataset.personalPage);
  });
});

document.querySelectorAll("[data-settings-panel]").forEach(btn => {
  btn.addEventListener("click", () => {
    const panel = btn.dataset.settingsPanel;

    if (
      panel === "profile" ||
      panel === "activity" ||
      panel === "cards" ||
      panel === "user-settings" ||
      panel === "labs"
    ) {
      const map = {
        profile: "profile",
        activity: "activity",
        cards: "cards",
        "user-settings": "settings",
        labs: "labs"
      };

      openPersonalPanel(map[panel]);
      navigate("user-settings");
      return;
    }

    if (panel === "workspace-settings") {
      navigate("workspace-settings");
    }
  });
});

const emailFrequencyInputsUser = document.querySelectorAll('input[name="emailFrequencyUser"]');
const notifSelectAllUser = document.getElementById("notifSelectAllUser");
const notifPrefInputsUser = document.querySelectorAll(".notif-pref-user");

const colorblindToggleUser = document.getElementById("colorblindModeToggleUser");
const keyboardToggleUser = document.getElementById("keyboardShortcutsToggleUser");
const disableSuggestionsBtnUser = document.getElementById("disableSuggestionsBtnUser");

emailFrequencyInputsUser.forEach(input => {
  input.addEventListener("change", () => {
    userSettingsData.emailFrequency = input.value;
    saveUserSettingsData();
  });
});

notifPrefInputsUser.forEach(input => {
  input.addEventListener("change", () => {
    userSettingsData.notifPrefs[input.value] = input.checked;
    saveUserSettingsData();
    renderUserSettingsUI();
  });
});

notifSelectAllUser?.addEventListener("change", () => {
  notifPrefInputsUser.forEach(input => {
    input.checked = notifSelectAllUser.checked;
    userSettingsData.notifPrefs[input.value] = notifSelectAllUser.checked;
  });
  saveUserSettingsData();
  renderUserSettingsUI();
});

colorblindToggleUser?.addEventListener("change", () => {
  userSettingsData.colorblindMode = colorblindToggleUser.checked;
  saveUserSettingsData();
  renderUserSettingsUI();
});

keyboardToggleUser?.addEventListener("change", () => {
  userSettingsData.keyboardShortcuts = keyboardToggleUser.checked;
  saveUserSettingsData();
  renderUserSettingsUI();
});

disableSuggestionsBtnUser?.addEventListener("click", () => {
  userSettingsData.suggestionsDisabled = !userSettingsData.suggestionsDisabled;
  saveUserSettingsData();
  renderUserSettingsUI();
});

initLoginScreen();