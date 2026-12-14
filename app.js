import {
  CATEGORIES,
  PLAYERS,
  SPICE_LEVELS,
  TONES,
  FREE_SPACE_SUGGESTIONS,
  PREDICTIONS,
  PRESETS
} from './data/predictions.js';
import {
  encodeGroupToHash,
  decodeGroupFromHash,
  createGroupManager
} from './group.js';

const STORAGE_KEY = 'bingo2027_cards_v1';
const THEME_KEY = 'bingo2027_theme_v1';
const CENTER_IDX = 12;

const BINGO_LINES = [
  // Rows
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24],
  // Columns
  [0, 5, 10, 15, 20],
  [1, 6, 11, 16, 21],
  [2, 7, 12, 17, 22],
  [3, 8, 13, 18, 23],
  [4, 9, 14, 19, 24],
  // Diagonals
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20]
];

const PREDICTION_MAP = new Map(PREDICTIONS.map(p => [p.id, p]));
const CATEGORY_MAP = new Map(CATEGORIES.map(c => [c.id, c]));
const TONE_MAP = new Map(TONES.map(t => [t.id, t]));

// =========================================================
// State
// =========================================================
let cards = [];
let activeCardId = null;
let mode = 'build'; // 'build' | 'play' | 'group'
let selectedSlot = null;
let activeCategory = 'all';
let activePlayer = 'all';
let activeSpice = 'all';
let activeTone = 'all';
let hideOnCard = false;
let sortOrder = 'default'; // 'default' | 'plausible' | 'wildest'
let searchQuery = '';
let modalCellIdx = null;
let lastBingoCount = 0;

function createEmptyCard(name = 'My 2027 Bingo Card') {
  const slots = new Array(25).fill(null);
  slots[CENTER_IDX] = 'FREE';
  return {
    id: 'card_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    name,
    freeText: FREE_SPACE_SUGGESTIONS[0],
    slots,
    stamps: { [CENTER_IDX]: { stamped: true, date: '', note: '' } },
    custom: {} // customId -> { id, title, category, spice, source, detail }
  };
}

function getActiveCard() {
  return cards.find(c => c.id === activeCardId) || cards[0];
}

function getPrediction(card, id) {
  if (!id || id === 'FREE') return null;
  return PREDICTION_MAP.get(id) || (card.custom && card.custom[id]) || null;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cards, activeCardId }));
  } catch (e) {
    console.warn('Could not save to localStorage:', e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.cards) && parsed.cards.length > 0) {
        cards = parsed.cards;
        activeCardId = parsed.activeCardId || cards[0].id;
        return;
      }
    }
  } catch (e) {
    console.warn('Could not parse saved cards:', e);
  }
  const starter = createEmptyCard('My 2027 Bingo Card');
  // Pre-fill with Balanced 2027 Chaos so first-time visitors immediately see a fun board
  const picked = PRESETS[0].pick();
  let pIdx = 0;
  for (let i = 0; i < 25; i++) {
    if (i === CENTER_IDX) continue;
    starter.slots[i] = picked[pIdx++] || null;
  }
  cards = [starter];
  activeCardId = starter.id;
  saveState();
}

// =========================================================
// URL Share Encoding / Decoding
// =========================================================
function encodeCardToHash(card) {
  const payload = {
    n: card.name,
    f: card.freeText,
    s: card.slots,
    m: card.stamps,
    c: card.custom
  };
  const json = JSON.stringify(payload);
  const b64 = btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return '#card=' + b64;
}

function decodeCardFromHash(hashOrUrl) {
  if (typeof hashOrUrl !== 'string') return null;
  const idx = hashOrUrl.indexOf('#card=');
  if (idx === -1) return null;
  try {
    let b64 = hashOrUrl.slice(idx + 6).trim().replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const json = decodeURIComponent(escape(atob(b64)));
    const payload = JSON.parse(json);
    if (!Array.isArray(payload.s) || payload.s.length !== 25) return null;
    return payload;
  } catch (e) {
    console.warn('Invalid shared card hash:', e);
    return null;
  }
}

function addImportedCard(payload) {
  const imported = createEmptyCard(payload.n || 'Shared 2027 Card');
  imported.freeText = payload.f || FREE_SPACE_SUGGESTIONS[0];
  imported.slots = [...payload.s];
  imported.slots[CENTER_IDX] = 'FREE';
  imported.stamps = payload.m ? { ...payload.m } : { [CENTER_IDX]: { stamped: true, date: '', note: '' } };
  imported.stamps[CENTER_IDX] = { stamped: true, date: '', note: '' };
  imported.custom = payload.c ? { ...payload.c } : {};
  cards.unshift(imported);
  return imported;
}

function tryLoadFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#group=')) {
    const payloads = decodeGroupFromHash(hash);
    if (!payloads || payloads.length === 0) return false;
    // Import in reverse so order matches original
    let firstImported = null;
    for (let i = payloads.length - 1; i >= 0; i--) {
      firstImported = addImportedCard(payloads[i]);
    }
    if (firstImported) activeCardId = firstImported.id;
    saveState();
    setMode('group');
    showToast(`👥 Loaded ${payloads.length} cards from shared Group Arena link!`);
    return true;
  }

  if (!hash.startsWith('#card=')) return false;
  const payload = decodeCardFromHash(hash);
  if (!payload) return false;

  const imported = addImportedCard(payload);
  activeCardId = imported.id;
  saveState();
  const filledCount = imported.slots.filter((x, i) => i !== CENTER_IDX && x).length;
  if (filledCount === 24) {
    setMode('play');
  }
  showToast(`Loaded "${imported.name}" from shared link!`);
  return true;
}

// =========================================================
// Bingo Detection & Confetti
// =========================================================
function computeBingos(card) {
  const winningCells = new Set();
  let count = 0;
  for (const line of BINGO_LINES) {
    const complete = line.every(idx => {
      if (idx === CENTER_IDX) return true;
      return Boolean(card.slots[idx] && card.stamps[idx]?.stamped);
    });
    if (complete) {
      count++;
      line.forEach(idx => winningCells.add(idx));
    }
  }
  return { count, winningCells };
}

function fireConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#38bdf8', '#a855f7', '#fbbf24', '#22c55e', '#fb7185', '#f97316'];
  const pieces = Array.from({ length: 130 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 7 + Math.random() * 7,
    h: 5 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 5,
    vy: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.rot += p.vrot;
      if (p.y < canvas.height + 30) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    frame++;
    if (alive && frame < 180) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

// =========================================================
// UI Helpers
// =========================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function setMode(newMode) {
  mode = newMode;
  selectedSlot = null;
  const ws = document.getElementById('workspace');
  const btnBuild = document.getElementById('btn-mode-build');
  const btnPlay = document.getElementById('btn-mode-play');
  const btnGroup = document.getElementById('btn-mode-group');
  const groupView = document.getElementById('group-view');
  const presetStrip = document.getElementById('preset-strip');
  const hint = document.getElementById('board-hint');

  ws.classList.toggle('play-mode', mode === 'play');
  ws.classList.toggle('group-mode', mode === 'group');
  groupView.classList.toggle('hidden', mode !== 'group');

  btnBuild.classList.toggle('active', mode === 'build');
  btnBuild.setAttribute('aria-selected', String(mode === 'build'));
  btnPlay.classList.toggle('active', mode === 'play');
  btnPlay.setAttribute('aria-selected', String(mode === 'play'));
  btnGroup.classList.toggle('active', mode === 'group');
  btnGroup.setAttribute('aria-selected', String(mode === 'group'));

  if (mode === 'play') {
    presetStrip.style.display = 'none';
    hint.textContent = 'Play Mode: Click any square as events happen in 2027 to stamp it, add date/receipts, and chase BINGO!';
    renderBoard();
  } else if (mode === 'group') {
    groupManager.renderGroupView();
  } else {
    presetStrip.style.display = 'flex';
    hint.textContent = 'Build Mode: Click predictions on the right to add, click a board square to target/inspect, or drag tiles to reorder.';
    renderBoard();
  }
}

// =========================================================
// Rendering
// =========================================================
function renderPresets() {
  const strip = document.getElementById('preset-strip');
  strip.innerHTML = '<span class="preset-label">Quick Mix:</span>';
  for (const preset of PRESETS) {
    const btn = document.createElement('button');
    btn.className = 'preset-chip';
    btn.textContent = preset.name;
    btn.title = preset.description;
    btn.addEventListener('click', () => applyPreset(preset));
    strip.appendChild(btn);
  }
}

function applyPreset(preset) {
  const card = getActiveCard();
  const picked = preset.pick();
  let pIdx = 0;
  for (let i = 0; i < 25; i++) {
    if (i === CENTER_IDX) continue;
    card.slots[i] = picked[pIdx++] || null;
    delete card.stamps[i];
  }
  selectedSlot = null;
  lastBingoCount = 0;
  saveState();
  renderAll();
  showToast(`Loaded "${preset.name}" mix!`);
}

function renderSavedCardsBar() {
  const select = document.getElementById('saved-cards-select');
  select.innerHTML = '';
  for (const c of cards) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name || 'Untitled Card';
    if (c.id === activeCardId) opt.selected = true;
    select.appendChild(opt);
  }
  document.getElementById('btn-delete-card').disabled = cards.length <= 1;
  const badge = document.getElementById('group-count-badge');
  if (badge) badge.textContent = String(cards.length);
}

function renderBoard() {
  const card = getActiveCard();
  const grid = document.getElementById('bingo-grid');
  grid.innerHTML = '';

  const nameInput = document.getElementById('card-name-input');
  if (document.activeElement !== nameInput) {
    nameInput.value = card.name;
  }

  const { count: bingoCount, winningCells } = computeBingos(card);
  if (bingoCount > lastBingoCount) {
    fireConfetti();
    showToast(`🎉 BINGO!! You hit ${bingoCount} line${bingoCount > 1 ? 's' : ''} in 2027!`);
  }
  lastBingoCount = bingoCount;

  let filledCount = 0;
  let stampedCount = 1; // Free space counts as 1

  for (let i = 0; i < 25; i++) {
    const cell = document.createElement('div');
    cell.className = 'bingo-cell';
    cell.dataset.index = i;
    cell.setAttribute('role', 'gridcell');

    const isFree = i === CENTER_IDX;
    const predId = card.slots[i];
    const pred = getPrediction(card, predId);
    const stamp = card.stamps[i];
    const isStamped = isFree || Boolean(pred && stamp?.stamped);

    if (!isFree && pred) filledCount++;
    if (!isFree && isStamped) stampedCount++;

    if (isFree) {
      cell.classList.add('free-space', 'stamped');
      cell.innerHTML = `
        <div class="cell-title">${escapeHtml(card.freeText)}</div>
        <div class="cell-footer"><span>⭐ 2027 · Click to edit</span></div>
      `;
    } else if (!pred) {
      cell.classList.add('empty');
      cell.innerHTML = `<div style="font-size:0.74rem; font-weight:700;">+ Pick<br/>Prediction</div>`;
    } else {
      const cat = CATEGORY_MAP.get(pred.category);
      const spice = SPICE_LEVELS[pred.spice] || SPICE_LEVELS.plausible;
      cell.style.setProperty('--cat-color', cat?.color || '#38bdf8');
      if (isStamped) cell.classList.add('stamped');
      cell.innerHTML = `
        <span class="cell-cat-dot" style="background:${cat?.color || '#38bdf8'};" title="${escapeHtml(cat?.label || '')}"></span>
        <button class="cell-remove" title="Remove from card" aria-label="Remove tile">×</button>
        <div class="cell-title" title="${escapeHtml(pred.title)}">${escapeHtml(pred.title)}</div>
        <div class="cell-footer">
          ${stamp?.stamped && stamp?.date
            ? `<span style="color:var(--success); font-weight:700;">📅 ${escapeHtml(stamp.date)}</span>`
            : `<span>${spice.emoji} ${escapeHtml(pred.source || '')}</span>`}
        </div>
      `;

      // Remove button (Build mode)
      const rmBtn = cell.querySelector('.cell-remove');
      rmBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        card.slots[i] = null;
        delete card.stamps[i];
        if (selectedSlot === i) selectedSlot = null;
        saveState();
        renderAll();
      });

      // Drag and drop in Build mode
      if (mode === 'build') {
        cell.draggable = true;
        cell.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', String(i));
        });
      }
    }

    if (winningCells.has(i)) {
      cell.classList.add('in-bingo-line');
    }
    if (mode === 'build' && selectedSlot === i) {
      cell.classList.add('selected-slot');
    }

    // Drag-over / drop for swapping any two non-center cells
    if (mode === 'build' && !isFree) {
      cell.addEventListener('dragover', (e) => {
        e.preventDefault();
        cell.classList.add('drag-over');
      });
      cell.addEventListener('dragleave', () => cell.classList.remove('drag-over'));
      cell.addEventListener('drop', (e) => {
        e.preventDefault();
        cell.classList.remove('drag-over');
        const fromIdx = Number(e.dataTransfer.getData('text/plain'));
        if (Number.isNaN(fromIdx) || fromIdx === i || fromIdx === CENTER_IDX) return;
        const tmpSlot = card.slots[i];
        const tmpStamp = card.stamps[i];
        card.slots[i] = card.slots[fromIdx];
        card.stamps[i] = card.stamps[fromIdx];
        card.slots[fromIdx] = tmpSlot;
        card.stamps[fromIdx] = tmpStamp;
        saveState();
        renderBoard();
      });
    }

    cell.addEventListener('click', () => handleCellClick(i));
    grid.appendChild(cell);
  }

  document.getElementById('stat-filled').innerHTML = `Filled: <strong>${filledCount}/24</strong>`;
  document.getElementById('stat-stamped').innerHTML = `Stamped: <strong>${stampedCount}/25</strong>`;
  const bingoPill = document.getElementById('stat-bingos');
  bingoPill.innerHTML = `BINGOs: <strong>${bingoCount}</strong>`;
  bingoPill.classList.toggle('bingo-hit', bingoCount > 0);

  const progressFill = document.getElementById('card-progress-fill');
  if (progressFill) {
    const pct = mode === 'play'
      ? Math.round((stampedCount / 25) * 100)
      : Math.round((filledCount / 24) * 100);
    progressFill.style.width = `${pct}%`;
  }
}

function handleCellClick(idx) {
  const card = getActiveCard();
  if (idx === CENTER_IDX) {
    openTileModal(idx);
    return;
  }
  const pred = getPrediction(card, card.slots[idx]);
  if (mode === 'play') {
    if (!pred) {
      showToast('Empty square — switch to Build Card to fill it!');
      return;
    }
    openTileModal(idx);
  } else {
    // Build mode: clicking selects the slot for targeted replacement, or opens detail if already selected
    if (selectedSlot === idx && pred) {
      openTileModal(idx);
    } else {
      selectedSlot = idx;
      renderBoard();
      if (!pred) {
        showToast('Slot selected! Click any prediction on the right to place it here.');
      } else {
        showToast('Slot selected! Click a prediction to swap, or click this square again for details.');
      }
    }
  }
}

function renderFilters() {
  const catContainer = document.getElementById('category-pills');
  catContainer.innerHTML = '';

  const allPill = document.createElement('button');
  allPill.className = 'filter-pill' + (activeCategory === 'all' ? ' active' : '');
  allPill.textContent = '✨ All';
  allPill.addEventListener('click', () => {
    activeCategory = 'all';
    activePlayer = 'all';
    renderFilters();
    renderBank();
  });
  catContainer.appendChild(allPill);

  for (const cat of CATEGORIES) {
    const pill = document.createElement('button');
    pill.className = 'filter-pill' + (activeCategory === cat.id ? ' active' : '');
    pill.style.setProperty('--pill-color', cat.color);
    pill.textContent = `${cat.emoji} ${cat.label}`;
    pill.title = cat.description;
    pill.addEventListener('click', () => {
      activeCategory = cat.id;
      if (cat.id !== 'players') activePlayer = 'all';
      renderFilters();
      renderBank();
    });
    catContainer.appendChild(pill);
  }

  // Player Subsections bar
  const playerBar = document.getElementById('player-subbar');
  if (activeCategory === 'players') {
    playerBar.classList.remove('hidden');
    playerBar.innerHTML = '<span class="filter-group-label">Player:</span>';
    const allP = document.createElement('button');
    allP.className = 'filter-pill' + (activePlayer === 'all' ? ' active' : '');
    allP.style.setProperty('--pill-color', '#c084fc');
    allP.textContent = '🎭 All Players';
    allP.addEventListener('click', () => {
      activePlayer = 'all';
      renderFilters();
      renderBank();
    });
    playerBar.appendChild(allP);

    for (const p of PLAYERS) {
      const btn = document.createElement('button');
      btn.className = 'filter-pill' + (activePlayer === p.id ? ' active' : '');
      btn.style.setProperty('--pill-color', '#c084fc');
      btn.textContent = `${p.emoji} ${p.name}`;
      btn.title = p.tag;
      btn.addEventListener('click', () => {
        activePlayer = p.id;
        renderFilters();
        renderBank();
      });
      playerBar.appendChild(btn);
    }
  } else {
    playerBar.classList.add('hidden');
  }

  // Cross-cutting Vibe bar
  const vibeBar = document.getElementById('vibe-bar');
  if (vibeBar) {
    vibeBar.innerHTML = '';
    const anyVibe = document.createElement('button');
    anyVibe.className = 'filter-pill vibe-pill' + (activeTone === 'all' ? ' active' : '');
    anyVibe.textContent = 'Any Vibe';
    anyVibe.addEventListener('click', () => {
      activeTone = 'all';
      renderFilters();
      renderBank();
    });
    vibeBar.appendChild(anyVibe);

    for (const t of TONES) {
      const btn = document.createElement('button');
      btn.className = 'filter-pill vibe-pill' + (activeTone === t.id ? ' active' : '');
      btn.style.setProperty('--pill-color', t.color);
      btn.textContent = `${t.emoji} ${t.label}`;
      btn.title = t.description;
      btn.addEventListener('click', () => {
        activeTone = activeTone === t.id ? 'all' : t.id;
        renderFilters();
        renderBank();
      });
      vibeBar.appendChild(btn);
    }
  }

  // Spice / Likelihood pills bar (unified with Topic & Vibe)
  const spiceBar = document.getElementById('spice-bar');
  if (spiceBar) {
    spiceBar.innerHTML = '';
    const anySpice = document.createElement('button');
    anySpice.className = 'filter-pill vibe-pill' + (activeSpice === 'all' ? ' active' : '');
    anySpice.textContent = 'Any Spice';
    anySpice.addEventListener('click', () => {
      activeSpice = 'all';
      renderFilters();
      renderBank();
    });
    spiceBar.appendChild(anySpice);

    for (const [id, info] of Object.entries(SPICE_LEVELS)) {
      const btn = document.createElement('button');
      btn.className = 'filter-pill vibe-pill' + (activeSpice === id ? ' active' : '');
      btn.style.setProperty('--pill-color', info.color);
      btn.textContent = `${info.emoji} ${info.label}`;
      btn.addEventListener('click', () => {
        activeSpice = activeSpice === id ? 'all' : id;
        renderFilters();
        renderBank();
      });
      spiceBar.appendChild(btn);
    }
  }

  // View & Sort controls bar
  const viewBar = document.getElementById('view-bar');
  if (viewBar) {
    viewBar.innerHTML = '';
    const unpickedBtn = document.createElement('button');
    unpickedBtn.className = 'filter-pill vibe-pill' + (hideOnCard ? ' active' : '');
    unpickedBtn.style.setProperty('--pill-color', '#22c55e');
    unpickedBtn.textContent = '👁️ Unpicked Only';
    unpickedBtn.title = 'Hide predictions already placed on your board';
    unpickedBtn.addEventListener('click', () => {
      hideOnCard = !hideOnCard;
      renderFilters();
      renderBank();
    });
    viewBar.appendChild(unpickedBtn);

    const sortBtn = document.createElement('button');
    sortBtn.className = 'filter-pill vibe-pill' + (sortOrder !== 'default' ? ' active' : '');
    sortBtn.style.setProperty('--pill-color', '#38bdf8');
    sortBtn.textContent =
      sortOrder === 'plausible' ? '🟢 Plausible First' :
      sortOrder === 'wildest'   ? '🔴 Wildest First' :
      '↕️ Sort: Default';
    sortBtn.title = 'Cycle sort order: Default → Most Plausible → Wildest First';
    sortBtn.addEventListener('click', () => {
      sortOrder = sortOrder === 'default' ? 'plausible' : sortOrder === 'plausible' ? 'wildest' : 'default';
      renderFilters();
      renderBank();
    });
    viewBar.appendChild(sortBtn);

    const hasFilters = activeCategory !== 'all' || activePlayer !== 'all' || activeTone !== 'all' || activeSpice !== 'all' || hideOnCard || sortOrder !== 'default' || searchQuery.trim() !== '';
    if (hasFilters) {
      const resetBtn = document.createElement('button');
      resetBtn.className = 'filter-pill vibe-pill reset-pill';
      resetBtn.textContent = '✕ Reset';
      resetBtn.title = 'Clear all active filters';
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        activePlayer = 'all';
        activeTone = 'all';
        activeSpice = 'all';
        hideOnCard = false;
        sortOrder = 'default';
        searchQuery = '';
        const searchEl = document.getElementById('bank-search');
        if (searchEl) searchEl.value = '';
        renderFilters();
        renderBank();
      });
      viewBar.appendChild(resetBtn);
    }
  }
}

function getAllBankPredictions(card) {
  const customList = Object.values(card.custom || {});
  return [...customList, ...PREDICTIONS];
}

function renderBank() {
  const card = getActiveCard();
  const listEl = document.getElementById('bank-list');
  const onBoardSet = new Set(card.slots.filter(Boolean));
  const q = searchQuery.trim().toLowerCase();

  const items = getAllBankPredictions(card).filter(p => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (activeCategory === 'players' && activePlayer !== 'all' && p.player !== activePlayer) return false;
    if (activeSpice !== 'all' && p.spice !== activeSpice) return false;
    if (activeTone !== 'all' && (p.tone || 'disruptive') !== activeTone) return false;
    if (hideOnCard && onBoardSet.has(p.id)) return false;
    if (q) {
      const hay = `${p.title} ${p.detail || ''} ${p.source || ''} ${p.player || ''} ${p.tone || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortOrder === 'plausible') {
    items.sort((a, b) => (SPICE_LEVELS[a.spice]?.rank || 2) - (SPICE_LEVELS[b.spice]?.rank || 2));
  } else if (sortOrder === 'wildest') {
    items.sort((a, b) => (SPICE_LEVELS[b.spice]?.rank || 2) - (SPICE_LEVELS[a.spice]?.rank || 2));
  }

  document.getElementById('bank-count').textContent = `(${items.length})`;
  listEl.innerHTML = '';

  if (items.length === 0) {
    listEl.innerHTML = `<div style="padding:24px; text-align:center; color:var(--text-muted); font-size:0.85rem;">No predictions match that filter. Try clearing search or click <strong>+ Custom</strong> to add your own!</div>`;
    return;
  }

  for (const p of items) {
    const isOnBoard = onBoardSet.has(p.id);
    const cat = CATEGORY_MAP.get(p.category);
    const spice = SPICE_LEVELS[p.spice] || SPICE_LEVELS.plausible;
    const tone = TONE_MAP.get(p.tone);

    const item = document.createElement('div');
    item.className = 'bank-item' + (isOnBoard ? ' on-board' : '');
    item.innerHTML = `
      <div class="bank-item-top">
        <div class="bank-item-title">${escapeHtml(p.title)}</div>
        <span class="bank-item-action">${isOnBoard ? '✓ On Card' : '+ Add'}</span>
      </div>
      ${p.detail ? `<div class="bank-item-detail">${escapeHtml(p.detail)}</div>` : ''}
      <div class="bank-item-tags">
        <span class="mini-tag" style="border-color:${cat?.color || 'var(--border)'};">${cat?.emoji || '✨'} ${escapeHtml(cat?.label || p.category)}</span>
        <span class="mini-tag">${spice.emoji} ${spice.label}</span>
        ${tone ? `<span class="mini-tag">${tone.emoji} ${tone.label}</span>` : ''}
        ${p.source ? `<span class="mini-tag">${escapeHtml(p.source)}</span>` : ''}
      </div>
    `;
    item.addEventListener('click', () => togglePredictionOnBoard(p.id));
    listEl.appendChild(item);
  }
}

function togglePredictionOnBoard(predId) {
  const card = getActiveCard();
  const existingIdx = card.slots.indexOf(predId);

  if (existingIdx !== -1 && existingIdx !== CENTER_IDX) {
    // Remove if already on board
    card.slots[existingIdx] = null;
    delete card.stamps[existingIdx];
    saveState();
    renderAll();
    return;
  }

  // Place into selectedSlot if one is chosen, otherwise first empty slot
  let targetIdx = selectedSlot !== null && selectedSlot !== CENTER_IDX
    ? selectedSlot
    : card.slots.findIndex((val, i) => i !== CENTER_IDX && !val);

  if (targetIdx === -1) {
    showToast('Card is full (24/24)! Click any square on the board to select a slot to swap.');
    return;
  }

  card.slots[targetIdx] = predId;
  delete card.stamps[targetIdx];
  selectedSlot = null;
  saveState();
  renderAll();
}

function renderAll() {
  renderSavedCardsBar();
  renderBoard();
  renderBank();
  if (mode === 'group') {
    groupManager.renderGroupView();
  }
}

// =========================================================
// Tile Inspect / Stamp Modal
// =========================================================
function openTileModal(idx) {
  modalCellIdx = idx;
  const card = getActiveCard();
  const backdrop = document.getElementById('tile-modal-backdrop');
  const titleEl = document.getElementById('tile-modal-title');
  const subEl = document.getElementById('tile-modal-sub');
  const tagsEl = document.getElementById('tile-modal-tags');
  const freeEditor = document.getElementById('free-space-editor');
  const stampFields = document.getElementById('stamp-fields');
  const btnSaveFree = document.getElementById('btn-modal-save-free');
  const btnToggleStamp = document.getElementById('btn-modal-toggle-stamp');
  const btnRemove = document.getElementById('btn-modal-remove');

  if (idx === CENTER_IDX) {
    titleEl.textContent = '⭐ Center FREE SPACE';
    subEl.textContent = 'Pick a fun default or type your group’s own guaranteed 2027 moment.';
    tagsEl.innerHTML = '';
    freeEditor.style.display = 'block';
    stampFields.style.display = 'none';
    btnSaveFree.style.display = 'inline-flex';
    btnToggleStamp.style.display = 'none';
    btnRemove.style.display = 'none';

    const input = document.getElementById('free-space-input');
    input.value = card.freeText;
    const chips = document.getElementById('free-space-chips');
    chips.innerHTML = '';
    for (const sug of FREE_SPACE_SUGGESTIONS) {
      const b = document.createElement('button');
      b.className = 'preset-chip';
      b.type = 'button';
      b.textContent = sug.replace(/^FREE SPACE:\s*/, '');
      b.addEventListener('click', () => { input.value = sug; });
      chips.appendChild(b);
    }
  } else {
    const pred = getPrediction(card, card.slots[idx]);
    if (!pred) return;
    const cat = CATEGORY_MAP.get(pred.category);
    const spice = SPICE_LEVELS[pred.spice] || SPICE_LEVELS.plausible;
    const stamp = card.stamps[idx] || { stamped: false, date: '', note: '' };

    titleEl.textContent = pred.title;
    subEl.textContent = pred.detail || 'Custom 2027 prediction.';
    tagsEl.innerHTML = `
      <span class="mini-tag" style="border-color:${cat?.color || 'var(--border)'};">${cat?.emoji || '✨'} ${escapeHtml(cat?.label || pred.category)}</span>
      <span class="mini-tag">${spice.emoji} ${spice.label}</span>
      ${pred.source ? `<span class="mini-tag">Source: ${escapeHtml(pred.source)}</span>` : ''}
    `;

    freeEditor.style.display = 'none';
    stampFields.style.display = 'block';
    btnSaveFree.style.display = 'none';
    btnToggleStamp.style.display = 'inline-flex';
    btnRemove.style.display = mode === 'build' ? 'inline-flex' : 'none';

    document.getElementById('stamp-date-input').value = stamp.date || new Date().toISOString().slice(0, 10);
    document.getElementById('stamp-note-input').value = stamp.note || '';

    if (stamp.stamped) {
      btnToggleStamp.textContent = '↩️ Unstamp (Didn’t Happen Yet)';
      btnToggleStamp.className = 'btn btn-danger';
    } else {
      btnToggleStamp.textContent = '✓ Stamp: It Happened!';
      btnToggleStamp.className = 'btn btn-success';
    }
  }

  backdrop.classList.add('open');
}

function closeTileModal() {
  document.getElementById('tile-modal-backdrop').classList.remove('open');
  modalCellIdx = null;
}

// =========================================================
// High-Res PNG Renderer (Canvas)
// =========================================================
function exportCardAsPng() {
  const card = getActiveCard();
  const canvas = document.createElement('canvas');
  const W = 1400;
  const H = 1620;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#0b0f19');
  grad.addColorStop(1, '#141c31');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Header
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 54px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(card.name || 'My 2027 Bingo Card', W / 2, 92);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 24px Inter, sans-serif';
  ctx.fillText('2027 WORLD PREDICTIONS BINGO  ·  AI 2027 × MOONSHOTS × FOURTH TURNING', W / 2, 138);

  // 2-0-2-7-! banner
  const pad = 60;
  const gap = 16;
  const cellW = (W - pad * 2 - gap * 4) / 5;
  const letters = ['2', '0', '2', '7', '!'];
  for (let c = 0; c < 5; c++) {
    const x = pad + c * (cellW + gap);
    const y = 175;
    roundRect(ctx, x, y, cellW, 64, 14);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 36px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letters[c], x + cellW / 2, y + 34);
  }

  // Grid 5x5
  const { winningCells } = computeBingos(card);
  const startY = 260;
  const cellH = cellW;

  for (let i = 0; i < 25; i++) {
    const r = Math.floor(i / 5);
    const c = i % 5;
    const x = pad + c * (cellW + gap);
    const y = startY + r * (cellH + gap);
    const isFree = i === CENTER_IDX;
    const pred = getPrediction(card, card.slots[i]);
    const isStamped = isFree || Boolean(pred && card.stamps[i]?.stamped);
    const isWin = winningCells.has(i);

    roundRect(ctx, x, y, cellW, cellH, 18);
    if (isFree) {
      const fg = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
      fg.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
      fg.addColorStop(1, 'rgba(168, 85, 247, 0.28)');
      ctx.fillStyle = fg;
    } else if (isStamped) {
      ctx.fillStyle = 'rgba(34, 197, 94, 0.20)';
    } else {
      ctx.fillStyle = '#171f33';
    }
    ctx.fill();

    ctx.strokeStyle = isWin ? '#fbbf24' : (isStamped ? '#22c55e' : 'rgba(148, 163, 184, 0.26)');
    ctx.lineWidth = isWin ? 4 : 2;
    ctx.stroke();

    // Category dot
    if (!isFree && pred) {
      const cat = CATEGORY_MAP.get(pred.category);
      ctx.beginPath();
      ctx.arc(x + 22, y + 22, 7, 0, Math.PI * 2);
      ctx.fillStyle = cat?.color || '#38bdf8';
      ctx.fill();
    }

    // Stamp badge
    if (isStamped) {
      ctx.fillStyle = isFree ? '#fbbf24' : '#22c55e';
      roundRect(ctx, x + cellW - 96, y + 12, 84, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#052e16';
      ctx.font = '900 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isFree ? '★ FREE' : '✓ HIT', x + cellW - 54, y + 24);
    }

    // Text
    const text = isFree ? card.freeText : (pred ? pred.title : '(Empty)');
    ctx.fillStyle = pred || isFree ? '#f8fafc' : '#475569';
    ctx.font = '700 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawWrappedText(ctx, text, x + cellW / 2, y + cellH / 2 + 4, cellW - 28, 25, 5);

    // Source footer
    if (!isFree && pred?.source) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 13px Inter, sans-serif';
      ctx.fillText(pred.source, x + cellW / 2, y + cellH - 18);
    }
  }

  // Footer credit
  ctx.fillStyle = '#64748b';
  ctx.font = '600 19px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Build your own at ane0phyte.github.io/2027-bingo', W / 2, H - 36);

  const link = document.createElement('a');
  const safeName = (card.name || '2027-bingo').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.download = `${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Downloaded high-res PNG bingo card!');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrappedText(ctx, text, cx, cy, maxWidth, lineHeight, maxLines) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? current + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  const clipped = lines.slice(0, maxLines);
  const totalH = clipped.length * lineHeight;
  let y = cy - totalH / 2 + lineHeight / 2;
  for (const line of clipped) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =========================================================
// Event Wiring
// =========================================================
function initEvents() {
  // Mode buttons
  document.getElementById('btn-mode-build').addEventListener('click', () => setMode('build'));
  document.getElementById('btn-mode-play').addEventListener('click', () => setMode('play'));
  document.getElementById('btn-mode-group').addEventListener('click', () => setMode('group'));

  // Theme toggle
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);
  document.getElementById('btn-theme').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  // Card name
  document.getElementById('card-name-input').addEventListener('input', (e) => {
    const card = getActiveCard();
    card.name = e.target.value;
    saveState();
    renderSavedCardsBar();
  });

  // Share link
  document.getElementById('btn-share').addEventListener('click', async () => {
    const card = getActiveCard();
    const hash = encodeCardToHash(card);
    const url = window.location.origin + window.location.pathname + hash;
    window.history.replaceState(null, '', hash);
    try {
      await navigator.clipboard.writeText(url);
      showToast('🔗 Shareable card link copied! Send it to your group!');
    } catch {
      prompt('Copy your shareable 2027 Bingo Card link:', url);
    }
  });

  // PNG & Print
  document.getElementById('btn-png').addEventListener('click', exportCardAsPng);
  document.getElementById('btn-print').addEventListener('click', () => window.print());

  // Board actions
  document.getElementById('btn-fill-rest').addEventListener('click', () => {
    const card = getActiveCard();
    const used = new Set(card.slots.filter(Boolean));
    const available = PREDICTIONS.filter(p => !used.has(p.id)).sort(() => Math.random() - 0.5);
    let idx = 0;
    let added = 0;
    for (let i = 0; i < 25; i++) {
      if (i === CENTER_IDX || card.slots[i]) continue;
      if (available[idx]) {
        card.slots[i] = available[idx++].id;
        added++;
      }
    }
    saveState();
    renderAll();
    showToast(added > 0 ? `Filled ${added} empty square${added > 1 ? 's' : ''}!` : 'Board is already full!');
  });

  document.getElementById('btn-shuffle').addEventListener('click', () => {
    const card = getActiveCard();
    const items = [];
    for (let i = 0; i < 25; i++) {
      if (i === CENTER_IDX) continue;
      items.push({ slot: card.slots[i], stamp: card.stamps[i] });
    }
    items.sort(() => Math.random() - 0.5);
    let k = 0;
    for (let i = 0; i < 25; i++) {
      if (i === CENTER_IDX) continue;
      card.slots[i] = items[k].slot;
      if (items[k].stamp) card.stamps[i] = items[k].stamp;
      else delete card.stamps[i];
      k++;
    }
    saveState();
    renderBoard();
    showToast('Shuffled board!');
  });

  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('Clear all 24 predictions from this card?')) return;
    const card = getActiveCard();
    for (let i = 0; i < 25; i++) {
      if (i === CENTER_IDX) continue;
      card.slots[i] = null;
      delete card.stamps[i];
    }
    selectedSlot = null;
    lastBingoCount = 0;
    saveState();
    renderAll();
    showToast('Board cleared!');
  });

  // Export / Import JSON
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const card = getActiveCard();
    const blob = new Blob([JSON.stringify(card, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(card.name || '2027-bingo').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    showToast('Exported JSON backup!');
  });

  document.getElementById('btn-import-json').addEventListener('click', () => {
    document.getElementById('file-import-json').click();
  });

  document.getElementById('file-import-json').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!Array.isArray(imported.slots) || imported.slots.length !== 25) {
          throw new Error('Invalid bingo card JSON');
        }
        imported.id = 'card_' + Date.now();
        imported.slots[CENTER_IDX] = 'FREE';
        cards.unshift(imported);
        activeCardId = imported.id;
        saveState();
        renderAll();
        showToast(`Imported "${imported.name}"!`);
      } catch (err) {
        showToast('Could not import file — invalid JSON format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Saved cards switcher
  document.getElementById('saved-cards-select').addEventListener('change', (e) => {
    activeCardId = e.target.value;
    selectedSlot = null;
    lastBingoCount = computeBingos(getActiveCard()).count;
    saveState();
    renderAll();
  });

  document.getElementById('btn-new-card').addEventListener('click', () => {
    const name = prompt('Name for the new 2027 Bingo Card (e.g. "Anthony’s Card", "Sarah’s Wild Card"):', `2027 Card #${cards.length + 1}`);
    if (!name) return;
    const c = createEmptyCard(name.trim());
    cards.unshift(c);
    activeCardId = c.id;
    selectedSlot = null;
    lastBingoCount = 0;
    saveState();
    setMode('build');
    renderAll();
    showToast(`Created "${c.name}"! Pick 24 predictions or hit a Quick Mix.`);
  });

  document.getElementById('btn-delete-card').addEventListener('click', () => {
    if (cards.length <= 1) return;
    const card = getActiveCard();
    if (!confirm(`Delete "${card.name}"?`)) return;
    cards = cards.filter(c => c.id !== card.id);
    activeCardId = cards[0].id;
    lastBingoCount = computeBingos(getActiveCard()).count;
    saveState();
    renderAll();
    showToast('Card deleted.');
  });

  // Bank search
  document.getElementById('bank-search').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderFilters();
    renderBank();
  });

  // Tile Modal events
  document.getElementById('btn-modal-close').addEventListener('click', closeTileModal);
  document.getElementById('tile-modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'tile-modal-backdrop') closeTileModal();
  });

  document.getElementById('btn-modal-save-free').addEventListener('click', () => {
    const card = getActiveCard();
    const val = document.getElementById('free-space-input').value.trim();
    if (val) card.freeText = val;
    saveState();
    renderBoard();
    closeTileModal();
    showToast('Updated FREE SPACE!');
  });

  document.getElementById('btn-modal-remove').addEventListener('click', () => {
    if (modalCellIdx === null || modalCellIdx === CENTER_IDX) return;
    const card = getActiveCard();
    card.slots[modalCellIdx] = null;
    delete card.stamps[modalCellIdx];
    saveState();
    renderAll();
    closeTileModal();
  });

  document.getElementById('btn-modal-toggle-stamp').addEventListener('click', () => {
    if (modalCellIdx === null || modalCellIdx === CENTER_IDX) return;
    const card = getActiveCard();
    const cur = card.stamps[modalCellIdx];
    if (cur?.stamped) {
      delete card.stamps[modalCellIdx];
    } else {
      card.stamps[modalCellIdx] = {
        stamped: true,
        date: document.getElementById('stamp-date-input').value || '',
        note: document.getElementById('stamp-note-input').value.trim()
      };
    }
    saveState();
    renderBoard();
    closeTileModal();
  });

  // Custom Prediction Modal
  const customBackdrop = document.getElementById('custom-modal-backdrop');
  document.getElementById('btn-open-custom').addEventListener('click', () => {
    document.getElementById('custom-title').value = '';
    document.getElementById('custom-detail').value = '';
    customBackdrop.classList.add('open');
    document.getElementById('custom-title').focus();
  });
  document.getElementById('btn-custom-cancel').addEventListener('click', () => {
    customBackdrop.classList.remove('open');
  });
  customBackdrop.addEventListener('click', (e) => {
    if (e.target.id === 'custom-modal-backdrop') customBackdrop.classList.remove('open');
  });
  document.getElementById('btn-custom-save').addEventListener('click', () => {
    const title = document.getElementById('custom-title').value.trim();
    if (!title) {
      showToast('Enter a short prediction title first!');
      return;
    }
    const card = getActiveCard();
    const id = 'cust_' + Date.now().toString(36);
    card.custom = card.custom || {};
    card.custom[id] = {
      id,
      title,
      category: document.getElementById('custom-category').value,
      spice: document.getElementById('custom-spice').value,
      source: 'Custom Pick',
      detail: document.getElementById('custom-detail').value.trim()
    };
    saveState();
    togglePredictionOnBoard(id);
    customBackdrop.classList.remove('open');
    showToast('Added custom prediction!');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('btn-theme').textContent = theme === 'dark' ? '☀️' : '🌙';
}

// =========================================================
// Group Multiplayer Manager
// =========================================================
const groupManager = createGroupManager({
  getCards: () => cards,
  getActiveCard,
  setActiveCard: (id) => {
    activeCardId = id;
    selectedSlot = null;
    lastBingoCount = computeBingos(getActiveCard()).count;
    saveState();
  },
  addImportedCard,
  createSampleFriendCard: (name, presetId) => {
    const friend = createEmptyCard(name);
    const preset = PRESETS.find(p => p.id === presetId) || PRESETS[0];
    const picked = preset.pick();
    let pIdx = 0;
    for (let i = 0; i < 25; i++) {
      if (i === CENTER_IDX) continue;
      friend.slots[i] = picked[pIdx++] || null;
    }
    friend.freeText = FREE_SPACE_SUGGESTIONS[Math.floor(Math.random() * FREE_SPACE_SUGGESTIONS.length)];
    cards.push(friend);
    saveState();
    return friend;
  },
  deleteCardById: (id) => {
    if (cards.length <= 1) return false;
    cards = cards.filter(c => c.id !== id);
    if (activeCardId === id) {
      activeCardId = cards[0].id;
      lastBingoCount = computeBingos(getActiveCard()).count;
    }
    saveState();
    return true;
  },
  getPrediction,
  computeBingos,
  encodeCardToHash,
  decodeCardFromHash,
  saveState,
  renderAll,
  setMode,
  showToast,
  fireConfetti,
  escapeHtml,
  PREDICTIONS,
  CATEGORY_MAP,
  SPICE_LEVELS,
  CENTER_IDX,
  BINGO_LINES
});

// =========================================================
// Boot
// =========================================================
loadState();
tryLoadFromHash();
lastBingoCount = computeBingos(getActiveCard()).count;
renderPresets();
renderFilters();
initEvents();
renderAll();
