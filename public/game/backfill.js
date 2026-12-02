// @ts-check
// Backfill, the hero-board game (docs/design/brief.md section 12). Drop rectangle bricks into the quiet weeks of the
// activity skyline. Nothing is ever cleared; the score is the share of gap cells filled. One module, no dependencies,
// loaded only when the visitor presses Play. The game never edits the page's board: it swaps in a clone and puts the
// original node back on exit. Nothing at the top level touches the DOM, so Node can import this file for tests.

/** @typedef {{ col: number, row: number, w: number, h: number }} Brick */
/** @typedef {{ cols: number, target: number, occ: number[][], gap: boolean[][], total: number, filled: number, wasted: number }} Field */
/** @typedef {{ name: string, w: number, h: number, weight: number }} Kind */

const ROWS = 12;
const PITCH = 12;
const CELL = 10;
const MAX_WASTED = 3;
const NARROW_COLS = 16;
const NS = 'http://www.w3.org/2000/svg';

/** @type {Kind[]} Flat orientation. Turning swaps w and h. */
const KINDS = [
  { name: 'single', w: 1, h: 1, weight: 15 },
  { name: 'double', w: 2, h: 1, weight: 30 },
  { name: 'triple', w: 3, h: 1, weight: 30 },
  { name: 'square', w: 2, h: 2, weight: 25 },
];

// ---- Pure game logic (exported for tests through _test) ----

/** @param {number} seed */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** ISO year times 100 plus ISO week, in UTC, so every visitor gets the same run in a given week.
 * @param {Date} date */
function weekSeed(date) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7)); // the Thursday of this ISO week
  const year = d.getUTCFullYear();
  const week = Math.ceil(((d.getTime() - Date.UTC(year, 0, 1)) / 86400000 + 1) / 7);
  return year * 100 + week;
}

/** @param {() => number} rand */
function drawKind(rand) {
  let p = rand() * KINDS.reduce((n, k) => n + k.weight, 0);
  for (const k of KINDS) if ((p -= k.weight) < 0) return k;
  return KINDS[KINDS.length - 1];
}

/** @param {number[]} a */
function median(a) {
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Median column height rounded half up, at least 3. @param {number[]} heights */
const targetFor = (heights) => Math.max(3, Math.floor(median(heights) + 0.5));

/** occ: 0 empty, 1 terrain, 2 landed brick. gap: empty cells at or below the target line. The target defaults to the
 * median of these heights; the narrow crop passes the full-year target. @param {number[]} heights @param {number} [target]
 * @returns {Field} */
function makeField(heights, target = targetFor(heights)) {
  const occ = Array.from({ length: ROWS }, (_, r) => heights.map((h) => (ROWS - r <= h ? 1 : 0)));
  const gap = Array.from({ length: ROWS }, (_, r) => heights.map((h) => ROWS - r > h && ROWS - r <= target));
  const total = gap.reduce((n, row) => n + row.filter(Boolean).length, 0);
  return { cols: heights.length, target, occ, gap, total, filled: 0, wasted: 0 };
}

/** @param {Field} f @param {Brick} b */
function fits(f, b) {
  if (b.col < 0 || b.row < 0 || b.col + b.w > f.cols || b.row + b.h > ROWS) return false;
  for (let y = b.row; y < b.row + b.h; y++) for (let x = b.col; x < b.col + b.w; x++) if (f.occ[y][x]) return false;
  return true;
}

/** @param {Brick} b @param {number} dc @param {number} dr @returns {Brick} */
const shifted = (b, dc, dr) => ({ ...b, col: b.col + dc, row: b.row + dr });

/** Flat bricks spawn in row 1, a square in rows 0 and 1. lastCol is the center column of the last landing, or null.
 * @param {Field} f @param {Kind} k @param {number | null} lastCol @returns {Brick | null} */
function spawn(f, k, lastCol) {
  const col = lastCol === null ? (f.cols - k.w) >> 1 : Math.min(Math.max(lastCol - (k.w >> 1), 0), f.cols - k.w);
  const b = { col, row: k.h === 2 ? 0 : 1, w: k.w, h: k.h };
  return fits(f, b) ? b : null;
}

/** Swap flat and upright around the top-left cell; if blocked, slide left up to length minus 1; else do nothing.
 * @param {Field} f @param {Brick} b @returns {Brick} */
function turn(f, b) {
  const t = { ...b, w: b.h, h: b.w };
  for (let s = 0; s < Math.max(t.w, t.h); s++) if (fits(f, shifted(t, -s, 0))) return shifted(t, -s, 0);
  return b;
}

/** @param {Field} f @param {Brick} b */
function restRow(f, b) {
  let t = b;
  while (fits(f, shifted(t, 0, 1))) t = shifted(t, 0, 1);
  return t;
}

/** Lands the brick. Returns true when it is wasted (any cell above the target line): removed whole, gaps stay open.
 * @param {Field} f @param {Brick} b */
function land(f, b) {
  if (ROWS - b.row > f.target) {
    f.wasted++;
    return true;
  }
  for (let y = b.row; y < b.row + b.h; y++) {
    for (let x = b.col; x < b.col + b.w; x++) {
      f.occ[y][x] = 2;
      if (f.gap[y][x]) f.filled++;
    }
  }
  return false;
}

/** Gap cells a 1x1 brick could reach: free cells reachable from the free cells of row 0 by moving left, right and
 * down, so a gap under an overhang counts while a brick can still slide in. @param {Field} f */
function openGaps(f) {
  const seen = f.occ.map((row) => row.map(() => false));
  const stack = [];
  for (let c = 0; c < f.cols; c++) if (!f.occ[0][c]) stack.push([0, c]);
  let n = 0;
  while (stack.length) {
    const [r, c] = /** @type {number[]} */ (stack.pop());
    if (r >= ROWS || c < 0 || c >= f.cols || f.occ[r][c] || seen[r][c]) continue;
    seen[r][c] = true;
    if (f.gap[r][c]) n++;
    stack.push([r, c - 1], [r, c + 1], [r + 1, c]);
  }
  return n;
}

/** The narrow window: the 16-column span, from a brick boundary to the next boundary at or past 16 columns (16 to 18
 * columns), holding the most gap cells against target. Ties go to the most recent. Returns [start, end).
 * @param {number[]} heights @param {number} target @param {number[][]} spans */
function bestWindow(heights, target, spans) {
  const n = heights.length;
  const w = Math.min(NARROW_COLS, n);
  const cut = (/** @type {number} */ c) => spans.some(([a, b]) => a < c && c < b);
  let best = [n - w, n];
  let most = -1;
  for (let s = 0; s <= n - w; s++) {
    if (cut(s)) continue;
    let e = s + w;
    while (cut(e)) e++;
    const gaps = heights.slice(s, e).reduce((t, h) => t + Math.max(0, target - h), 0);
    if (gaps >= most) {
      most = gaps;
      best = [s, e];
    }
  }
  return best;
}

/** @param {Field} f */
const isOver = (f) => f.wasted >= MAX_WASTED || openGaps(f) === 0;
/** Fall interval in ms, 800 down to 350 in a straight line. */
const interval = (/** @type {number} */ filled, /** @type {number} */ total) => Math.round(800 - 450 * (total ? filled / total : 0));
const percent = (/** @type {number} */ filled, /** @type {number} */ total) => (total ? Math.floor((filled * 100) / total) : 0);

export const _test = Object.freeze({
  mulberry32, weekSeed, drawKind, targetFor, makeField, fits, spawn, turn, restRow, land, openGaps, isOver, bestWindow, interval, percent, KINDS, ROWS,
});

// ---- Browser side ----

/** @template T @param {T | null | undefined} v @param {string} what @returns {T} */
function must(v, what) {
  if (v == null) throw new Error(`Backfill: missing ${what}`);
  return v;
}

/** @param {string} tag @param {Record<string, string>} attrs */
function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

/** @param {string} tag @param {string} cls @param {string} [text] */
function html(tag, cls, text = '') {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  return el;
}

/** Best result for this crop. Storage may be blocked: warn and show no best. @param {string} key @param {number} p */
function saveBest(key, p) {
  try {
    const prev = Number(localStorage.getItem(key));
    const best = Number.isFinite(prev) ? Math.max(prev, p) : p;
    localStorage.setItem(key, String(best));
    return best;
  } catch (e) {
    console.warn('Backfill: best result unavailable', e);
    return null;
  }
}

/** @param {HTMLElement} button the Play button */
export function start(button) {
  const found = button.closest('.backfill');
  if (!(found instanceof HTMLElement)) throw new Error('Backfill: the Play button is not inside .backfill');
  const root = found; // a const of the narrowed type, so the function declarations below keep it
  if (root.classList.contains('is-playing')) return;
  const statusEl = must(root.querySelector('[role="status"]'), 'status element');
  const original = must(root.querySelector('svg'), 'board svg');
  const all = (root.dataset.heights ?? '').split(',').map(Number);
  if (!all.length || all.some((h) => !Number.isInteger(h) || h < 0 || h > 8)) throw new Error('Backfill: bad data-heights');

  // Crop and mode are fixed for the run. The target is always the full-year median; under 768px the board shows the
  // 16 to 18 whole-brick columns with the most gap cells.
  const narrow = matchMedia('(max-width: 767.98px)').matches;
  const spans = [...original.querySelectorAll('rect:not(.loose-brick)')].map((r) => {
    const c = Math.round(Number(r.getAttribute('x')) / PITCH);
    return [c, c + Math.round((Number(r.getAttribute('width')) + 2) / PITCH)];
  });
  const yearTarget = targetFor(all);
  const [offset, end] = narrow ? bestWindow(all, yearTarget, spans) : [0, all.length];
  const f = makeField(all.slice(offset, end), yearTarget);
  if (!f.total) {
    statusEl.textContent = 'No quiet weeks to fill right now.';
    return;
  }
  const bestKey = narrow ? 'backfill.best.16' : 'backfill.best.52';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = mulberry32(weekSeed(new Date()));
  const ac = new AbortController();
  const { signal } = ac;

  // The board: a clone without the loose bricks, plus the game layer. The original goes back on exit.
  const svg = /** @type {SVGSVGElement} */ (original.cloneNode(true));
  svg.querySelectorAll('.loose-brick').forEach((r) => r.remove());
  svg.classList.add('bf-board');
  if (offset) svg.setAttribute('viewBox', `${offset * PITCH} 0 ${f.cols * PITCH - 2} ${ROWS * PITCH - 2}`);
  const goalEl = svgEl('path', { class: 'bf-goal' });
  const gapEl = svgEl('path', { class: 'bf-gap' });
  const landedEl = svgEl('g', {});
  const doneEl = svgEl('path', { class: 'bf-done' });
  const ghostEl = svgEl('rect', { class: 'bf-ghost' });
  const fallEl = svgEl('rect', { class: 'bf-fall' });
  svg.append(goalEl, gapEl, landedEl, doneEl, ghostEl, fallEl);

  /** @param {Element} el @param {Brick} b @param {number} dx @param {number} dy */
  const place = (el, b, dx, dy) => {
    el.setAttribute('x', String((offset + b.col) * PITCH + dx));
    el.setAttribute('y', String(b.row * PITCH + dy));
    el.setAttribute('width', String(b.w * PITCH - 2));
    el.setAttribute('height', String(b.h * PITCH - 2));
  };

  // The module's own UI, in one node that exit removes.
  const ui = html('div', 'bf-ui');
  const stats = html('p', 'bf-line');
  const filledEl = html('span', '');
  const wastedEl = html('span', '');
  const nextEl = html('span', 'bf-next');
  stats.append(filledEl, wastedEl, nextEl);
  const pausedEl = html('p', 'bf-line', 'Paused');
  const resultEl = html('p', 'bf-result');
  const touchRow = html('div', 'bf-touchrow');
  const mainRow = html('div', 'bf-row');

  /** Every control is a clone of the Play button, the only way to get its utility-class styling. A pressed control
   * keeps focus where it was, so a tap never pauses the game.
   * @param {string} label @param {() => void} onClick */
  const control = (label, onClick) => {
    const btn = /** @type {HTMLButtonElement} */ (button.cloneNode(true));
    for (const a of ['onclick', 'id', 'aria-describedby']) btn.removeAttribute(a);
    must(btn.querySelector('span'), 'button label').textContent = label;
    btn.addEventListener('mousedown', (e) => e.preventDefault(), { signal });
    btn.addEventListener('click', () => {
      onClick();
      if (!root.contains(document.activeElement)) root.focus({ preventScroll: true });
    }, { signal });
    return btn;
  };
  /** A game action: runs only while playing, then redraws. @param {() => void} fn */
  const live = (fn) => () => {
    if (state !== 'playing') return;
    fn();
    render();
  };
  touchRow.append(
    control('Left', live(() => nudge(-1))),
    control('Right', live(() => nudge(1))),
    control('Turn', live(() => turnBrick())),
    control('Drop', live(() => hardDrop())),
  );
  const pauseBtn = control('Pause', () => (state === 'playing' ? pause() : resume()));
  const againBtn = control('Play again', () => {
    exit();
    start(button);
  });
  const quitBtn = control('Quit', () => exit());
  mainRow.append(pauseBtn, againBtn, quitBtn);
  ui.append(stats, pausedEl, resultEl, touchRow, mainRow);

  // ---- Run state ----
  /** @type {'playing' | 'paused' | 'over'} */
  let state = 'playing';
  let timer = 0;
  let lastCol = /** @type {number | null} */ (null);
  let kind = drawKind(rand);
  let nextKind = kind;
  let brick = /** @type {Brick} */ ({ col: 0, row: 0, w: 1, h: 1 });

  /** @param {string} text */
  const say = (text) => {
    statusEl.textContent = text;
  };

  /** Target dots: marigold while empty, ultramarine on top of the landed brick once filled. */
  function gapPath() {
    let open = '';
    let done = '';
    f.gap.forEach((row, r) => row.forEach((g, c) => {
      if (!g) return;
      const d = `M${(offset + c) * PITCH + 2} ${r * PITCH + 2}h6v6h-6z`;
      if (f.occ[r][c]) done += d;
      else open += d;
    }));
    gapEl.setAttribute('d', open);
    doneEl.setAttribute('d', done);
  }

  /** The goal line: one dash per column in the gutter above the top row of dots, skipping taller columns. */
  function goalPath() {
    const y = (ROWS - f.target) * PITCH - 2;
    let d = '';
    for (let c = 0; c < f.cols; c++) if (all[offset + c] <= f.target) d += `M${(offset + c) * PITCH} ${y}h${CELL}v2h-${CELL}z`;
    goalEl.setAttribute('d', d);
  }

  function render() {
    place(fallEl, brick, 0, 0);
    place(ghostEl, brick, -3, 3);
    filledEl.textContent = `Dots filled ${f.filled} of ${f.total}`;
    wastedEl.textContent = `Wasted ${f.wasted} of ${MAX_WASTED}`;
  }

  function setMode() {
    stats.hidden = state !== 'playing';
    pausedEl.hidden = state !== 'paused';
    resultEl.hidden = state !== 'over';
    touchRow.hidden = state !== 'playing';
    pauseBtn.hidden = state === 'over';
    againBtn.hidden = state !== 'over';
    pauseBtn.querySelector('span')?.replaceChildren(state === 'paused' ? 'Resume' : 'Pause');
    quitBtn.querySelector('span')?.replaceChildren(state === 'over' ? 'Close' : 'Quit');
    const active = document.activeElement;
    if (active instanceof HTMLElement && ui.contains(active) && active.closest('[hidden]')) root.focus({ preventScroll: true });
  }

  function schedule() {
    clearTimeout(timer);
    timer = window.setTimeout(tick, interval(f.filled, f.total));
  }

  function tick() {
    if (state !== 'playing') return;
    if (!reduced.matches) {
      stepDown();
      render();
    }
    if (state === 'playing') schedule();
  }

  function spawnNext() {
    kind = nextKind;
    nextKind = drawKind(rand);
    // Rows 0 to 3 are always free (terrain tops out at 8 and anything above the target is removed), so a missing
    // spawn cannot happen. If it ever did, ending the run is the defined outcome.
    const b = spawn(f, kind, lastCol);
    if (!b) return finish();
    brick = b;
    const w = nextKind.w * PITCH - 2;
    const h = nextKind.h * PITCH - 2;
    const mark = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, width: String(w), height: String(h), role: 'img', 'aria-label': `Next brick: ${nextKind.name}` });
    mark.append(svgEl('rect', { class: 'bf-nextrect', width: String(w), height: String(h) }));
    nextEl.replaceChildren('Next', mark);
  }

  function settle() {
    const before = f.filled;
    const wasted = land(f, brick);
    lastCol = brick.col + (brick.w >> 1);
    if (wasted) {
      say(`Wasted. That brick ended above the line. ${f.wasted} of ${MAX_WASTED}.`);
    } else {
      const rect = svgEl('rect', { class: 'bf-landed' });
      place(rect, brick, 0, 0);
      landedEl.append(rect);
      gapPath();
      if (Math.floor(f.filled / 10) > Math.floor(before / 10)) say(`Dots filled ${f.filled} of ${f.total}.`);
    }
    if (isOver(f)) finish();
    else spawnNext();
  }

  function finish() {
    state = 'over';
    clearTimeout(timer);
    fallEl.remove();
    ghostEl.remove();
    const pct = percent(f.filled, f.total);
    const best = saveBest(bestKey, pct);
    const text = `You filled ${pct}% of my quiet weeks.${best === null ? '' : ` Best ${best}%.`}`;
    resultEl.textContent = text;
    say(text);
    render();
    setMode();
    fit();
  }

  /** @param {number} dx */
  function nudge(dx) {
    const b = shifted(brick, dx, 0);
    if (fits(f, b)) brick = b;
  }
  function turnBrick() {
    brick = turn(f, brick);
  }
  function stepDown() {
    const b = shifted(brick, 0, 1);
    if (fits(f, b)) brick = b;
    else settle();
  }
  function hardDrop() {
    brick = restRow(f, brick);
    settle();
  }
  function pause() {
    state = 'paused';
    clearTimeout(timer);
    say('Paused');
    setMode();
  }
  function resume() {
    state = 'playing';
    schedule();
    say('Resumed');
    setMode();
  }

  function exit() {
    ac.abort();
    clearTimeout(timer);
    ui.remove();
    svg.replaceWith(original);
    root.classList.remove('is-playing');
    root.style.removeProperty('--bf-ui');
    for (const a of ['role', 'aria-label', 'tabindex']) root.removeAttribute(a);
    statusEl.textContent = '';
    button.focus();
  }

  // ---- Input ----
  /** @type {Record<string, () => void>} */
  const keys = {
    ArrowLeft: live(() => nudge(-1)), a: live(() => nudge(-1)),
    ArrowRight: live(() => nudge(1)), d: live(() => nudge(1)),
    ArrowUp: live(() => turnBrick()), w: live(() => turnBrick()),
    ArrowDown: live(() => stepDown()), s: live(() => stepDown()),
    ' ': live(() => hardDrop()),
    p: () => state === 'playing' ? pause() : state === 'paused' && resume(),
    Escape: () => exit(),
  };
  root.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // On a focused control, Space and Enter belong to the button, not the game.
    if (e.target instanceof HTMLButtonElement && (e.key === ' ' || e.key === 'Enter')) return;
    const act = keys[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (!act) return;
    e.preventDefault();
    if (e.repeat && (e.key === ' ' || e.key === 'Escape' || e.key.toLowerCase() === 'p')) return;
    act();
  }, { signal });
  svg.addEventListener('click', (e) => {
    if (state !== 'playing') return;
    const r = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const col = Math.floor((vb.x + ((e.clientX - r.left) / r.width) * vb.width) / PITCH) - offset;
    const to = Math.min(Math.max(col - (brick.w >> 1), 0), f.cols - brick.w);
    while (brick.col !== to && fits(f, shifted(brick, Math.sign(to - brick.col), 0))) brick = shifted(brick, Math.sign(to - brick.col), 0);
    render();
  }, { signal });
  // Leaving the game pauses it: focus moving outside the region, or the tab being hidden.
  root.addEventListener('focusout', (e) => {
    if (state === 'playing' && !(e.relatedTarget instanceof Node && root.contains(e.relatedTarget))) pause();
  }, { signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing') pause();
  }, { signal });

  /** Playing or over: tell the CSS how much room the status line and controls need, then scroll (instantly) so the
   * board top through the last control (Drop, or Play again and Close once over) is on screen, or that control's bottom
   * meets the viewport's bottom if that is taller. */
  function fit() {
    if (state === 'paused') return;
    const last = state === 'over' ? mainRow : touchRow;
    root.style.setProperty('--bf-ui', `${last.getBoundingClientRect().bottom - svg.getBoundingClientRect().bottom}px`);
    const top = svg.getBoundingClientRect().top;
    const bottom = last.getBoundingClientRect().bottom;
    const dy = bottom > innerHeight || bottom - top > innerHeight ? bottom - innerHeight : Math.min(top, 0);
    if (Math.abs(dy) > 0.01) scrollBy({ top: Math.sign(dy) * Math.ceil(Math.abs(dy)), behavior: 'instant' });
  }
  addEventListener('resize', fit, { signal });
  addEventListener('orientationchange', fit, { signal });

  // ---- Go ----
  original.replaceWith(svg);
  button.closest('.backfill-idle')?.after(ui);
  root.classList.add('is-playing');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', 'Backfill game');
  root.setAttribute('tabindex', '-1');
  goalPath();
  gapPath();
  spawnNext();
  render();
  setMode();
  root.focus({ preventScroll: true });
  fit();
  say('Each column is a week of my GitHub year. Fill the dots up to the line. Three wasted bricks end the run.');
  schedule();
}
