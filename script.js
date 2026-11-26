const STORAGE_KEY = 'vexa_arcade_state_v1';

const GAME_META = {
  serpent: {
    id: 'serpent',
    name: 'O‘rmon Iloni',
    cat: 'Arkada',
    mode: 'canvas',
    extraLabel: 'Uzunlik',
    hint: 'WASD yoki Strelkalar bilan ilonni boshqaring',
    desc: 'Qadimiy tosh maydonda binafsha energiya sharlarini yig‘ib ilonni uzaytiring. Devorga yoki o‘zingizga urilmang.',
    tip: 'Har 5 ta shardan keyin paydo bo‘ladigan qumrang kristall qo‘shimcha 120 ball beradi.',
    controls: 'WASD / Strelkalar · P Pauza · R Qayta · M Ovoz',
  },
  breaker: {
    id: 'breaker',
    name: 'Koinot To‘lqini',
    cat: 'Arkada',
    mode: 'canvas',
    extraLabel: 'Jonlar',
    hint: 'Sichqoncha yoki Strelkalar bilan platformani siljiting',
    desc: 'Plazma sharini qaytarib barcha qumrang va binafsha bloklarni parchalang. Kengaytiruvchi bonuslarni tutib oling.',
    tip: 'Platforma chetiga tushgan zarba sharni o‘tkir burchakda yuqori qatorlarga yo‘naltiradi.',
    controls: 'Sichqoncha / A-D / Strelkalar · P Pauza · R Qayta',
  },
  memory: {
    id: 'memory',
    name: 'Xotira Matritsasi',
    cat: 'Xotira',
    mode: 'board',
    extraLabel: 'Juftliklar',
    hint: 'Bir xil geometrik belgilarni ketma-ket toping',
    desc: 'Sakkiz juft maxsus belgini eng kam urinishda oching. Ketma-ket topilgan juftliklar kombo ballini oshiradi.',
    tip: 'Xato qilmasdan ketma-ket juftlik topsangiz, har bir juftlik uchun kombo bonusi ortadi.',
    controls: 'Sichqoncha yoki teginish · R Qayta · M Ovoz',
  },
  vault2048: {
    id: 'vault2048',
    name: '2048 Kristallari',
    cat: 'Mantiq',
    mode: 'board',
    extraLabel: 'Eng katta',
    hint: 'Bir xil sonli bloklarni siljitib birlashtiring',
    desc: 'Strelkalar yoki WASD orqali barcha bloklarni siljiting. Bir xil qiymatli bloklar qo‘shilib 2048 ga yaqinlashadi.',
    tip: 'Eng katta sonni bitta burchakda ushlab turing va U tugmasi bilan xato qadamni ortga qaytaring.',
    controls: 'WASD / Strelkalar · U Orqaga qaytish · R Qayta',
  },
  reflex: {
    id: 'reflex',
    name: 'Chaqmoq Refleks',
    cat: 'Tezkorlik',
    mode: 'board',
    extraLabel: 'Vaqt',
    hint: 'Faqat binafsha nishonlarni bosing, qumrang qopqondan qoching',
    desc: '30 soniya ichida yonayotgan binafsha nishonlarni maksimal tezlikda bosing. Qumrang qopqon ballni kamaytiradi.',
    tip: 'Qanchalik tez bossangiz shuncha yuqori millisoniya bonusi olasiz; qumrang qopqonni bosmang.',
    controls: 'Sichqoncha yoki teginish · R Qayta · M Ovoz',
  },
  dodge: {
    id: 'dodge',
    name: 'Kanyon Parvozi',
    cat: 'Tezkorlik',
    mode: 'canvas',
    extraLabel: 'Jonlar',
    hint: 'WASD / Strelkalar — uchish · Space — tezlanish',
    desc: 'Ta’qibchi, chiziqli hujumchi va aylanma dronlardan qochib binafsha kristallarni yig‘ing. Space tugmasi tezlanish beradi.',
    tip: 'Space tezlanishi vaqtida qisqa muddatga himoyalanasiz — dronlar halqasidan chiqish uchun ishlating.',
    controls: 'WASD / Strelkalar · Space Tezlanish · P Pauza · R Qayta',
  },
};

const CRAFT_CAPTIONS = [
  { label: 'VEXA ARENA · 60 FPS', title: 'Aniq fizika va silliq kadrlar oqimi' },
  { label: 'WEB AUDIO SINTEZI', title: 'Har bir zarba va kombo uchun jonli ohang' },
  { label: 'UNIVERSAL BOSHQARUV', title: 'Klaviatura, sichqoncha va mobil ekran tugmalari' },
];

const SPOTLIGHT_DATA = {
  serpent: {
    num: '01',
    tagline: 'KLASSIK RITM VA ANIQ BURILISH',
    engine: '60 FPS CANVAS',
    speed: 78,
    diff: 68,
    combo: 82,
  },
  breaker: {
    num: '02',
    tagline: 'PLAZMA ZARBALARI VA DINAMIK FIZIKA',
    engine: '60 FPS CANVAS',
    speed: 86,
    diff: 80,
    combo: 91,
  },
  memory: {
    num: '03',
    tagline: 'DIQQAT VA TEZ XOTIRA SINOVI',
    engine: 'TAKTIL MATRITSA',
    speed: 62,
    diff: 54,
    combo: 88,
  },
  vault2048: {
    num: '04',
    tagline: 'CHUQUR STRATEGIYA VA HISOB-KITOB',
    engine: 'MANTIQ MAYDONI',
    speed: 66,
    diff: 85,
    combo: 94,
  },
  reflex: {
    num: '05',
    tagline: 'MILLISONIYA TEZLIGIDAGI JAVOB',
    engine: 'OPTIK REAKSIYA',
    speed: 92,
    diff: 74,
    combo: 90,
  },
  dodge: {
    num: '06',
    tagline: 'ENG KESKIN REAKSIYA SINOVI',
    engine: '60 FPS CANVAS',
    speed: 95,
    diff: 90,
    combo: 88,
  },
};

const DEFAULT_LEADERBOARD = [
  { name: 'Sardor_VEX', game: 'dodge', score: 2180, isUser: false },
  { name: 'Madina_99', game: 'vault2048', score: 1940, isUser: false },
  { name: 'Azizbek', game: 'breaker', score: 1720, isUser: false },
  { name: 'Dilnoza_M', game: 'serpent', score: 1490, isUser: false },
  { name: 'Temur_PRO', game: 'reflex', score: 1260, isUser: false },
  { name: 'Nilufar', game: 'memory', score: 1080, isUser: false },
];

const MEMORY_ICONS = [
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><polygon points="24,6 42,38 6,38" stroke-linejoin="round"/><circle cx="24" cy="27" r="4"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><rect x="10" y="10" width="28" height="28" rx="4" transform="rotate(45 24 24)"/><circle cx="24" cy="24" r="5"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="24" cy="24" r="16"/><path d="M24 8V40M8 24H40"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M24 6L29 19L42 24L29 29L24 42L19 29L6 24L19 19L24 6Z" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M10 34L19 16L27 28L33 18L40 34" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="39" x2="40" y2="39" stroke-linecap="round"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><polygon points="24,6 40,15 40,33 24,42 8,33 8,15" stroke-linejoin="round"/><polygon points="24,15 32,20 32,28 24,33 16,28 16,20" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M26 6L12 27H24L22 42L36 21H24L26 6Z" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="7"/><path d="M24 4V9M24 39V44M4 24H9M39 24H44" stroke-linecap="round"/></svg>',
];

class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, duration = 0.09, type = 'triangle', volume = 0.08, slideTo = null) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    const jitter = 1 + (Math.random() - 0.5) * 0.06;
    osc.frequency.setValueAtTime(freq * jitter, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  pickup() {
    this.tone(540, 0.09, 'triangle', 0.09, 860);
  }

  hit() {
    this.tone(240, 0.08, 'sine', 0.1, 140);
  }

  combo(level = 1) {
    const base = 420 + Math.min(level, 8) * 55;
    this.tone(base, 0.11, 'triangle', 0.09, base * 1.25);
  }

  dash() {
    this.tone(360, 0.12, 'sawtooth', 0.05, 720);
  }

  hurt() {
    this.tone(175, 0.2, 'sawtooth', 0.11, 70);
  }

  win() {
    [523, 659, 784, 1046].forEach((f, idx) => {
      setTimeout(() => this.tone(f, 0.16, 'triangle', 0.09), idx * 75);
    });
  }
}

const sfx = new SoundEngine();

function loadStoredState() {
  const fallback = {
    bests: { serpent: 0, breaker: 0, memory: 0, vault2048: 0, reflex: 0, dodge: 0 },
    playedGames: [],
    completedCount: 0,
    registered: false,
    userEntries: [],
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      bests: { ...fallback.bests, ...(parsed.bests || {}) },
      playedGames: Array.isArray(parsed.playedGames) ? parsed.playedGames : [],
      completedCount: Number(parsed.completedCount) || 0,
      registered: Boolean(parsed.registered),
      userEntries: Array.isArray(parsed.userEntries) ? parsed.userEntries : [],
    };
  } catch {
    return fallback;
  }
}

const appState = loadStoredState();

function saveStoredState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
  }
}

const dom = {
  scrollRail: document.getElementById('scroll-rail'),
  vexaCursor: document.getElementById('vexa-cursor'),
  vcRing: document.querySelector('.vc-ring'),
  vcDot: document.querySelector('.vc-dot'),
  vcLabel: document.getElementById('vc-label'),
  introCurtain: document.getElementById('intro-curtain'),
  introFill: document.getElementById('intro-word-fill'),
  introBar: document.getElementById('intro-bar'),
  introPct: document.getElementById('intro-pct'),
  introSkip: document.getElementById('intro-skip'),
  header: document.getElementById('site-header'),
  nav: document.getElementById('primary-nav'),
  mobileBtn: document.getElementById('mobile-menu-btn'),
  heroRunway: document.getElementById('hero'),
  heroBgImg: document.getElementById('hero-bg-img'),
  heroScrim: document.getElementById('hero-depth-scrim'),
  heroTypeLayer: document.getElementById('hero-type-layer'),
  heroLetters: Array.from(document.querySelectorAll('.hero-letter')),
  heroPlayerWrap: document.getElementById('hero-player-wrap'),
  heroCornerLeft: document.getElementById('hero-corner-left'),
  heroCornerRight: document.getElementById('hero-corner-right'),
  gameSearch: document.getElementById('game-search'),
  gameSort: document.getElementById('game-sort'),
  filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
  gamesGrid: document.getElementById('games-grid'),
  gameCards: Array.from(document.querySelectorAll('.game-card')),
  gamesEmpty: document.getElementById('games-empty'),
  spotlightSection: document.getElementById('spotlight'),
  spLetters: Array.from(document.querySelectorAll('.sp-letter')),
  spIndexReadout: document.getElementById('sp-index-readout'),
  btnSpinGame: document.getElementById('btn-spin-game'),
  spotlightStage: document.getElementById('spotlight-stage'),
  spPosterCard: document.querySelector('.sp-poster-card'),
  spBigNum: document.getElementById('sp-big-num'),
  spImgs: Array.from(document.querySelectorAll('.sp-img')),
  spCatLabel: document.getElementById('sp-cat-label'),
  spModeLabel: document.getElementById('sp-mode-label'),
  spTagline: document.getElementById('sp-tagline'),
  spTitle: document.getElementById('sp-title'),
  spDesc: document.getElementById('sp-desc'),
  spStatSpeed: document.getElementById('sp-stat-speed'),
  spStatSpeedVal: document.getElementById('sp-stat-speed-val'),
  spStatDiff: document.getElementById('sp-stat-diff'),
  spStatDiffVal: document.getElementById('sp-stat-diff-val'),
  spStatCombo: document.getElementById('sp-stat-combo'),
  spStatComboVal: document.getElementById('sp-stat-combo-val'),
  spLaunchBtn: document.getElementById('sp-launch-btn'),
  spRulesBtn: document.getElementById('sp-rules-btn'),
  spReelBtns: Array.from(document.querySelectorAll('.sp-reel-btn')),
  dockBtns: Array.from(document.querySelectorAll('.dock-btn')),
  arenaShell: document.getElementById('arena-shell'),
  hudName: document.getElementById('hud-game-name'),
  hudHint: document.getElementById('hud-game-hint'),
  hudScore: document.getElementById('hud-score'),
  hudBest: document.getElementById('hud-best'),
  hudExtraLabel: document.getElementById('hud-extra-label'),
  hudExtraVal: document.getElementById('hud-extra-val'),
  btnSound: document.getElementById('btn-sound'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  btnPause: document.getElementById('btn-pause'),
  btnRestart: document.getElementById('btn-restart'),
  btnUndo: document.getElementById('btn-undo'),
  canvas: document.getElementById('game-canvas'),
  board: document.getElementById('game-board'),
  overlay: document.getElementById('stage-overlay'),
  overlayKicker: document.getElementById('overlay-kicker'),
  overlayTitle: document.getElementById('overlay-title'),
  overlayDesc: document.getElementById('overlay-desc'),
  overlayStats: document.getElementById('overlay-stats'),
  osScore: document.getElementById('os-score'),
  osBest: document.getElementById('os-best'),
  osExtraLbl: document.getElementById('os-extra-lbl'),
  osExtraVal: document.getElementById('os-extra-val'),
  btnStagePrimary: document.getElementById('btn-stage-primary'),
  btnStageSecondary: document.getElementById('btn-stage-secondary'),
  overlayControls: document.getElementById('overlay-controls'),
  touchDeck: document.getElementById('touch-deck'),
  btnDashTouch: document.getElementById('btn-dash-touch'),
  railGameTitle: document.getElementById('rail-game-title'),
  railGameTip: document.getElementById('rail-game-tip'),
  railPlayedCount: document.getElementById('rail-played-count'),
  railAchCount: document.getElementById('rail-ach-count'),
  railTotalScore: document.getElementById('rail-total-score'),
  craftFrame: document.getElementById('craft-frame'),
  craftTabs: Array.from(document.querySelectorAll('.craft-tab')),
  craftSlides: Array.from(document.querySelectorAll('.craft-slide')),
  craftCapLabel: document.getElementById('craft-cap-label'),
  craftCapTitle: document.getElementById('craft-cap-title'),
  podiumStrip: document.getElementById('podium-strip'),
  boardTabs: Array.from(document.querySelectorAll('.bp-tab')),
  leaderboardBody: document.getElementById('leaderboard-body'),
  totalUserScore: document.getElementById('total-user-score'),
  achProgressText: document.getElementById('ach-progress-text'),
  achBarFill: document.getElementById('ach-bar-fill'),
  cupForm: document.getElementById('cup-form'),
  playerNick: document.getElementById('player-nick'),
  playerFav: document.getElementById('player-fav'),
  cupFeedback: document.getElementById('cup-feedback'),
  closingDriftWord: document.getElementById('closing-drift-word'),
  footerMonument: document.getElementById('footer-monument'),
  rulesDialog: document.getElementById('rules-dialog'),
  rdCat: document.getElementById('rd-cat'),
  rdTitle: document.getElementById('rd-title'),
  rdBody: document.getElementById('rd-body'),
  rdControls: document.getElementById('rd-controls'),
  rdPlay: document.getElementById('rd-play'),
  rdClose: document.getElementById('rd-close'),
  rdCancel: document.getElementById('rd-cancel'),
};

const ctx = dom.canvas.getContext('2d');
const CANVAS_W = 960;
const CANVAS_H = 540;

const PARTICLE_POOL_SIZE = 140;
const particles = Array.from({ length: PARTICLE_POOL_SIZE }, () => ({
  active: false,
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  life: 0,
  maxLife: 1,
  size: 4,
  color: '#8B5CF6',
}));
let particleCursor = 0;

function resetParticles() {
  for (let i = 0; i < PARTICLE_POOL_SIZE; i += 1) {
    particles[i].active = false;
  }
}

function spawnParticles(x, y, count, color, speed = 170) {
  for (let i = 0; i < count; i += 1) {
    const p = particles[particleCursor];
    particleCursor = (particleCursor + 1) % PARTICLE_POOL_SIZE;
    const angle = Math.random() * Math.PI * 2;
    const mag = speed * (0.35 + Math.random() * 0.85);
    p.active = true;
    p.x = x;
    p.y = y;
    p.vx = Math.cos(angle) * mag;
    p.vy = Math.sin(angle) * mag;
    p.maxLife = 0.28 + Math.random() * 0.34;
    p.life = p.maxLife;
    p.size = 2.5 + Math.random() * 4.5;
    p.color = color;
  }
}

function updateAndDrawParticles(dt) {
  for (let i = 0; i < PARTICLE_POOL_SIZE; i += 1) {
    const p = particles[i];
    if (!p.active) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.active = false;
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy *= 0.94;
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

const arena = {
  activeId: 'serpent',
  state: 'title',
  score: 0,
  hitstop: 0,
  trauma: 0,
  rafId: null,
  lastTime: 0,
  keysHeld: new Set(),
  pointerX: CANVAS_W / 2,
  reflexTimer: null,
  reflexSpawnTimer: null,
  serpent: null,
  breaker: null,
  memory: null,
  vault: null,
  reflex: null,
  dodge: null,
};

let rulesGameId = 'serpent';
let currentBoardFilter = 'all';

function setBodyState(next) {
  arena.state = next;
  document.body.dataset.state = next;
}

function formatNum(n) {
  return Math.round(n).toLocaleString('uz-UZ');
}

function updateBestScoresUI() {
  Object.keys(GAME_META).forEach((id) => {
    const el = document.querySelector(`[data-best-card="${id}"]`);
    if (el) el.textContent = formatNum(appState.bests[id] || 0);
  });
  const total = Object.values(appState.bests).reduce((acc, v) => acc + (Number(v) || 0), 0);
  dom.totalUserScore.textContent = formatNum(total);
  if (dom.railTotalScore) dom.railTotalScore.textContent = formatNum(total);
  if (dom.railPlayedCount) dom.railPlayedCount.textContent = `${appState.playedGames.length} / 6`;
  if (GAME_META[arena.activeId]) {
    dom.hudBest.textContent = formatNum(appState.bests[arena.activeId] || 0);
  }
  updateAchievementsUI();
}

function recordScore(gameId, score, completed = false) {
  const rounded = Math.max(0, Math.round(score));
  if (rounded > (appState.bests[gameId] || 0)) {
    appState.bests[gameId] = rounded;
  }
  if (!appState.playedGames.includes(gameId)) {
    appState.playedGames.push(gameId);
  }
  if (completed) {
    appState.completedCount += 1;
  }
  saveStoredState();
  updateBestScoresUI();
  renderLeaderboard();
}

function updateAchievementsUI() {
  const maxSingle = Math.max(...Object.values(appState.bests));
  const statusMap = {
    first: appState.completedCount >= 1,
    score500: maxSingle >= 400,
    explorer: appState.playedGames.length >= 3,
    registered: appState.registered,
  };
  let unlockedCount = 0;
  Object.entries(statusMap).forEach(([key, unlocked]) => {
    if (unlocked) unlockedCount += 1;
    const item = document.querySelector(`[data-ach="${key}"]`);
    const badge = document.querySelector(`[data-ach-state="${key}"]`);
    if (item) item.classList.toggle('is-unlocked', unlocked);
    if (badge) badge.textContent = unlocked ? 'Ochildi' : 'Yopiq';
  });
  if (dom.achProgressText) dom.achProgressText.textContent = `${unlockedCount} / 4`;
  if (dom.railAchCount) dom.railAchCount.textContent = `${unlockedCount} / 4`;
  if (dom.achBarFill) dom.achBarFill.style.transform = `scaleX(${unlockedCount / 4})`;
}

function renderLeaderboard() {
  const rows = [...DEFAULT_LEADERBOARD, ...appState.userEntries];
  const filtered = currentBoardFilter === 'all'
    ? rows
    : rows.filter((r) => r.game === currentBoardFilter);
  const sorted = filtered.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)).slice(0, 8);

  if (dom.podiumStrip) {
    const topThree = sorted.slice(0, 3);
    dom.podiumStrip.innerHTML = topThree
      .map((entry, idx) => {
        const gameName = GAME_META[entry.game] ? GAME_META[entry.game].name : entry.game;
        const firstCls = idx === 0 ? ' is-first' : '';
        return `<article class="podium-card${firstCls}"><div class="pc-left"><span class="pc-rank">0${idx + 1}</span><div class="pc-info"><strong>${escapeHtml(entry.name)}</strong><span>${escapeHtml(gameName)}</span></div></div><span class="pc-score">${formatNum(entry.score)}</span></article>`;
      })
      .join('');
  }

  dom.leaderboardBody.innerHTML = sorted
    .map((entry, idx) => {
      const gameName = GAME_META[entry.game] ? GAME_META[entry.game].name : entry.game;
      const cls = entry.isUser ? ' class="is-you"' : '';
      return `<tr${cls}><td>${String(idx + 1).padStart(2, '0')}</td><td>${escapeHtml(entry.name)}</td><td>${escapeHtml(gameName)}</td><td class="num-col">${formatNum(entry.score)}</td></tr>`;
    })
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function setHud(score, extraVal) {
  arena.score = Math.round(score);
  dom.hudScore.textContent = formatNum(arena.score);
  const liveBest = Math.max(appState.bests[arena.activeId] || 0, arena.score);
  dom.hudBest.textContent = formatNum(liveBest);
  if (extraVal !== undefined) {
    dom.hudExtraVal.textContent = String(extraVal);
  }
}

function showOverlay({ kicker, title, desc, primaryLabel, secondaryLabel = '', showStats = false, extraLbl = '', extraVal = '' }) {
  dom.overlayKicker.textContent = kicker;
  dom.overlayTitle.textContent = title;
  dom.overlayDesc.textContent = desc;
  dom.btnStagePrimary.textContent = primaryLabel;
  if (secondaryLabel) {
    dom.btnStageSecondary.hidden = false;
    dom.btnStageSecondary.textContent = secondaryLabel;
  } else {
    dom.btnStageSecondary.hidden = true;
  }
  dom.overlayStats.hidden = !showStats;
  if (showStats) {
    dom.osScore.textContent = formatNum(arena.score);
    dom.osBest.textContent = formatNum(Math.max(appState.bests[arena.activeId] || 0, arena.score));
    dom.osExtraLbl.textContent = extraLbl;
    dom.osExtraVal.textContent = String(extraVal);
  }
  dom.overlayControls.textContent = GAME_META[arena.activeId].controls;
  dom.overlay.classList.remove('is-hidden');
}

function hideOverlay() {
  dom.overlay.classList.add('is-hidden');
}

function stopTimersAndLoop() {
  if (arena.rafId) {
    cancelAnimationFrame(arena.rafId);
    arena.rafId = null;
  }
  if (arena.reflexTimer) {
    clearInterval(arena.reflexTimer);
    arena.reflexTimer = null;
  }
  if (arena.reflexSpawnTimer) {
    clearTimeout(arena.reflexSpawnTimer);
    arena.reflexSpawnTimer = null;
  }
}

function selectGame(gameId, autoStart = false) {
  if (!GAME_META[gameId]) return;
  stopTimersAndLoop();
  arena.keysHeld.clear();
  arena.hitstop = 0;
  arena.trauma = 0;
  resetParticles();
  arena.activeId = gameId;

  const meta = GAME_META[gameId];
  dom.dockBtns.forEach((btn) => {
    const active = btn.dataset.selectGame === gameId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  dom.hudName.textContent = meta.name;
  dom.hudHint.textContent = meta.hint;
  dom.hudExtraLabel.textContent = meta.extraLabel;
  dom.hudBest.textContent = formatNum(appState.bests[gameId] || 0);
  if (dom.railGameTitle) dom.railGameTitle.textContent = meta.name;
  if (dom.railGameTip) dom.railGameTip.textContent = meta.tip;
  dom.btnUndo.hidden = gameId !== 'vault2048';
  dom.btnDashTouch.hidden = gameId !== 'dodge';
  dom.touchDeck.hidden = gameId === 'memory' || gameId === 'reflex';

  if (meta.mode === 'canvas') {
    dom.canvas.hidden = false;
    dom.board.hidden = true;
  } else {
    dom.canvas.hidden = true;
    dom.board.hidden = false;
  }

  prepareGamePreview(gameId);
  setBodyState('title');
  showOverlay({
    kicker: `TAYYOR · ${meta.cat.toUpperCase()}`,
    title: meta.name,
    desc: meta.desc,
    primaryLabel: 'O‘yinni boshlash',
  });

  if (autoStart) {
    startCurrentGame();
  }
}

function prepareGamePreview(gameId) {
  if (gameId === 'serpent') {
    initSerpentState();
    renderSerpent();
  } else if (gameId === 'breaker') {
    initBreakerState();
    renderBreaker();
  } else if (gameId === 'dodge') {
    initDodgeState();
    renderDodge();
  } else if (gameId === 'memory') {
    initMemoryGame();
  } else if (gameId === 'vault2048') {
    initVaultGame();
  } else if (gameId === 'reflex') {
    initReflexBoard();
  }
}

function startCurrentGame() {
  if (document.activeElement && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  stopTimersAndLoop();
  arena.keysHeld.clear();
  arena.hitstop = 0;
  arena.trauma = 0;
  resetParticles();
  hideOverlay();
  setBodyState('playing');
  sfx.pickup();

  if (!appState.playedGames.includes(arena.activeId)) {
    appState.playedGames.push(arena.activeId);
    saveStoredState();
    updateAchievementsUI();
  }

  const id = arena.activeId;
  if (id === 'serpent') {
    initSerpentState();
    startCanvasLoop();
  } else if (id === 'breaker') {
    initBreakerState();
    startCanvasLoop();
  } else if (id === 'dodge') {
    initDodgeState();
    startCanvasLoop();
  } else if (id === 'memory') {
    initMemoryGame();
  } else if (id === 'vault2048') {
    initVaultGame();
  } else if (id === 'reflex') {
    startReflexRound();
  }
}

function pauseCurrentGame() {
  if (arena.state !== 'playing') return;
  stopTimersAndLoop();
  arena.keysHeld.clear();
  setBodyState('paused');
  showOverlay({
    kicker: 'PAUZA',
    title: GAME_META[arena.activeId].name,
    desc: 'O‘yin vaqtincha to‘xtatildi. Istagan paytda davom ettirishingiz mumkin.',
    primaryLabel: 'Davom ettirish',
    secondaryLabel: 'Qayta boshlash',
    showStats: true,
    extraLbl: GAME_META[arena.activeId].extraLabel,
    extraVal: dom.hudExtraVal.textContent,
  });
}

function resumeCurrentGame() {
  if (arena.state !== 'paused') return;
  hideOverlay();
  setBodyState('playing');
  if (GAME_META[arena.activeId].mode === 'canvas') {
    startCanvasLoop();
  } else if (arena.activeId === 'reflex') {
    resumeReflexTimers();
  }
}

function finishGame(victory, extraLbl, extraVal, subtitle) {
  stopTimersAndLoop();
  arena.keysHeld.clear();
  recordScore(arena.activeId, arena.score, true);
  setBodyState('gameover');
  if (victory) {
    sfx.win();
  } else {
    sfx.hurt();
  }
  showOverlay({
    kicker: victory ? 'G‘ALABA' : 'O‘YIN YAKUNLANDI',
    title: victory ? 'Ajoyib natija!' : GAME_META[arena.activeId].name,
    desc: subtitle,
    primaryLabel: 'Qayta o‘ynash',
    showStats: true,
    extraLbl,
    extraVal,
  });
}

function initSerpentState() {
  const cols = 24;
  const rows = 14;
  const start = [
    { x: 9, y: 7 },
    { x: 8, y: 7 },
    { x: 7, y: 7 },
  ];
  arena.serpent = {
    cols,
    rows,
    segments: start,
    dir: 'right',
    nextDir: 'right',
    food: { x: 16, y: 7 },
    bonus: null,
    timer: 0,
    stepDelay: 0.145,
    pulse: 0,
  };
  setHud(0, start.length);
}

function spawnSerpentFood(s) {
  for (let tries = 0; tries < 200; tries += 1) {
    const x = Math.floor(Math.random() * s.cols);
    const y = Math.floor(Math.random() * s.rows);
    const occupied = s.segments.some((seg) => seg.x === x && seg.y === y);
    if (!occupied) {
      s.food = { x, y };
      return;
    }
  }
}

function updateSerpent(dt) {
  const s = arena.serpent;
  s.pulse += dt * 4.2;
  s.timer += dt;
  if (s.timer < s.stepDelay) return;
  s.timer -= s.stepDelay;
  s.dir = s.nextDir;

  const head = s.segments[0];
  const delta = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  }[s.dir];
  const nx = head.x + delta.x;
  const ny = head.y + delta.y;

  if (nx < 0 || nx >= s.cols || ny < 0 || ny >= s.rows) {
    arena.trauma = 0.65;
    finishGame(false, 'Uzunlik', s.segments.length, 'Ilon maydon chegarasiga urildi. Yana bir bor urinib ko‘ring!');
    return;
  }

  const ateFood = nx === s.food.x && ny === s.food.y;
  const ateBonus = s.bonus && nx === s.bonus.x && ny === s.bonus.y;
  const bodyCheck = ateFood ? s.segments : s.segments.slice(0, -1);
  if (bodyCheck.some((seg) => seg.x === nx && seg.y === ny)) {
    arena.trauma = 0.65;
    finishGame(false, 'Uzunlik', s.segments.length, 'Ilon o‘z tanasiga to‘qnashdi. Yangi rekord sari qaytadan boshlang!');
    return;
  }

  s.segments.unshift({ x: nx, y: ny });
  if (!ateFood) {
    s.segments.pop();
  }

  const cell = 36;
  const ox = (CANVAS_W - s.cols * cell) / 2;
  const oy = (CANVAS_H - s.rows * cell) / 2;

  if (ateFood) {
    const nextScore = arena.score + 50;
    s.stepDelay = Math.max(0.072, s.stepDelay - 0.003);
    arena.hitstop = 0.032;
    arena.trauma = 0.18;
    spawnParticles(ox + nx * cell + cell / 2, oy + ny * cell + cell / 2, 14, '#8B5CF6', 185);
    sfx.pickup();
    spawnSerpentFood(s);
    if (s.segments.length % 5 === 0 && !s.bonus) {
      s.bonus = { x: Math.floor(Math.random() * s.cols), y: Math.floor(Math.random() * s.rows), ttl: 6.5 };
    }
    setHud(nextScore, s.segments.length);
  }

  if (ateBonus) {
    spawnParticles(ox + nx * cell + cell / 2, oy + ny * cell + cell / 2, 20, '#E8DCC4', 220);
    sfx.combo(3);
    s.bonus = null;
    setHud(arena.score + 120, s.segments.length);
  }

  if (s.bonus) {
    s.bonus.ttl -= s.stepDelay;
    if (s.bonus.ttl <= 0) s.bonus = null;
  }
}

function renderSerpent() {
  const s = arena.serpent;
  const cell = 36;
  const boardW = s.cols * cell;
  const boardH = s.rows * cell;
  const ox = (CANVAS_W - boardW) / 2;
  const oy = (CANVAS_H - boardH) / 2;

  ctx.fillStyle = '#102117';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  for (let r = 0; r < s.rows; r += 1) {
    for (let c = 0; c < s.cols; c += 1) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#183123' : '#152B1E';
      ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
    }
  }

  ctx.strokeStyle = 'rgba(232, 220, 196, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(ox, oy, boardW, boardH);

  const fx = ox + s.food.x * cell + cell / 2;
  const fy = oy + s.food.y * cell + cell / 2;
  const glowR = 11 + Math.sin(s.pulse) * 2.4;
  ctx.fillStyle = 'rgba(139, 92, 246, 0.28)';
  ctx.beginPath();
  ctx.arc(fx, fy, glowR + 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8B5CF6';
  ctx.beginPath();
  ctx.arc(fx, fy, glowR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E8DCC4';
  ctx.beginPath();
  ctx.arc(fx - 3, fy - 3, 3, 0, Math.PI * 2);
  ctx.fill();

  if (s.bonus) {
    const bx = ox + s.bonus.x * cell + cell / 2;
    const by = oy + s.bonus.y * cell + cell / 2;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(s.pulse * 0.5);
    ctx.fillStyle = '#E8DCC4';
    ctx.fillRect(-9, -9, 18, 18);
    ctx.strokeStyle = '#8B5CF6';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-9, -9, 18, 18);
    ctx.restore();
  }

  s.segments.forEach((seg, idx) => {
    const sx = ox + seg.x * cell + 3;
    const sy = oy + seg.y * cell + 3;
    const size = cell - 6;
    const ratio = 1 - idx / Math.max(1, s.segments.length + 2);
    ctx.fillStyle = idx === 0 ? '#E8DCC4' : idx % 2 === 0 ? '#8B5CF6' : '#6D3FE0';
    ctx.globalAlpha = idx === 0 ? 1 : 0.45 + ratio * 0.55;
    roundRect(ctx, sx, sy, size, size, idx === 0 ? 10 : 7);
    ctx.fill();
    if (idx === 0) {
      ctx.fillStyle = '#13271B';
      ctx.beginPath();
      ctx.arc(sx + size * 0.34, sy + size * 0.38, 3.2, 0, Math.PI * 2);
      ctx.arc(sx + size * 0.68, sy + size * 0.38, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.globalAlpha = 1;
}

function initBreakerState() {
  const bricks = [];
  const cols = 10;
  const rows = 5;
  const bw = 78;
  const bh = 24;
  const gap = 8;
  const totalW = cols * bw + (cols - 1) * gap;
  const startX = (CANVAS_W - totalW) / 2;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const armor = r < 2 ? 2 : 1;
      bricks.push({
        x: startX + c * (bw + gap),
        y: 58 + r * (bh + gap),
        w: bw,
        h: bh,
        hp: armor,
        maxHp: armor,
        flash: 0,
      });
    }
  }
  arena.breaker = {
    paddleW: 136,
    paddleH: 15,
    paddleX: (CANVAS_W - 136) / 2,
    paddleY: CANVAS_H - 42,
    ballX: CANVAS_W / 2,
    ballY: CANVAS_H - 68,
    vx: 215,
    vy: -320,
    speed: 390,
    ballR: 9,
    trail: [],
    lives: 3,
    combo: 0,
    bricks,
    drops: [],
    wideTimer: 0,
  };
  setHud(0, '3 / 3');
}

function updateBreaker(dt) {
  const b = arena.breaker;
  if (b.wideTimer > 0) {
    b.wideTimer -= dt;
    b.paddleW = b.wideTimer > 0 ? 188 : 136;
  }

  const moveSpeed = 590;
  if (arena.keysHeld.has('ArrowLeft') || arena.keysHeld.has('KeyA')) {
    b.paddleX -= moveSpeed * dt;
  }
  if (arena.keysHeld.has('ArrowRight') || arena.keysHeld.has('KeyD')) {
    b.paddleX += moveSpeed * dt;
  }
  b.paddleX = Math.max(16, Math.min(CANVAS_W - b.paddleW - 16, b.paddleX));

  b.ballX += b.vx * dt;
  b.ballY += b.vy * dt;

  b.trail.push({ x: b.ballX, y: b.ballY });
  if (b.trail.length > 12) b.trail.shift();

  if (b.ballX - b.ballR < 10) {
    b.ballX = 10 + b.ballR;
    b.vx = Math.abs(b.vx);
    sfx.hit();
  } else if (b.ballX + b.ballR > CANVAS_W - 10) {
    b.ballX = CANVAS_W - 10 - b.ballR;
    b.vx = -Math.abs(b.vx);
    sfx.hit();
  }

  if (b.ballY - b.ballR < 10) {
    b.ballY = 10 + b.ballR;
    b.vy = Math.abs(b.vy);
    sfx.hit();
  }

  if (
    b.vy > 0 &&
    b.ballY + b.ballR >= b.paddleY &&
    b.ballY - b.ballR <= b.paddleY + b.paddleH &&
    b.ballX >= b.paddleX - 8 &&
    b.ballX <= b.paddleX + b.paddleW + 8
  ) {
    const norm = Math.max(-1, Math.min(1, (b.ballX - (b.paddleX + b.paddleW / 2)) / (b.paddleW / 2)));
    const angle = norm * ((64 * Math.PI) / 180);
    b.speed = Math.min(540, b.speed + 5);
    b.vx = Math.sin(angle) * b.speed;
    b.vy = -Math.cos(angle) * b.speed;
    b.ballY = b.paddleY - b.ballR - 1;
    b.combo = 0;
    spawnParticles(b.ballX, b.paddleY, 8, '#E8DCC4', 140);
    sfx.hit();
  }

  for (let i = 0; i < b.bricks.length; i += 1) {
    const br = b.bricks[i];
    if (br.hp <= 0) continue;
    if (br.flash > 0) br.flash = Math.max(0, br.flash - dt);

    if (
      b.ballX + b.ballR > br.x &&
      b.ballX - b.ballR < br.x + br.w &&
      b.ballY + b.ballR > br.y &&
      b.ballY - b.ballR < br.y + br.h
    ) {
      const overlapX = Math.min(b.ballX + b.ballR - br.x, br.x + br.w - (b.ballX - b.ballR));
      const overlapY = Math.min(b.ballY + b.ballR - br.y, br.y + br.h - (b.ballY - b.ballR));
      if (overlapX < overlapY) {
        b.vx = -b.vx;
      } else {
        b.vy = -b.vy;
      }
      br.hp -= 1;
      br.flash = 0.08;
      b.combo += 1;
      arena.hitstop = 0.028;
      arena.trauma = Math.min(0.45, arena.trauma + 0.16);
      const pts = 35 + Math.min(b.combo, 8) * 10;
      setHud(arena.score + pts, `${b.lives} / 3`);
      spawnParticles(br.x + br.w / 2, br.y + br.h / 2, br.hp === 0 ? 16 : 8, br.hp === 0 ? '#8B5CF6' : '#E8DCC4', 210);
      sfx.combo(b.combo);

      if (br.hp === 0 && Math.random() < 0.22) {
        b.drops.push({ x: br.x + br.w / 2, y: br.y + br.h / 2, vy: 155 });
      }
      break;
    }
  }

  for (let i = b.drops.length - 1; i >= 0; i -= 1) {
    const d = b.drops[i];
    d.y += d.vy * dt;
    if (d.y >= b.paddleY && d.y <= b.paddleY + b.paddleH + 10 && d.x >= b.paddleX && d.x <= b.paddleX + b.paddleW) {
      b.wideTimer = 9;
      b.paddleW = 188;
      setHud(arena.score + 80, `${b.lives} / 3`);
      spawnParticles(d.x, b.paddleY, 14, '#8B5CF6', 170);
      sfx.pickup();
      b.drops.splice(i, 1);
    } else if (d.y > CANVAS_H + 20) {
      b.drops.splice(i, 1);
    }
  }

  if (b.bricks.every((br) => br.hp <= 0)) {
    setHud(arena.score + b.lives * 150, `${b.lives} / 3`);
    finishGame(true, 'Qolgan jon', `${b.lives} / 3`, 'Barcha bloklar parchalandi! Plazma arenasi to‘liq zabt etildi.');
    return;
  }

  if (b.ballY - b.ballR > CANVAS_H + 12) {
    b.lives -= 1;
    arena.trauma = 0.55;
    sfx.hurt();
    setHud(arena.score, `${Math.max(0, b.lives)} / 3`);
    if (b.lives <= 0) {
      finishGame(false, 'Qolgan blok', b.bricks.filter((x) => x.hp > 0).length, 'Barcha jonlar tugadi. Yangi urinishda barchasini sindiring!');
      return;
    }
    b.ballX = b.paddleX + b.paddleW / 2;
    b.ballY = b.paddleY - 22;
    b.vx = 180 * (Math.random() > 0.5 ? 1 : -1);
    b.vy = -330;
    b.trail = [];
  }
}

function renderBreaker() {
  const b = arena.breaker;
  ctx.fillStyle = '#102117';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.strokeStyle = 'rgba(232, 220, 196, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 40; x < CANVAS_W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }

  b.bricks.forEach((br) => {
    if (br.hp <= 0) return;
    ctx.fillStyle = br.flash > 0 ? '#FFFFFF' : br.hp === 2 ? '#8B5CF6' : '#E8DCC4';
    roundRect(ctx, br.x, br.y, br.w, br.h, 6);
    ctx.fill();
    if (br.hp === 2) {
      ctx.strokeStyle = '#E8DCC4';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  });

  b.drops.forEach((d) => {
    ctx.fillStyle = '#8B5CF6';
    ctx.beginPath();
    ctx.arc(d.x, d.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(d.x - 5, d.y - 1.5, 10, 3);
  });

  b.trail.forEach((pt, idx) => {
    const t = (idx + 1) / b.trail.length;
    ctx.fillStyle = `rgba(139, 92, 246, ${t * 0.42})`;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, b.ballR * (0.45 + t * 0.55), 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#E8DCC4';
  ctx.beginPath();
  ctx.arc(b.ballX, b.ballY, b.ballR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = b.wideTimer > 0 ? '#8B5CF6' : '#E8DCC4';
  roundRect(ctx, b.paddleX, b.paddleY, b.paddleW, b.paddleH, 8);
  ctx.fill();
}

function initDodgeState() {
  arena.dodge = {
    px: CANVAS_W * 0.5,
    py: CANVAS_H * 0.55,
    vx: 0,
    vy: 0,
    hp: 3,
    invuln: 1.4,
    dashTimer: 0,
    dashCooldown: 0,
    dashDirX: 1,
    dashDirY: 0,
    elapsed: 0,
    spawnTimer: 1.2,
    wave: 1,
    shardsCollected: 0,
    shard: { x: CANVAS_W * 0.72, y: CANVAS_H * 0.35, pulse: 0 },
    enemies: [
      { type: 'orbiter', x: 180, y: 120, angle: 0, speed: 120, r: 15, vx: 90, vy: 50, state: 'move', timer: 0 },
    ],
  };
  setHud(0, '3 / 3');
}

function triggerDodgeDash() {
  const d = arena.dodge;
  if (!d || arena.state !== 'playing' || d.dashCooldown > 0) return;
  let dx = 0;
  let dy = 0;
  if (arena.keysHeld.has('ArrowLeft') || arena.keysHeld.has('KeyA')) dx -= 1;
  if (arena.keysHeld.has('ArrowRight') || arena.keysHeld.has('KeyD')) dx += 1;
  if (arena.keysHeld.has('ArrowUp') || arena.keysHeld.has('KeyW')) dy -= 1;
  if (arena.keysHeld.has('ArrowDown') || arena.keysHeld.has('KeyS')) dy += 1;
  if (dx === 0 && dy === 0) {
    dx = d.dashDirX;
    dy = d.dashDirY;
  }
  const len = Math.hypot(dx, dy) || 1;
  d.dashDirX = dx / len;
  d.dashDirY = dy / len;
  d.dashTimer = 0.16;
  d.dashCooldown = 1.35;
  d.invuln = Math.max(d.invuln, 0.24);
  spawnParticles(d.px, d.py, 14, '#8B5CF6', 200);
  sfx.dash();
}

function spawnDodgeEnemy(d) {
  const edge = Math.floor(Math.random() * 4);
  let x = 24;
  let y = 24;
  if (edge === 0) { x = Math.random() * CANVAS_W; y = 24; }
  else if (edge === 1) { x = CANVAS_W - 24; y = Math.random() * CANVAS_H; }
  else if (edge === 2) { x = Math.random() * CANVAS_W; y = CANVAS_H - 24; }
  else { x = 24; y = Math.random() * CANVAS_H; }

  const types = ['chaser', 'charger', 'orbiter'];
  const type = types[d.enemies.length % types.length];
  d.enemies.push({
    type,
    x,
    y,
    vx: 0,
    vy: 0,
    r: type === 'charger' ? 16 : type === 'chaser' ? 13 : 15,
    angle: Math.random() * Math.PI * 2,
    speed: 105 + d.wave * 11,
    state: 'move',
    timer: 1.4,
    tx: d.px,
    ty: d.py,
  });
}

function updateDodge(dt) {
  const d = arena.dodge;
  d.elapsed += dt;
  d.shard.pulse += dt * 4.5;
  d.wave = 1 + Math.floor(d.elapsed / 12);
  if (d.invuln > 0) d.invuln = Math.max(0, d.invuln - dt);
  if (d.dashCooldown > 0) d.dashCooldown = Math.max(0, d.dashCooldown - dt);

  let ix = 0;
  let iy = 0;
  if (arena.keysHeld.has('ArrowLeft') || arena.keysHeld.has('KeyA')) ix -= 1;
  if (arena.keysHeld.has('ArrowRight') || arena.keysHeld.has('KeyD')) ix += 1;
  if (arena.keysHeld.has('ArrowUp') || arena.keysHeld.has('KeyW')) iy -= 1;
  if (arena.keysHeld.has('ArrowDown') || arena.keysHeld.has('KeyS')) iy += 1;

  if (ix !== 0 || iy !== 0) {
    const len = Math.hypot(ix, iy);
    ix /= len;
    iy /= len;
    d.dashDirX = ix;
    d.dashDirY = iy;
  }

  if (d.dashTimer > 0) {
    d.dashTimer -= dt;
    d.vx = d.dashDirX * 670;
    d.vy = d.dashDirY * 670;
  } else {
    const speed = 295;
    d.vx += (ix * speed - d.vx) * Math.min(1, dt * 13);
    d.vy += (iy * speed - d.vy) * Math.min(1, dt * 13);
  }

  d.px = Math.max(26, Math.min(CANVAS_W - 26, d.px + d.vx * dt));
  d.py = Math.max(26, Math.min(CANVAS_H - 26, d.py + d.vy * dt));

  if (Math.hypot(d.px - d.shard.x, d.py - d.shard.y) < 30) {
    d.shardsCollected += 1;
    arena.hitstop = 0.025;
    spawnParticles(d.shard.x, d.shard.y, 16, '#8B5CF6', 210);
    sfx.pickup();
    d.shard.x = 70 + Math.random() * (CANVAS_W - 140);
    d.shard.y = 70 + Math.random() * (CANVAS_H - 140);
    setHud(arena.score + 110, `${d.hp} / 3`);
  }

  d.spawnTimer -= dt;
  const maxEnemies = Math.min(9, 2 + d.wave);
  if (d.spawnTimer <= 0 && d.enemies.length < maxEnemies) {
    spawnDodgeEnemy(d);
    d.spawnTimer = Math.max(1.8, 3.6 - d.wave * 0.25);
  }

  for (let i = 0; i < d.enemies.length; i += 1) {
    const e = d.enemies[i];
    const dx = d.px - e.x;
    const dy = d.py - e.y;
    const dist = Math.hypot(dx, dy) || 1;

    if (e.type === 'chaser') {
      e.vx += ((dx / dist) * e.speed - e.vx) * Math.min(1, dt * 3.4);
      e.vy += ((dy / dist) * e.speed - e.vy) * Math.min(1, dt * 3.4);
      e.x += e.vx * dt;
      e.y += e.vy * dt;
    } else if (e.type === 'orbiter') {
      e.angle += dt * 1.9;
      const desiredX = d.px + Math.cos(e.angle) * 170;
      const desiredY = d.py + Math.sin(e.angle) * 140;
      e.x += (desiredX - e.x) * Math.min(1, dt * 1.45);
      e.y += (desiredY - e.y) * Math.min(1, dt * 1.45);
    } else if (e.type === 'charger') {
      e.timer -= dt;
      if (e.state === 'move') {
        e.x += (dx / dist) * (e.speed * 0.55) * dt;
        e.y += (dy / dist) * (e.speed * 0.55) * dt;
        if (e.timer <= 0) {
          e.state = 'telegraph';
          e.timer = 0.6;
          e.tx = dx / dist;
          e.ty = dy / dist;
        }
      } else if (e.state === 'telegraph') {
        if (e.timer <= 0) {
          e.state = 'charge';
          e.timer = 0.52;
        }
      } else if (e.state === 'charge') {
        e.x += e.tx * (e.speed * 3.1) * dt;
        e.y += e.ty * (e.speed * 3.1) * dt;
        if (e.timer <= 0) {
          e.state = 'move';
          e.timer = 2.0;
        }
      }
    }

    e.x = Math.max(18, Math.min(CANVAS_W - 18, e.x));
    e.y = Math.max(18, Math.min(CANVAS_H - 18, e.y));

    if (d.invuln <= 0 && Math.hypot(d.px - e.x, d.py - e.y) < e.r + 15) {
      d.hp -= 1;
      d.invuln = 1.15;
      arena.hitstop = 0.055;
      arena.trauma = 0.72;
      spawnParticles(d.px, d.py, 24, '#E8DCC4', 240);
      sfx.hurt();
      setHud(arena.score, `${Math.max(0, d.hp)} / 3`);
      if (d.hp <= 0) {
        finishGame(false, 'To‘lqin', `${d.wave}-to‘lqin · ${d.shardsCollected} kristal`, 'Dronlar sizni to‘xtatdi. Tezlanish (Space) bilan qaytadan urinib ko‘ring!');
        return;
      }
    }
  }

  const passiveScore = Math.floor(d.elapsed * 12) + d.shardsCollected * 110;
  if (passiveScore > arena.score) {
    setHud(passiveScore, `${d.hp} / 3`);
  }
}

function renderDodge() {
  const d = arena.dodge;
  ctx.fillStyle = '#102117';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.strokeStyle = 'rgba(232, 220, 196, 0.07)';
  ctx.lineWidth = 1;
  for (let x = 0; x < CANVAS_W; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }
  for (let y = 0; y < CANVAS_H; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }

  const sr = 12 + Math.sin(d.shard.pulse) * 2.5;
  ctx.save();
  ctx.translate(d.shard.x, d.shard.y);
  ctx.rotate(d.shard.pulse * 0.4);
  ctx.fillStyle = 'rgba(139, 92, 246, 0.25)';
  ctx.beginPath();
  ctx.arc(0, 0, sr + 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8B5CF6';
  ctx.fillRect(-sr * 0.75, -sr * 0.75, sr * 1.5, sr * 1.5);
  ctx.strokeStyle = '#E8DCC4';
  ctx.lineWidth = 2;
  ctx.strokeRect(-sr * 0.75, -sr * 0.75, sr * 1.5, sr * 1.5);
  ctx.restore();

  d.enemies.forEach((e) => {
    if (e.type === 'charger' && e.state === 'telegraph') {
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.75)';
      ctx.setLineDash([7, 7]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.tx * 240, e.y + e.ty * 240);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.save();
    ctx.translate(e.x, e.y);
    if (e.type === 'chaser') {
      ctx.fillStyle = '#8B5CF6';
      ctx.beginPath();
      ctx.moveTo(0, -e.r);
      ctx.lineTo(e.r, e.r);
      ctx.lineTo(-e.r, e.r);
      ctx.closePath();
      ctx.fill();
    } else if (e.type === 'charger') {
      ctx.fillStyle = e.state === 'telegraph' ? '#FFFFFF' : '#C4B0FD';
      ctx.beginPath();
      ctx.arc(0, 0, e.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6D3FE0';
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      ctx.rotate(d.elapsed * 2.2);
      ctx.fillStyle = '#E8DCC4';
      ctx.fillRect(-e.r * 0.75, -e.r * 0.75, e.r * 1.5, e.r * 1.5);
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-e.r * 0.75, -e.r * 0.75, e.r * 1.5, e.r * 1.5);
    }
    ctx.restore();
  });

  const blink = d.invuln > 0 && Math.floor(d.invuln * 14) % 2 === 0;
  if (!blink) {
    ctx.save();
    ctx.translate(d.px, d.py);
    ctx.rotate(Math.atan2(d.dashDirY, d.dashDirX));
    ctx.fillStyle = '#E8DCC4';
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(-14, -12);
    ctx.lineTo(-8, 0);
    ctx.lineTo(-14, 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8B5CF6';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < 3; i += 1) {
    ctx.fillStyle = i < d.hp ? '#8B5CF6' : 'rgba(232, 220, 196, 0.2)';
    roundRect(ctx, 20 + i * 26, 18, 18, 10, 4);
    ctx.fill();
  }
  const dashPct = 1 - Math.min(1, d.dashCooldown / 1.35);
  ctx.fillStyle = 'rgba(232, 220, 196, 0.16)';
  roundRect(ctx, 20, 36, 90, 6, 3);
  ctx.fill();
  ctx.fillStyle = dashPct >= 0.99 ? '#E8DCC4' : '#8B5CF6';
  roundRect(ctx, 20, 36, 90 * dashPct, 6, 3);
  ctx.fill();
}

function startCanvasLoop() {
  arena.lastTime = performance.now();
  const tick = (now) => {
    if (arena.state !== 'playing') return;
    const rawDt = (now - arena.lastTime) / 1000;
    arena.lastTime = now;
    const dt = Math.min(rawDt, 0.05);

    if (arena.hitstop > 0) {
      arena.hitstop = Math.max(0, arena.hitstop - dt);
    } else if (arena.activeId === 'serpent') {
      updateSerpent(dt);
    } else if (arena.activeId === 'breaker') {
      updateBreaker(dt);
    } else if (arena.activeId === 'dodge') {
      updateDodge(dt);
    }

    if (arena.state !== 'playing') return;

    arena.trauma = Math.max(0, arena.trauma - dt * 1.9);
    const shake = arena.trauma * arena.trauma * 12;
    const sx = (Math.random() - 0.5) * 2 * shake;
    const sy = (Math.random() - 0.5) * 2 * shake;

    ctx.save();
    ctx.translate(sx, sy);
    if (arena.activeId === 'serpent') renderSerpent();
    else if (arena.activeId === 'breaker') renderBreaker();
    else if (arena.activeId === 'dodge') renderDodge();
    updateAndDrawParticles(dt);
    ctx.restore();

    arena.rafId = requestAnimationFrame(tick);
  };
  arena.rafId = requestAnimationFrame(tick);
}

function roundRect(context, x, y, w, h, r) {
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + w, y, x + w, y + h, r);
  context.arcTo(x + w, y + h, x, y + h, r);
  context.arcTo(x, y + h, x, y, r);
  context.arcTo(x, y, x + w, y, r);
  context.closePath();
}

function initMemoryGame() {
  const deck = [...MEMORY_ICONS.keys(), ...MEMORY_ICONS.keys()];
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  arena.memory = {
    deck,
    flipped: [],
    matched: new Set(),
    moves: 0,
    streak: 0,
    lock: false,
  };
  setHud(0, '0 / 8');
  renderMemoryBoard();
}

function renderMemoryBoard() {
  const m = arena.memory;
  dom.board.innerHTML = `<div class="memory-grid">${m.deck
    .map((iconIdx, idx) => {
      const isMatched = m.matched.has(idx);
      const isFlipped = m.flipped.includes(idx);
      const cls = `mem-tile${isFlipped ? ' is-flipped' : ''}${isMatched ? ' is-matched' : ''}`;
      return `<button class="${cls}" type="button" data-mem-idx="${idx}" aria-label="Kartochka ${idx + 1}" ${isMatched ? 'disabled' : ''}><span class="mem-back-dot" aria-hidden="true"></span>${MEMORY_ICONS[iconIdx]}</button>`;
    })
    .join('')}</div>`;
}

function handleMemoryClick(idx) {
  const m = arena.memory;
  if (arena.state !== 'playing' || m.lock || m.matched.has(idx) || m.flipped.includes(idx)) return;
  m.flipped.push(idx);
  sfx.hit();
  renderMemoryBoard();

  if (m.flipped.length === 2) {
    m.moves += 1;
    const [a, b] = m.flipped;
    if (m.deck[a] === m.deck[b]) {
      m.matched.add(a);
      m.matched.add(b);
      m.streak += 1;
      const gained = 100 + (m.streak - 1) * 40;
      m.flipped = [];
      sfx.combo(m.streak);
      setHud(arena.score + gained, `${m.matched.size / 2} / 8`);
      renderMemoryBoard();
      if (m.matched.size === m.deck.length) {
        const efficiencyBonus = Math.max(0, (22 - m.moves) * 25);
        setHud(arena.score + efficiencyBonus, '8 / 8');
        finishGame(true, 'Urinishlar', `${m.moves} ta`, 'Barcha sakkiz juftlik muvaffaqiyatli topildi!');
      }
    } else {
      m.streak = 0;
      m.lock = true;
      setTimeout(() => {
        m.flipped = [];
        m.lock = false;
        renderMemoryBoard();
      }, 620);
    }
  }
}

function createEmptyVault() {
  return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
}

function addRandomVaultTile(grid) {
  const empties = [];
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      if (grid[r][c] === 0) empties.push([r, c]);
    }
  }
  if (!empties.length) return;
  const [r, c] = empties[Math.floor(Math.random() * empties.length)];
  grid[r][c] = Math.random() < 0.88 ? 2 : 4;
}

function slideVaultLineLeft(row) {
  const compact = row.filter((v) => v !== 0);
  const out = [];
  let gained = 0;
  let i = 0;
  while (i < compact.length) {
    if (i + 1 < compact.length && compact[i] === compact[i + 1]) {
      const merged = compact[i] * 2;
      out.push(merged);
      gained += merged;
      i += 2;
    } else {
      out.push(compact[i]);
      i += 1;
    }
  }
  while (out.length < 4) out.push(0);
  return { line: out, gained };
}

function vaultHasMoves(grid) {
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const val = grid[r][c];
      if (val === 0) return true;
      if (c < 3 && grid[r][c + 1] === val) return true;
      if (r < 3 && grid[r + 1][c] === val) return true;
    }
  }
  return false;
}

function initVaultGame() {
  const grid = createEmptyVault();
  addRandomVaultTile(grid);
  addRandomVaultTile(grid);
  arena.vault = { grid, prevGrid: null, prevScore: 0, won: false };
  const maxTile = Math.max(...grid.flat());
  setHud(0, maxTile);
  renderVaultBoard();
}

function renderVaultBoard() {
  const { grid } = arena.vault;
  dom.board.innerHTML = `<div class="vault-grid">${grid
    .flat()
    .map((val) => `<div class="vault-cell" data-v="${val}">${val || ''}</div>`)
    .join('')}</div>`;
}

function moveVault(dir) {
  if (arena.state !== 'playing' || !arena.vault) return;
  const old = arena.vault.grid;
  const next = old.map((r) => [...r]);
  let delta = 0;

  if (dir === 'left' || dir === 'right') {
    for (let r = 0; r < 4; r += 1) {
      const src = dir === 'right' ? [...next[r]].reverse() : [...next[r]];
      const { line, gained } = slideVaultLineLeft(src);
      next[r] = dir === 'right' ? line.reverse() : line;
      delta += gained;
    }
  } else {
    for (let c = 0; c < 4; c += 1) {
      const col = [next[0][c], next[1][c], next[2][c], next[3][c]];
      const src = dir === 'down' ? [...col].reverse() : col;
      const { line, gained } = slideVaultLineLeft(src);
      const restored = dir === 'down' ? line.reverse() : line;
      for (let r = 0; r < 4; r += 1) next[r][c] = restored[r];
      delta += gained;
    }
  }

  let moved = false;
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      if (next[r][c] !== old[r][c]) moved = true;
    }
  }
  if (!moved) return;

  arena.vault.prevGrid = old.map((r) => [...r]);
  arena.vault.prevScore = arena.score;
  arena.vault.grid = next;
  addRandomVaultTile(next);
  const maxTile = Math.max(...next.flat());
  setHud(arena.score + delta, maxTile);
  if (delta > 0) sfx.combo(Math.min(6, Math.log2(delta)));
  else sfx.hit();
  renderVaultBoard();

  if (maxTile >= 2048 && !arena.vault.won) {
    arena.vault.won = true;
    finishGame(true, 'Eng katta', maxTile, '2048 kristaliga yetdingiz! Haqiqiy mantiq g‘alabasi.');
    return;
  }

  if (!vaultHasMoves(next)) {
    finishGame(false, 'Eng katta', maxTile, 'Boshqa yurish qolmadi. Yangi strategiya bilan qayta urinib ko‘ring.');
  }
}

function undoVaultMove() {
  if (arena.activeId !== 'vault2048' || arena.state !== 'playing' || !arena.vault || !arena.vault.prevGrid) return;
  arena.vault.grid = arena.vault.prevGrid;
  arena.vault.prevGrid = null;
  const maxTile = Math.max(...arena.vault.grid.flat());
  setHud(arena.vault.prevScore, maxTile);
  sfx.hit();
  renderVaultBoard();
}

function initReflexBoard() {
  arena.reflex = {
    timeLeft: 30,
    activeIdx: -1,
    decoyIdx: -1,
    spawnAt: 0,
    streak: 0,
    hits: 0,
    bestMs: 0,
  };
  setHud(0, '30 s');
  renderReflexBoard();
}

function renderReflexBoard() {
  const rx = arena.reflex;
  const speedText = rx.bestMs ? `Eng tez: ${rx.bestMs} ms` : 'Nishonni bosing';
  const cells = Array.from({ length: 16 }, (_, idx) => {
    const isTarget = idx === rx.activeIdx;
    const isDecoy = idx === rx.decoyIdx;
    const cls = `reflex-cell${isTarget ? ' is-target' : ''}${isDecoy ? ' is-decoy' : ''}`;
    const label = isTarget ? 'UR!' : isDecoy ? 'YO‘Q' : '';
    return `<button class="${cls}" type="button" data-reflex-idx="${idx}" aria-label="Katak ${idx + 1}">${label}</button>`;
  }).join('');
  dom.board.innerHTML = `<div class="reflex-status"><span>Seriya: ×${Math.max(1, rx.streak)}</span><span>${speedText}</span></div><div class="reflex-grid">${cells}</div>`;
}

function scheduleNextReflexTarget() {
  const rx = arena.reflex;
  const nextTarget = Math.floor(Math.random() * 16);
  let decoy = -1;
  if (Math.random() < 0.45) {
    decoy = (nextTarget + 1 + Math.floor(Math.random() * 14)) % 16;
  }
  rx.activeIdx = nextTarget;
  rx.decoyIdx = decoy;
  rx.spawnAt = performance.now();
  renderReflexBoard();

  if (arena.reflexSpawnTimer) clearTimeout(arena.reflexSpawnTimer);
  arena.reflexSpawnTimer = setTimeout(() => {
    if (arena.state === 'playing' && arena.activeId === 'reflex') {
      rx.streak = 0;
      scheduleNextReflexTarget();
    }
  }, Math.max(850, 1450 - rx.hits * 14));
}

function resumeReflexTimers() {
  if (arena.reflexTimer) clearInterval(arena.reflexTimer);
  arena.reflexTimer = setInterval(() => {
    const rx = arena.reflex;
    rx.timeLeft -= 1;
    setHud(arena.score, `${Math.max(0, rx.timeLeft)} s`);
    if (rx.timeLeft <= 0) {
      finishGame(true, 'Aniq zarba', `${rx.hits} ta`, '30 soniyalik chaqmoq sinovi yakunlandi!');
    }
  }, 1000);
  scheduleNextReflexTarget();
}

function startReflexRound() {
  initReflexBoard();
  resumeReflexTimers();
}

function handleReflexClick(idx) {
  const rx = arena.reflex;
  if (arena.state !== 'playing') return;
  if (idx === rx.activeIdx) {
    const ms = Math.max(80, Math.round(performance.now() - rx.spawnAt));
    rx.bestMs = rx.bestMs === 0 ? ms : Math.min(rx.bestMs, ms);
    rx.streak += 1;
    rx.hits += 1;
    const speedBonus = Math.max(25, Math.round(220 - Math.min(ms, 950) * 0.2));
    const mult = 1 + Math.min(rx.streak - 1, 6) * 0.15;
    setHud(arena.score + Math.round(speedBonus * mult), `${rx.timeLeft} s`);
    sfx.combo(rx.streak);
    scheduleNextReflexTarget();
  } else if (idx === rx.decoyIdx) {
    rx.streak = 0;
    setHud(Math.max(0, arena.score - 45), `${rx.timeLeft} s`);
    sfx.hurt();
    scheduleNextReflexTarget();
  }
}

function handleDirectionInput(dir) {
  if (arena.state !== 'playing') return;
  if (arena.activeId === 'serpent' && arena.serpent) {
    const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };
    if (opposite[arena.serpent.dir] !== dir) {
      arena.serpent.nextDir = dir;
    }
  } else if (arena.activeId === 'vault2048') {
    moveVault(dir);
  }
}

function initIntroCurtain() {
  const params = new URLSearchParams(window.location.search);
  const skipNow = params.get('autostart') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (skipNow) {
    dom.introCurtain.classList.add('is-done');
    document.body.classList.remove('intro-lock');
    document.body.classList.add('hero-ready');
    return;
  }

  document.body.classList.add('intro-lock');
  let pct = 0;
  let finished = false;

  const dismiss = () => {
    if (finished) return;
    finished = true;
    dom.introFill.style.clipPath = 'inset(0 0% 0 0)';
    dom.introBar.style.transform = 'scaleX(1)';
    dom.introPct.textContent = '100%';
    dom.introCurtain.classList.add('is-done');
    document.body.classList.remove('intro-lock');
    setTimeout(() => {
      document.body.classList.add('hero-ready');
    }, 150);
  };

  dom.introSkip.addEventListener('click', dismiss);

  const step = () => {
    if (finished) return;
    pct = Math.min(100, pct + 3.4);
    dom.introFill.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    dom.introBar.style.transform = `scaleX(${pct / 100})`;
    dom.introPct.textContent = `${String(Math.round(pct)).padStart(2, '0')}%`;
    if (pct >= 100) {
      setTimeout(dismiss, 220);
    } else {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

function initConnectedScrollChoreography() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let targetProgress = 0;
  let currentProgress = 0;
  let targetMouseX = 0;
  let currentMouseX = 0;
  let targetSpotlightShift = 0;
  let currentSpotlightShift = 0;
  let targetCraftShift = 0;
  let currentCraftShift = 0;
  let targetClosingDrift = 0;
  let currentClosingDrift = 0;
  let targetFooterDrift = 0;
  let currentFooterDrift = 0;

  window.addEventListener('mousemove', (e) => {
    if (reduced) return;
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  }, { passive: true });

  const letterDirs = [-1.25, -0.45, 0.45, 1.25];
  const letterTilts = [-7, -3, 3, 7];

  const updateScrollTargets = () => {
    const scrollY = window.scrollY;
    const vh = Math.max(1, window.innerHeight);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    dom.scrollRail.style.transform = `scaleX(${Math.min(1, scrollY / maxScroll)})`;
    dom.header.classList.toggle('scrolled', scrollY > 40);

    const runwayHeight = Math.max(1, dom.heroRunway.offsetHeight - vh);
    targetProgress = Math.max(0, Math.min(1, scrollY / runwayHeight));

    if (dom.spotlightSection) {
      const sRect = dom.spotlightSection.getBoundingClientRect();
      const sNorm = Math.max(-1, Math.min(1, (sRect.top + sRect.height * 0.5 - vh * 0.5) / vh));
      targetSpotlightShift = sNorm;
    }

    if (dom.craftFrame) {
      const rect = dom.craftFrame.getBoundingClientRect();
      const centerNorm = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
      targetCraftShift = centerNorm * 10;
    }

    if (dom.closingDriftWord) {
      const cRect = dom.closingDriftWord.getBoundingClientRect();
      const cNorm = Math.max(-1, Math.min(1, (cRect.top + cRect.height * 0.5 - vh * 0.5) / vh));
      targetClosingDrift = cNorm * -75;
    }

    if (dom.footerMonument) {
      const fRect = dom.footerMonument.getBoundingClientRect();
      const fNorm = Math.max(-1, Math.min(1, (fRect.top + fRect.height * 0.5 - vh * 0.5) / vh));
      targetFooterDrift = fNorm * -18;
    }
  };

  window.addEventListener('scroll', updateScrollTargets, { passive: true });
  window.addEventListener('resize', updateScrollTargets, { passive: true });
  updateScrollTargets();

  if (reduced) return;

  const animate = () => {
    currentProgress += (targetProgress - currentProgress) * 0.068;
    currentMouseX += (targetMouseX - currentMouseX) * 0.05;
    currentSpotlightShift += (targetSpotlightShift - currentSpotlightShift) * 0.065;
    currentCraftShift += (targetCraftShift - currentCraftShift) * 0.065;
    currentClosingDrift += (targetClosingDrift - currentClosingDrift) * 0.065;
    currentFooterDrift += (targetFooterDrift - currentFooterDrift) * 0.065;

    const p = currentProgress;
    const mx = currentMouseX * (1 - p * 0.7);

    dom.heroBgImg.style.transform = `scale(${1 + p * 0.14}) translate3d(${mx * -10}px, ${p * 34}px, 0)`;
    dom.heroScrim.style.opacity = String(0.82 + p * 0.35);

    dom.heroLetters.forEach((letter, idx) => {
      const tx = p * letterDirs[idx] * 92 + mx * (idx - 1.5) * 6;
      const ty = p * -36;
      const rot = p * letterTilts[idx];
      letter.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
    });

    dom.heroTypeLayer.style.opacity = String(Math.max(0.22, 1 - p * 0.65));
    dom.heroPlayerWrap.style.transform = `translate3d(calc(-50% + ${mx * 14}px), ${p * -24}px, 0) scale(${1 + p * 0.075})`;
    dom.heroPlayerWrap.style.opacity = String(Math.max(0.2, 1 - Math.max(0, p - 0.52) * 1.45));

    const uiOpacity = Math.max(0, 1 - p * 1.65);
    dom.heroCornerLeft.style.transform = `translate3d(0, ${p * -32}px, 0)`;
    dom.heroCornerLeft.style.opacity = String(uiOpacity);
    dom.heroCornerRight.style.transform = `translate3d(0, ${p * -24}px, 0)`;
    dom.heroCornerRight.style.opacity = String(uiOpacity);

    dom.spLetters.forEach((letter, idx) => {
      const tx = currentSpotlightShift * letterDirs[idx] * 42;
      const ty = currentSpotlightShift * (idx % 2 === 0 ? -18 : 18);
      const rot = currentSpotlightShift * letterTilts[idx] * 0.65;
      letter.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotate(${rot.toFixed(2)}deg)`;
    });

    const objPos = `50% ${(50 + currentCraftShift).toFixed(2)}%`;
    dom.craftSlides.forEach((slide) => {
      slide.style.objectPosition = objPos;
    });

    if (dom.closingDriftWord) {
      dom.closingDriftWord.style.transform = `translate3d(${currentClosingDrift.toFixed(2)}px, -50%, 0)`;
    }

    if (dom.footerMonument) {
      dom.footerMonument.style.transform = `translate3d(${currentFooterDrift.toFixed(2)}px, 0, 0)`;
    }

    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

function initScrollReveals() {
  const nodes = Array.from(document.querySelectorAll('.reveal'));
  const settleNode = (node) => {
    node.classList.add('in-view');
    const delayStr = getComputedStyle(node).getPropertyValue('--delay').trim();
    const delayMs = delayStr.endsWith('s') ? parseFloat(delayStr) * 1000 : 0;
    setTimeout(() => {
      node.classList.add('is-settled');
    }, Math.max(150, delayMs + 950));
  };

  if (!('IntersectionObserver' in window)) {
    nodes.forEach(settleNode);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          settleNode(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );
  nodes.forEach((n) => io.observe(n));
}

function initSilkyCardPhysics() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduced || !finePointer) return;

  const states = dom.gameCards.map((card) => ({
    card,
    active: false,
    rx: 0,
    ry: 0,
    ty: 0,
    ix: 0,
    iy: 0,
    is: 1.02,
    tRx: 0,
    tRy: 0,
    tTy: 0,
    tIx: 0,
    tIy: 0,
    tIs: 1.02,
  }));

  let rafRunning = false;

  const tick = () => {
    let anyMoving = false;
    for (let i = 0; i < states.length; i += 1) {
      const s = states[i];
      s.rx += (s.tRx - s.rx) * 0.11;
      s.ry += (s.tRy - s.ry) * 0.11;
      s.ty += (s.tTy - s.ty) * 0.11;
      s.ix += (s.tIx - s.ix) * 0.1;
      s.iy += (s.tIy - s.iy) * 0.1;
      s.is += (s.tIs - s.is) * 0.09;

      const delta =
        Math.abs(s.tRx - s.rx) +
        Math.abs(s.tRy - s.ry) +
        Math.abs(s.tTy - s.ty) +
        Math.abs(s.tIs - s.is);

      if (s.active || delta > 0.015) {
        anyMoving = true;
        s.card.classList.add('is-settled');
        s.card.classList.toggle('is-tilting', s.active || Math.abs(s.ty) > 0.4);
        s.card.style.transform = `perspective(1100px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) translate3d(0, ${s.ty.toFixed(2)}px, 0)`;
        s.card.style.setProperty('--ix', `${s.ix.toFixed(2)}px`);
        s.card.style.setProperty('--iy', `${s.iy.toFixed(2)}px`);
        s.card.style.setProperty('--is', s.is.toFixed(4));
      } else if (s.card.classList.contains('is-tilting')) {
        s.card.classList.remove('is-tilting');
        s.card.style.transform = '';
        s.card.style.setProperty('--ix', '0px');
        s.card.style.setProperty('--iy', '0px');
        s.card.style.setProperty('--is', '1.02');
      }
    }

    if (anyMoving) {
      requestAnimationFrame(tick);
    } else {
      rafRunning = false;
    }
  };

  const wake = () => {
    if (!rafRunning) {
      rafRunning = true;
      requestAnimationFrame(tick);
    }
  };

  states.forEach((s) => {
    s.card.addEventListener('pointerenter', () => {
      s.active = true;
      s.tTy = -10;
      s.tIs = 1.09;
      wake();
    });

    s.card.addEventListener('pointermove', (e) => {
      const rect = s.card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      s.tRy = (nx - 0.5) * 6.5;
      s.tRx = (0.5 - ny) * 5.5;
      s.tIx = (0.5 - nx) * 10;
      s.tIy = (0.5 - ny) * 8;
      s.card.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      s.card.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      wake();
    });

    s.card.addEventListener('pointerleave', () => {
      s.active = false;
      s.tRx = 0;
      s.tRy = 0;
      s.tTy = 0;
      s.tIx = 0;
      s.tIy = 0;
      s.tIs = 1.02;
      wake();
    });
  });

  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

function initCustomCursor() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduced || !finePointer || !dom.vexaCursor || !dom.vcRing || !dom.vcDot) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let dx = mx;
  let dy = my;
  let visible = false;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      visible = true;
      rx = mx;
      ry = my;
      dx = mx;
      dy = my;
      dom.vexaCursor.classList.add('is-visible');
    }
    const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
    if (target) {
      const label = target.getAttribute('data-cursor') || '';
      if (dom.vcLabel) dom.vcLabel.textContent = label;
      dom.vexaCursor.classList.add('has-label');
    } else {
      dom.vexaCursor.classList.remove('has-label');
    }
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    visible = false;
    dom.vexaCursor.classList.remove('is-visible', 'has-label');
  });

  const loop = () => {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    dx += (mx - dx) * 0.4;
    dy += (my - dy) * 0.4;
    dom.vcRing.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    dom.vcDot.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

function initSpotlightRoulette() {
  if (!dom.spotlightStage || !dom.btnSpinGame) return;
  const order = Object.keys(GAME_META);
  let activeId = 'dodge';
  let spinning = false;

  const setSpotlight = (id, withPop = false) => {
    const meta = GAME_META[id];
    const sp = SPOTLIGHT_DATA[id];
    if (!meta || !sp) return;
    activeId = id;

    dom.spImgs.forEach((img) => {
      img.classList.toggle('active', img.dataset.spImg === id);
    });
    dom.spReelBtns.forEach((btn) => {
      const isCurrent = btn.dataset.spSelect === id;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });

    if (dom.spIndexReadout) dom.spIndexReadout.textContent = `${sp.num} / 06`;
    if (dom.spBigNum) dom.spBigNum.textContent = sp.num;
    if (dom.spCatLabel) dom.spCatLabel.textContent = `${meta.cat.toUpperCase()} · S26`;
    if (dom.spModeLabel) dom.spModeLabel.textContent = sp.engine;
    if (dom.spTagline) dom.spTagline.textContent = sp.tagline;
    if (dom.spTitle) dom.spTitle.textContent = meta.name;
    if (dom.spDesc) dom.spDesc.textContent = meta.desc;

    if (dom.spStatSpeed) dom.spStatSpeed.style.transform = `scaleX(${sp.speed / 100})`;
    if (dom.spStatSpeedVal) dom.spStatSpeedVal.textContent = `${sp.speed}%`;
    if (dom.spStatDiff) dom.spStatDiff.style.transform = `scaleX(${sp.diff / 100})`;
    if (dom.spStatDiffVal) dom.spStatDiffVal.textContent = `${sp.diff}%`;
    if (dom.spStatCombo) dom.spStatCombo.style.transform = `scaleX(${sp.combo / 100})`;
    if (dom.spStatComboVal) dom.spStatComboVal.textContent = `${sp.combo}%`;

    if (dom.spLaunchBtn) dom.spLaunchBtn.dataset.launchGame = id;
    if (dom.spRulesBtn) dom.spRulesBtn.dataset.infoGame = id;

    if (withPop) {
      dom.spotlightStage.classList.remove('is-landed');
      void dom.spotlightStage.offsetWidth;
      dom.spotlightStage.classList.add('is-landed');
    }
  };

  dom.spReelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (spinning) return;
      sfx.tone(520, 0.06, 'triangle', 0.06, 680);
      setSpotlight(btn.dataset.spSelect, true);
    });
  });

  if (dom.spPosterCard) {
    dom.spPosterCard.addEventListener('click', () => {
      if (spinning) return;
      selectGame(activeId, false);
      const target = document.getElementById('arena');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  dom.btnSpinGame.addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    dom.btnSpinGame.classList.add('is-spinning');
    dom.spotlightStage.classList.add('is-ticking');

    const candidates = order.filter((id) => id !== activeId);
    const targetId = candidates[Math.floor(Math.random() * candidates.length)];
    const startIdx = order.indexOf(activeId);
    const totalSteps = 10 + Math.floor(Math.random() * 4);
    let step = 0;

    const runStep = () => {
      step += 1;
      const isLast = step >= totalSteps;
      const nextId = isLast ? targetId : order[(startIdx + step) % order.length];
      setSpotlight(nextId, isLast);
      if (isLast) {
        dom.btnSpinGame.classList.remove('is-spinning');
        dom.spotlightStage.classList.remove('is-ticking');
        sfx.win();
        spinning = false;
      } else {
        sfx.tone(360 + step * 26, 0.05, 'triangle', 0.05);
        const delay = 62 + Math.pow(step / totalSteps, 2.2) * 195;
        setTimeout(runStep, delay);
      }
    };

    runStep();
  });

  setSpotlight(activeId, false);
}

function initCatalogFiltering() {
  let activeCategory = 'all';

  const applyFilters = () => {
    const query = dom.gameSearch.value.trim().toLowerCase();
    const sortBy = dom.gameSort.value;
    const cards = [...dom.gameCards];

    if (sortBy === 'difficulty') {
      cards.sort((a, b) => Number(b.dataset.difficulty) - Number(a.dataset.difficulty));
    } else if (sortBy === 'best') {
      cards.sort((a, b) => (appState.bests[b.dataset.game] || 0) - (appState.bests[a.dataset.game] || 0));
    } else {
      const order = Object.keys(GAME_META);
      cards.sort((a, b) => order.indexOf(a.dataset.game) - order.indexOf(b.dataset.game));
    }

    let visibleCount = 0;
    cards.forEach((card) => {
      dom.gamesGrid.appendChild(card);
      const matchesCat = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesQuery = !query || card.dataset.title.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query);
      const visible = matchesCat && matchesQuery;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    dom.gamesEmpty.hidden = visibleCount > 0;
  };

  dom.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.filter;
      dom.filterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });
      applyFilters();
    });
  });

  dom.gameSearch.addEventListener('input', applyFilters);
  dom.gameSort.addEventListener('change', applyFilters);
}

function bindEvents() {
  dom.mobileBtn.addEventListener('click', () => {
    const open = dom.nav.classList.toggle('is-open');
    dom.mobileBtn.setAttribute('aria-expanded', String(open));
  });

  dom.nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      dom.nav.classList.remove('is-open');
      dom.mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('[data-launch-game]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const id = el.dataset.launchGame;
      if (!GAME_META[id]) return;
      if (el.tagName === 'BUTTON') e.preventDefault();
      selectGame(id, false);
      const target = document.getElementById('arena');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-info-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.infoGame;
      const meta = GAME_META[id];
      if (!meta) return;
      rulesGameId = id;
      dom.rdCat.textContent = meta.cat.toUpperCase();
      dom.rdTitle.textContent = meta.name;
      dom.rdBody.textContent = meta.desc;
      dom.rdControls.textContent = meta.controls;
      dom.rulesDialog.showModal();
    });
  });

  dom.rdClose.addEventListener('click', () => dom.rulesDialog.close());
  dom.rdCancel.addEventListener('click', () => dom.rulesDialog.close());
  dom.rdPlay.addEventListener('click', () => {
    dom.rulesDialog.close();
    selectGame(rulesGameId, true);
    document.getElementById('arena').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  dom.dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectGame(btn.dataset.selectGame, false));
  });

  dom.btnStagePrimary.addEventListener('click', () => {
    if (arena.state === 'paused') {
      resumeCurrentGame();
    } else {
      startCurrentGame();
    }
  });

  dom.btnStageSecondary.addEventListener('click', () => startCurrentGame());

  dom.btnSound.addEventListener('click', (e) => {
    e.currentTarget.blur();
    sfx.enabled = !sfx.enabled;
    dom.iconSoundOn.hidden = !sfx.enabled;
    dom.iconSoundOff.hidden = sfx.enabled;
  });

  dom.btnPause.addEventListener('click', (e) => {
    e.currentTarget.blur();
    if (arena.state === 'playing') pauseCurrentGame();
    else if (arena.state === 'paused') resumeCurrentGame();
  });

  dom.btnRestart.addEventListener('click', (e) => {
    e.currentTarget.blur();
    startCurrentGame();
  });

  dom.btnUndo.addEventListener('click', (e) => {
    e.currentTarget.blur();
    undoVaultMove();
  });

  dom.board.addEventListener('click', (e) => {
    const memBtn = e.target.closest('[data-mem-idx]');
    if (memBtn && arena.activeId === 'memory') {
      handleMemoryClick(Number(memBtn.dataset.memIdx));
      return;
    }
    const rxBtn = e.target.closest('[data-reflex-idx]');
    if (rxBtn && arena.activeId === 'reflex') {
      handleReflexClick(Number(rxBtn.dataset.reflexIdx));
    }
  });

  dom.canvas.addEventListener('pointermove', (e) => {
    const rect = dom.canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * CANVAS_W;
    arena.pointerX = x;
    if (arena.activeId === 'breaker' && arena.breaker && arena.state === 'playing') {
      arena.breaker.paddleX = Math.max(16, Math.min(CANVAS_W - arena.breaker.paddleW - 16, x - arena.breaker.paddleW / 2));
    }
  });

  dom.touchDeck.querySelectorAll('[data-dir]').forEach((btn) => {
    const dir = btn.dataset.dir;
    const keyMap = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      arena.keysHeld.add(keyMap[dir]);
      handleDirectionInput(dir);
    });
    const release = () => arena.keysHeld.delete(keyMap[dir]);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointerleave', release);
  });

  dom.btnDashTouch.addEventListener('click', () => triggerDodgeDash());

  window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

    const dirMap = {
      ArrowUp: 'up',
      KeyW: 'up',
      ArrowDown: 'down',
      KeyS: 'down',
      ArrowLeft: 'left',
      KeyA: 'left',
      ArrowRight: 'right',
      KeyD: 'right',
    };

    if (dirMap[e.code]) {
      if (arena.state === 'playing') {
        e.preventDefault();
        if (!arena.keysHeld.has(e.code)) {
          handleDirectionInput(dirMap[e.code]);
        }
        arena.keysHeld.add(e.code);
      }
      return;
    }

    if (e.code === 'Space') {
      if (arena.state === 'playing' && arena.activeId === 'dodge') {
        e.preventDefault();
        if (!arena.keysHeld.has('Space')) triggerDodgeDash();
        arena.keysHeld.add('Space');
      }
      return;
    }

    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (arena.state === 'playing') pauseCurrentGame();
      else if (arena.state === 'paused') resumeCurrentGame();
    } else if (e.code === 'KeyR' && (arena.state === 'playing' || arena.state === 'paused' || arena.state === 'gameover')) {
      startCurrentGame();
    } else if (e.code === 'KeyM') {
      sfx.enabled = !sfx.enabled;
      dom.iconSoundOn.hidden = !sfx.enabled;
      dom.iconSoundOff.hidden = sfx.enabled;
    } else if (e.code === 'KeyU' && arena.activeId === 'vault2048') {
      undoVaultMove();
    }
  });

  window.addEventListener('keyup', (e) => {
    arena.keysHeld.delete(e.code);
  });

  window.addEventListener('blur', () => {
    arena.keysHeld.clear();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) arena.keysHeld.clear();
  });

  dom.craftTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.craft);
      dom.craftTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      dom.craftSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === idx);
      });
      if (CRAFT_CAPTIONS[idx]) {
        dom.craftCapLabel.textContent = CRAFT_CAPTIONS[idx].label;
        dom.craftCapTitle.textContent = CRAFT_CAPTIONS[idx].title;
      }
    });
  });

  dom.boardTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentBoardFilter = tab.dataset.boardFilter;
      dom.boardTabs.forEach((t) => t.classList.toggle('active', t === tab));
      renderLeaderboard();
    });
  });

  dom.cupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nick = dom.playerNick.value.trim();
    const fav = dom.playerFav.value;
    if (nick.length < 2) {
      dom.cupFeedback.textContent = 'Iltimos, kamida 2 ta harfdan iborat o‘yinchi nomini kiriting.';
      dom.cupFeedback.classList.add('is-error');
      dom.playerNick.focus();
      return;
    }
    const totalScore = Object.values(appState.bests).reduce((a, b) => a + (Number(b) || 0), 0);
    const favScore = appState.bests[fav] || 0;
    const submittedScore = Math.max(favScore, totalScore, 150);

    const existing = appState.userEntries.find((item) => item.name.toLowerCase() === nick.toLowerCase());
    if (existing) {
      existing.score = Math.max(existing.score, submittedScore);
      existing.game = fav;
    } else {
      appState.userEntries.push({ name: nick, game: fav, score: submittedScore, isUser: true });
    }
    appState.registered = true;
    saveStoredState();
    updateAchievementsUI();
    renderLeaderboard();

    dom.cupFeedback.classList.remove('is-error');
    dom.cupFeedback.textContent = `${nick} (${formatNum(submittedScore)} ball) haftalik kubok jadvaliga qo‘shildi!`;
    dom.playerNick.value = '';
    sfx.win();
  });
}

initIntroCurtain();
initConnectedScrollChoreography();
initScrollReveals();
initSilkyCardPhysics();
initCustomCursor();
initSpotlightRoulette();
initCatalogFiltering();
bindEvents();
updateBestScoresUI();
renderLeaderboard();
selectGame('serpent', false);
