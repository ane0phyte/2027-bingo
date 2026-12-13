// Group Multiplayer Features ("Group Arena") for 2027 Predictions Bingo Card

const DEMO_FRIENDS = [
  { name: 'Alex (AI Takeoff)', presetId: 'ai-takeoff' },
  { name: 'Maya (Moonshots)', presetId: 'moonshots' },
  { name: 'Devon (Full Chaos)', presetId: 'unhinged' },
  { name: 'Sam (Podcast Mix)', presetId: 'podcast-circuit' },
  { name: 'Jordan (Fourth Turning)', presetId: 'fourth-turning' },
  { name: 'Riley (Main Characters)', presetId: 'players' }
];

const SPICE_RANK = {
  unhinged: 4,
  wildcard: 3,
  spicy: 2,
  plausible: 1
};

function toUrlSafeBase64(str) {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromUrlSafeBase64(b64) {
  let normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
  while (normalized.length % 4) normalized += '=';
  return decodeURIComponent(escape(atob(normalized)));
}

/**
 * Encodes an array of cards into a `#group=<urlsafe-base64-json>` hash string.
 * Each card is compacted to `{ n, f, s, m, c }`.
 */
export function encodeGroupToHash(cards) {
  const list = Array.isArray(cards) ? cards : [];
  const payload = list.map(card => ({
    n: card.name,
    f: card.freeText,
    s: card.slots,
    m: card.stamps,
    c: card.custom
  }));
  const json = JSON.stringify(payload);
  return '#group=' + toUrlSafeBase64(json);
}

/**
 * Decodes a `#group=...` hash string into an array of validated raw card payloads
 * `[{ n, f, s, m, c }, ...]`, or returns `null` if invalid or not a group hash.
 */
export function decodeGroupFromHash(hash) {
  if (typeof hash !== 'string') return null;
  const trimmed = hash.trim();
  if (!trimmed.startsWith('#group=')) return null;

  const encoded = trimmed.slice('#group='.length).trim();
  if (!encoded) return null;

  try {
    const json = fromUrlSafeBase64(encoded);
    const parsed = JSON.parse(json);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;

    const valid = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      if (!Array.isArray(item.s) || item.s.length !== 25) continue;
      valid.push({
        n: typeof item.n === 'string' ? item.n : 'Shared 2027 Card',
        f: typeof item.f === 'string' ? item.f : '',
        s: item.s,
        m: item.m && typeof item.m === 'object' ? item.m : {},
        c: item.c && typeof item.c === 'object' ? item.c : {}
      });
    }

    return valid.length > 0 ? valid : null;
  } catch (err) {
    console.warn('Invalid shared group hash:', err);
    return null;
  }
}

function getBaseShareUrl() {
  if (typeof window === 'undefined' || !window.location) return '';
  return window.location.href.split('#')[0];
}

async function copyTextToClipboard(text, showToast, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    }
  } catch (_) {
    // Fallback below
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (ok) {
      showToast(successMsg);
      return true;
    }
  } catch (_) {
    // Fallback to prompt
  }

  if (typeof window !== 'undefined' && typeof window.prompt === 'function') {
    window.prompt('Copy this share link:', text);
  }
  return false;
}

export function createGroupManager(deps) {
  const {
    getCards,
    getActiveCard,
    setActiveCard,
    addImportedCard,
    createSampleFriendCard,
    deleteCardById,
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
    CATEGORY_MAP,
    SPICE_LEVELS,
    CENTER_IDX,
    BINGO_LINES
  } = deps;

  let syncSearch = '';
  let syncDate = new Date().toISOString().slice(0, 10);
  let syncNote = '';
  let importDraft = '';
  let demoCursor = 0;

  function isCellStamped(card, idx) {
    if (idx === CENTER_IDX) return true;
    return Boolean(card.slots[idx] && card.stamps && card.stamps[idx]?.stamped);
  }

  function computeCardStats(card, activeSlotSet, activeCardId, originalIdx) {
    const { count: bingoCount, winningCells } = computeBingos(card);

    let stampedCount = 0;
    let filledCount = 0;
    let overlapCount = 0;
    const seenOverlap = new Set();

    for (let i = 0; i < 25; i++) {
      if (i === CENTER_IDX) {
        stampedCount++;
        filledCount++;
        continue;
      }
      const predId = card.slots[i];
      if (predId) {
        filledCount++;
        if (card.stamps && card.stamps[i]?.stamped) {
          stampedCount++;
        }
        if (card.id !== activeCardId && activeSlotSet.has(predId) && !seenOverlap.has(predId)) {
          seenOverlap.add(predId);
          overlapCount++;
        }
      }
    }

    let bestLineProgress = 0;
    for (const line of BINGO_LINES) {
      let lineStamped = 0;
      for (const idx of line) {
        if (isCellStamped(card, idx)) lineStamped++;
      }
      if (lineStamped > bestLineProgress) bestLineProgress = lineStamped;
    }

    const awayFromBingo = bingoCount > 0 ? 0 : Math.max(0, 5 - bestLineProgress);

    return {
      card,
      originalIdx,
      bingoCount,
      winningCells,
      stampedCount,
      filledCount,
      bestLineProgress,
      awayFromBingo,
      overlapCount
    };
  }

  function buildGroupPredictionIndex(cards) {
    const byPredId = new Map();

    for (const card of cards) {
      const cardSlotsByPred = new Map();
      for (let i = 0; i < 25; i++) {
        if (i === CENTER_IDX) continue;
        const predId = card.slots[i];
        if (!predId) continue;
        if (!cardSlotsByPred.has(predId)) {
          cardSlotsByPred.set(predId, []);
        }
        cardSlotsByPred.get(predId).push(i);
      }

      for (const [predId, slotIndices] of cardSlotsByPred.entries()) {
        const pred = getPrediction(card, predId);
        if (!pred) continue;

        let entry = byPredId.get(predId);
        if (!entry) {
          entry = {
            id: predId,
            pred,
            holders: [],
            stampedCount: 0
          };
          byPredId.set(predId, entry);
        }

        const stamped = slotIndices.every(idx => Boolean(card.stamps && card.stamps[idx]?.stamped));
        if (stamped) entry.stampedCount++;

        entry.holders.push({
          card,
          slotIndices,
          stamped
        });
      }
    }

    return Array.from(byPredId.values());
  }

  function formatRankBadge(rank) {
    if (rank === 1) return '🥇 #1';
    if (rank === 2) return '🥈 #2';
    if (rank === 3) return '🥉 #3';
    return `#${rank}`;
  }

  function formatClosestPill(stat) {
    if (stat.bingoCount > 0) {
      return `🏆 ${stat.bingoCount} BINGO${stat.bingoCount > 1 ? 's' : ''}!`;
    }
    if (stat.awayFromBingo === 1) {
      return '🔥 1 away from BINGO!';
    }
    return `${stat.awayFromBingo} away`;
  }

  function renderMiniGrid(stat) {
    const { card, winningCells } = stat;
    const cells = [];

    for (let i = 0; i < 25; i++) {
      const classes = ['mini-cell'];
      let titleText = '';

      if (i === CENTER_IDX) {
        classes.push('free', 'stamped');
        titleText = card.freeText || 'FREE SPACE';
      } else {
        const predId = card.slots[i];
        if (predId) {
          classes.push('filled');
          const stamped = Boolean(card.stamps && card.stamps[i]?.stamped);
          if (stamped) classes.push('stamped');
          const pred = getPrediction(card, predId);
          titleText = `${pred ? pred.title : predId}${stamped ? ' ✓' : ''}`;
        } else {
          titleText = `Empty slot #${i + 1}`;
        }
      }

      if (winningCells.has(i)) {
        classes.push('bingo-line');
      }

      cells.push(
        `<div class="${classes.join(' ')}" title="${escapeHtml(titleText)}" aria-label="${escapeHtml(titleText)}"></div>`
      );
    }

    return `<div class="mini-grid" aria-label="5 by 5 board heatmap">${cells.join('')}</div>`;
  }

  function renderLeaderboardHtml(cards, activeCard) {
    const activeSlotSet = new Set();
    if (activeCard) {
      for (let i = 0; i < 25; i++) {
        if (i !== CENTER_IDX && activeCard.slots[i]) {
          activeSlotSet.add(activeCard.slots[i]);
        }
      }
    }

    const activeId = activeCard ? activeCard.id : null;
    const stats = cards.map((card, idx) => computeCardStats(card, activeSlotSet, activeId, idx));

    stats.sort((a, b) => {
      if (b.bingoCount !== a.bingoCount) return b.bingoCount - a.bingoCount;
      if (b.stampedCount !== a.stampedCount) return b.stampedCount - a.stampedCount;
      if (b.bestLineProgress !== a.bestLineProgress) return b.bestLineProgress - a.bestLineProgress;
      if (b.filledCount !== a.filledCount) return b.filledCount - a.filledCount;
      if (a.card.id === activeId) return -1;
      if (b.card.id === activeId) return 1;
      return a.originalIdx - b.originalIdx;
    });

    const canDelete = cards.length > 1;

    return stats
      .map((stat, idx) => {
        const rank = idx + 1;
        const isActive = stat.card.id === activeId;
        const cardClasses = ['leader-card'];
        if (isActive) cardClasses.push('is-active');
        if (stat.bingoCount > 0) cardClasses.push('has-bingo');

        const pillClass =
          stat.bingoCount > 0
            ? 'closest-pill is-bingo'
            : stat.awayFromBingo === 1
              ? 'closest-pill is-hot'
              : 'closest-pill';

        const overlapStatHtml = !isActive
          ? `<span class="leader-stat">Overlap w/ You: <strong>${stat.overlapCount} shared</strong></span>`
          : `<span class="leader-stat">Active Card • Filled: <strong>${stat.filledCount}/25</strong></span>`;

        const deleteBtnHtml = canDelete
          ? `<button type="button" class="btn btn-sm btn-danger" data-action="delete-card" data-card-id="${escapeHtml(stat.card.id)}" title="Remove card from group" aria-label="Remove ${escapeHtml(stat.card.name)}">🗑️</button>`
          : '';

        return `
          <article class="${cardClasses.join(' ')}" data-card-id="${escapeHtml(stat.card.id)}">
            <div class="leader-card-head">
              <div class="leader-title-wrap">
                <span class="rank-badge">${escapeHtml(formatRankBadge(rank))}</span>
                <h3 class="leader-name" title="${escapeHtml(stat.card.name)}">${escapeHtml(stat.card.name)}</h3>
              </div>
              <span class="${pillClass}">${escapeHtml(formatClosestPill(stat))}</span>
            </div>

            ${renderMiniGrid(stat)}

            <div class="leader-stats-row">
              <span class="leader-stat">Stamped: <strong>${stat.stampedCount}/25</strong></span>
              <span class="leader-stat">BINGOs: <strong>${stat.bingoCount}</strong></span>
              ${overlapStatHtml}
            </div>

            <div class="leader-actions">
              <button type="button" class="btn btn-sm btn-primary" data-action="open-play" data-card-id="${escapeHtml(stat.card.id)}">👁️ Open Card</button>
              <button type="button" class="btn btn-sm" data-action="open-build" data-card-id="${escapeHtml(stat.card.id)}">🛠️ Edit</button>
              <button type="button" class="btn btn-sm" data-action="copy-card-link" data-card-id="${escapeHtml(stat.card.id)}">🔗 Copy Link</button>
              ${deleteBtnHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderSyncListHtml(cards, predIndex) {
    const q = syncSearch.trim().toLowerCase();
    const totalCards = cards.length;

    const filtered = predIndex
      .filter(entry => {
        if (!q) return true;
        const cat = CATEGORY_MAP.get(entry.pred.category);
        const haystack = [
          entry.pred.title,
          entry.pred.source,
          entry.pred.detail,
          cat ? cat.label : '',
          ...entry.holders.map(h => h.card.name)
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => {
        if (b.holders.length !== a.holders.length) return b.holders.length - a.holders.length;
        const aAll = a.stampedCount === a.holders.length ? 1 : 0;
        const bAll = b.stampedCount === b.holders.length ? 1 : 0;
        if (aAll !== bAll) return aAll - bAll;
        return a.pred.title.localeCompare(b.pred.title);
      });

    if (filtered.length === 0) {
      return `
        <div class="group-empty-state">
          ${q ? `No group predictions match "${escapeHtml(syncSearch)}".` : 'No predictions placed on any group cards yet.'}
        </div>
      `;
    }

    return filtered
      .map(entry => {
        const allStamped = entry.stampedCount === entry.holders.length;
        const cat = CATEGORY_MAP.get(entry.pred.category);
        const spice = SPICE_LEVELS[entry.pred.spice] || null;
        const playerChips = entry.holders
          .map(
            h =>
              `<span class="player-pill${h.stamped ? ' is-stamped' : ''}">${escapeHtml(h.card.name)}${h.stamped ? ' ✓' : ''}</span>`
          )
          .join('');

        const btnHtml = allStamped
          ? `<button type="button" class="btn btn-sm" data-action="unstamp-all" data-pred-id="${escapeHtml(entry.id)}">↩️ Unstamp All</button>`
          : `<button type="button" class="btn btn-sm btn-primary" data-action="stamp-all" data-pred-id="${escapeHtml(entry.id)}">✓ Stamp All</button>`;

        return `
          <div class="group-sync-row${allStamped ? ' is-all-stamped' : ''}">
            <div class="group-sync-info">
              <div class="group-sync-title-row">
                <span class="group-sync-title">${escapeHtml(entry.pred.title)}</span>
                <span class="mini-tag">${entry.holders.length}/${totalCards} player${totalCards === 1 ? '' : 's'}</span>
                ${entry.stampedCount > 0 ? `<span class="mini-tag">${allStamped ? 'All stamped ✓' : `${entry.stampedCount}/${entry.holders.length} stamped`}</span>` : ''}
                ${cat ? `<span class="mini-tag">${escapeHtml(cat.emoji)} ${escapeHtml(cat.label)}</span>` : ''}
                ${spice ? `<span class="mini-tag">${escapeHtml(spice.emoji)} ${escapeHtml(spice.label)}</span>` : ''}
              </div>
              <div class="player-pills">${playerChips}</div>
            </div>
            <div class="group-sync-action">
              ${btnHtml}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderConsensusHtml(cards, predIndex) {
    const totalCards = Math.max(1, cards.length);

    // 1. Most-Picked Predictions (Top 8)
    const mostPicked = [...predIndex]
      .sort((a, b) => {
        if (b.holders.length !== a.holders.length) return b.holders.length - a.holders.length;
        if (b.stampedCount !== a.stampedCount) return b.stampedCount - a.stampedCount;
        return a.pred.title.localeCompare(b.pred.title);
      })
      .slice(0, 8);

    const mostPickedHtml =
      mostPicked.length === 0
        ? '<div class="group-empty-state">Add predictions to your cards to see group consensus.</div>'
        : mostPicked
            .map(entry => {
              const pct = Math.round((entry.holders.length / totalCards) * 100);
              const pills = entry.holders
                .map(
                  h =>
                    `<span class="player-pill${h.stamped ? ' is-stamped' : ''}">${escapeHtml(h.card.name)}${h.stamped ? ' ✓' : ''}</span>`
                )
                .join('');

              return `
                <div class="consensus-item">
                  <div class="consensus-item-head">
                    <span class="consensus-item-title">${escapeHtml(entry.pred.title)}</span>
                    <span class="consensus-count">${entry.holders.length}/${totalCards}</span>
                  </div>
                  <div class="consensus-bar" aria-hidden="true">
                    <div class="consensus-bar-fill" style="width: ${pct}%;"></div>
                  </div>
                  <div class="player-pills">${pills}</div>
                </div>
              `;
            })
            .join('');

    // 2. Boldest Lone-Wolf Picks (Up to 8 spicy/wildcard/unhinged picks held by only 1 player)
    const loneWolves = predIndex
      .filter(entry => entry.holders.length === 1 && (SPICE_RANK[entry.pred.spice] || 0) >= 2)
      .sort((a, b) => {
        const rankDiff = (SPICE_RANK[b.pred.spice] || 0) - (SPICE_RANK[a.pred.spice] || 0);
        if (rankDiff !== 0) return rankDiff;
        return a.pred.title.localeCompare(b.pred.title);
      })
      .slice(0, 8);

    const loneWolfHtml =
      loneWolves.length === 0
        ? `<div class="group-empty-state">${
            cards.length < 2
              ? 'Add a friend card to spot bold lone-wolf predictions!'
              : 'No unique spicy, wildcard, or unhinged lone-wolf picks yet.'
          }</div>`
        : loneWolves
            .map(entry => {
              const holder = entry.holders[0];
              const spice = SPICE_LEVELS[entry.pred.spice] || { emoji: '🔥', label: 'Spicy' };

              return `
                <div class="consensus-item lone-wolf-item">
                  <div class="consensus-item-head">
                    <span class="consensus-item-title">${escapeHtml(entry.pred.title)}</span>
                    <span class="mini-tag">${escapeHtml(spice.emoji)} ${escapeHtml(spice.label)}</span>
                  </div>
                  <div class="player-pills">
                    <span class="player-pill${holder.stamped ? ' is-stamped' : ''}">🦄 ${escapeHtml(holder.card.name)}${holder.stamped ? ' ✓' : ''}</span>
                  </div>
                </div>
              `;
            })
            .join('');

    return `
      <div class="consensus-grid">
        <section class="consensus-card">
          <div class="consensus-card-head">
            <h3>🔥 Most-Picked Predictions</h3>
            <span class="consensus-sub">Highest-conviction consensus across ${totalCards} card${totalCards === 1 ? '' : 's'}</span>
          </div>
          <div class="consensus-list">${mostPickedHtml}</div>
        </section>

        <section class="consensus-card">
          <div class="consensus-card-head">
            <h3>🦄 Boldest Lone-Wolf Picks</h3>
            <span class="consensus-sub">Spicy, wildcard &amp; unhinged calls only 1 player dared to pick</span>
          </div>
          <div class="consensus-list">${loneWolfHtml}</div>
        </section>
      </div>
    `;
  }

  function handleImportLink(rawInput) {
    const trimmed = (rawInput || '').trim();
    if (!trimmed) {
      showToast('Paste a #card=... or #group=... link first!');
      return;
    }

    const hashIdx = trimmed.indexOf('#');
    const hashPart = hashIdx >= 0 ? trimmed.slice(hashIdx) : trimmed;

    // 1. Check Group Link (#group=...)
    const groupPayloads = decodeGroupFromHash(hashPart);
    if (groupPayloads && groupPayloads.length > 0) {
      let added = 0;
      for (const payload of groupPayloads) {
        addImportedCard(payload);
        added++;
      }
      importDraft = '';
      saveState();
      renderAll();
      showToast(`Imported ${added} card${added === 1 ? '' : 's'} from group link!`);
      return;
    }

    // 2. Check Single Card Link (#card=...)
    const singlePayload = decodeCardFromHash(trimmed);
    if (singlePayload) {
      const card = addImportedCard(singlePayload);
      importDraft = '';
      saveState();
      renderAll();
      showToast(`Added "${card?.name || singlePayload.n || 'Friend Card'}" to the group!`);
      return;
    }

    showToast('Could not read link. Paste a valid #card=... or #group=... share URL.');
  }

  function handleAddDemoFriend() {
    const cards = getCards();
    const existingNames = new Set(cards.map(c => c.name));

    let chosen = null;
    for (let i = 0; i < DEMO_FRIENDS.length; i++) {
      const candidate = DEMO_FRIENDS[(demoCursor + i) % DEMO_FRIENDS.length];
      if (!existingNames.has(candidate.name)) {
        chosen = candidate;
        demoCursor = (demoCursor + i + 1) % DEMO_FRIENDS.length;
        break;
      }
    }

    if (!chosen) {
      const base = DEMO_FRIENDS[demoCursor % DEMO_FRIENDS.length];
      demoCursor = (demoCursor + 1) % DEMO_FRIENDS.length;
      let suffix = 2;
      while (existingNames.has(`${base.name} #${suffix}`)) suffix++;
      chosen = { name: `${base.name} #${suffix}`, presetId: base.presetId };
    }

    createSampleFriendCard(chosen.name, chosen.presetId);
    saveState();
    renderAll();
    showToast(`Added demo friend "${chosen.name}" to the arena!`);
  }

  function handleStampAcrossAll(predId, shouldStamp) {
    const cards = getCards();
    const prevBingos = new Map(cards.map(c => [c.id, computeBingos(c).count]));

    let affectedCards = 0;
    let resolvedTitle = predId;

    for (const card of cards) {
      let matchedOnCard = false;
      for (let i = 0; i < 25; i++) {
        if (i === CENTER_IDX) continue;
        if (card.slots[i] !== predId) continue;

        if (resolvedTitle === predId) {
          const pred = getPrediction(card, predId);
          if (pred?.title) resolvedTitle = pred.title;
        }

        if (!card.stamps) card.stamps = {};
        if (shouldStamp) {
          card.stamps[i] = {
            stamped: true,
            date: syncDate || '',
            note: syncNote.trim()
          };
        } else {
          delete card.stamps[i];
        }
        matchedOnCard = true;
      }
      if (matchedOnCard) affectedCards++;
    }

    if (affectedCards === 0) return;

    saveState();

    if (shouldStamp) {
      const newWinners = [];
      for (const card of cards) {
        const afterCount = computeBingos(card).count;
        if (afterCount > (prevBingos.get(card.id) || 0)) {
          newWinners.push(card.name);
        }
      }

      if (newWinners.length > 0) {
        fireConfetti();
        showToast(`🎉 BINGO! ${newWinners.join(', ')} hit BINGO on "${resolvedTitle}"!`);
      } else {
        showToast(
          `✓ Stamped "${resolvedTitle}" across ${affectedCards} card${affectedCards === 1 ? '' : 's'}!`
        );
      }
    } else {
      showToast(
        `↩️ Unstamped "${resolvedTitle}" across ${affectedCards} card${affectedCards === 1 ? '' : 's'}.`
      );
    }

    renderAll();
  }

  function bindEvents(container) {
    if (container.dataset.groupBound === '1') return;
    container.dataset.groupBound = '1';

    container.addEventListener('click', event => {
      const btn = event.target.closest('[data-action]');
      if (!btn || !container.contains(btn)) return;

      const action = btn.dataset.action;
      const cards = getCards();

      if (action === 'share-group') {
        const url = getBaseShareUrl() + encodeGroupToHash(cards);
        copyTextToClipboard(
          url,
          showToast,
          `Copied group share link (${cards.length} card${cards.length === 1 ? '' : 's'})!`
        );
        return;
      }

      if (action === 'add-demo-friend') {
        handleAddDemoFriend();
        return;
      }

      if (action === 'import-link') {
        const input = container.querySelector('.group-import-input');
        handleImportLink(input ? input.value : importDraft);
        return;
      }

      if (action === 'open-play') {
        const cardId = btn.dataset.cardId;
        if (cardId) {
          setActiveCard(cardId);
          setMode('play');
        }
        return;
      }

      if (action === 'open-build') {
        const cardId = btn.dataset.cardId;
        if (cardId) {
          setActiveCard(cardId);
          setMode('build');
        }
        return;
      }

      if (action === 'copy-card-link') {
        const cardId = btn.dataset.cardId;
        const card = cards.find(c => c.id === cardId);
        if (card) {
          const url = getBaseShareUrl() + encodeCardToHash(card);
          copyTextToClipboard(url, showToast, `Copied share link for "${card.name}"!`);
        }
        return;
      }

      if (action === 'delete-card') {
        const cardId = btn.dataset.cardId;
        if (cardId && cards.length > 1) {
          const card = cards.find(c => c.id === cardId);
          deleteCardById(cardId);
          if (card) {
            showToast(`Removed "${card.name}" from the group.`);
          }
        }
        return;
      }

      if (action === 'stamp-all') {
        const predId = btn.dataset.predId;
        if (predId) handleStampAcrossAll(predId, true);
        return;
      }

      if (action === 'unstamp-all') {
        const predId = btn.dataset.predId;
        if (predId) handleStampAcrossAll(predId, false);
      }
    });

    container.addEventListener('input', event => {
      const target = event.target;
      if (target.classList.contains('group-import-input')) {
        importDraft = target.value;
        return;
      }
      if (target.classList.contains('group-sync-search')) {
        syncSearch = target.value;
        const listEl = container.querySelector('.group-sync-list');
        if (listEl) {
          const cards = getCards();
          const predIndex = buildGroupPredictionIndex(cards);
          listEl.innerHTML = renderSyncListHtml(cards, predIndex);
        }
        return;
      }
      if (target.classList.contains('group-sync-date')) {
        syncDate = target.value;
        return;
      }
      if (target.classList.contains('group-sync-note')) {
        syncNote = target.value;
      }
    });

    container.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target.classList.contains('group-import-input')) {
        event.preventDefault();
        handleImportLink(event.target.value);
      }
    });
  }

  function renderGroupView() {
    const container = document.getElementById('group-view');
    if (!container) return;

    bindEvents(container);

    const cards = getCards();
    const activeCard = getActiveCard();
    const predIndex = buildGroupPredictionIndex(cards);

    container.innerHTML = `
      <section class="group-hero">
        <div class="group-hero-top">
          <div class="group-hero-copy">
            <h2>👥 2027 Group Arena &amp; Leaderboard</h2>
            <p>Paste friends’ share links to compare cards, track live standings, and stamp 2027 events across the whole group at once.</p>
          </div>
          <div class="group-hero-actions">
            <button type="button" class="btn btn-gold" data-action="share-group">🔗 Share Whole Group Link</button>
            <button type="button" class="btn" data-action="add-demo-friend">🎲 Add Demo Friend</button>
          </div>
        </div>
        <div class="group-import-bar">
          <input
            type="text"
            class="group-import-input"
            value="${escapeHtml(importDraft)}"
            placeholder="Paste a friend's Share Card Link (#card=...) or Group Link (#group=...)..."
            aria-label="Paste a friend's share card link or group link"
          />
          <button type="button" class="btn btn-primary" data-action="import-link">➕ Add Friend's Card</button>
        </div>
      </section>

      <section class="leaderboard-section">
        <div class="leaderboard-grid">
          ${renderLeaderboardHtml(cards, activeCard)}
        </div>
      </section>

      <section class="group-sync-card">
        <div class="group-sync-head">
          <div>
            <h3>🌍 Group Event Sync — Stamp Across All Cards</h3>
            <p>Did a 2027 prediction just happen? Stamp it once to update every player’s card in the group and trigger live BINGO checks.</p>
          </div>
        </div>
        <div class="group-sync-controls">
          <input
            type="search"
            class="search-input group-sync-search"
            value="${escapeHtml(syncSearch)}"
            placeholder="Search predictions on your group's cards..."
            aria-label="Search predictions on your group's cards"
          />
          <input
            type="date"
            class="form-control group-sync-date"
            value="${escapeHtml(syncDate)}"
            aria-label="Event date"
          />
          <input
            type="text"
            class="form-control group-sync-note"
            value="${escapeHtml(syncNote)}"
            placeholder="Optional receipt / note..."
            aria-label="Optional receipt or note"
          />
        </div>
        <div class="group-sync-list">
          ${renderSyncListHtml(cards, predIndex)}
        </div>
      </section>

      ${renderConsensusHtml(cards, predIndex)}
    `;
  }

  return { renderGroupView };
}
