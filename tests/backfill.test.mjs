import { test } from 'node:test';
import assert from 'node:assert/strict';
import { _test as g } from '../public/game/backfill.js';

const TODAY = [0,0,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,1,1,2,1,1,2,2,3,2,5,4,4,5,4,4,3,3,1,1,5,8,1,1,1];
const flat = (n, h) => Array(n).fill(h);

test('same seed gives the same sequence, another seed differs', () => {
  const run = (seed) => { const r = g.mulberry32(seed); return Array.from({ length: 50 }, () => g.drawKind(r).name); };
  assert.deepEqual(run(202653), run(202653));
  assert.notDeepEqual(run(202653), run(202701));
});

test('week seed is the ISO year times 100 plus the ISO week, in UTC', () => {
  assert.equal(g.weekSeed(new Date('2026-12-31T12:00:00Z')), 202653);
  assert.equal(g.weekSeed(new Date('2027-01-03T23:59:00Z')), 202653);
  assert.equal(g.weekSeed(new Date('2027-01-04T00:00:00Z')), 202701);
});

test('weights are roughly respected over 10,000 draws', () => {
  const r = g.mulberry32(1);
  const n = Object.fromEntries(g.KINDS.map((k) => [k.name, 0]));
  for (let i = 0; i < 10000; i++) n[g.drawKind(r).name]++;
  for (const k of g.KINDS) assert.ok(Math.abs(n[k.name] - k.weight * 100) < 300, `${k.name} ${n[k.name]}`);
});

test('target is the median rounded half up, at least 3', () => {
  assert.equal(g.targetFor(TODAY), 3);
  assert.equal(g.targetFor(TODAY.slice(-16)), 4); // median 3.5
  assert.equal(g.targetFor(flat(10, 1)), 3);
  assert.equal(g.targetFor(flat(10, 6)), 6);
});

test("today's field has a target of 3 and 88 gap cells", () => {
  const f = g.makeField(TODAY);
  assert.equal(f.target, 3);
  assert.equal(f.total, 88);
});

test('an all-zero field and a field shorter than 16 columns', () => {
  const z = g.makeField(flat(52, 0));
  assert.equal(z.target, 3);
  assert.equal(z.total, 156);
  const short = g.makeField([0, 1, 2, 0, 0]);
  assert.equal(short.cols, 5);
  assert.equal(short.total, 3 + 2 + 1 + 3 + 3);
});

test('a field with no gap cells has total 0 and a 0 percent, never NaN', () => {
  const f = g.makeField(flat(16, 5));
  assert.equal(f.total, 0);
  assert.equal(g.percent(0, 0), 0);
  assert.equal(g.interval(0, 0), 800);
});

test('speed runs from 800 ms to 350 ms in a straight line', () => {
  assert.equal(g.interval(0, 100), 800);
  assert.equal(g.interval(100, 100), 350);
  assert.equal(g.interval(50, 100), 575);
});

test('a brick lands on terrain and on earlier bricks', () => {
  const f = g.makeField(flat(8, 1));
  const first = g.restRow(f, { col: 2, row: 1, w: 2, h: 1 });
  assert.equal(first.row, 10); // row 11 is terrain
  assert.equal(g.land(f, first), false);
  const second = g.restRow(f, { col: 3, row: 1, w: 1, h: 2 });
  assert.equal(second.row, 8); // rests on the first brick at row 10, rows 8 and 9
});

test('turning needs free cells, slides left, and does nothing when stuck', () => {
  const f = g.makeField([0, 0, 0, 0, 0, 0]);
  // Flat triple at the right edge turns upright in place: grows downward from the top-left cell.
  assert.deepEqual(g.turn(f, { col: 3, row: 1, w: 3, h: 1 }), { col: 3, row: 1, w: 1, h: 3 });
  // Upright triple at the right edge turns flat: needs 3 columns, so it slides left to fit.
  assert.deepEqual(g.turn(f, { col: 5, row: 1, w: 1, h: 3 }), { col: 3, row: 1, w: 3, h: 1 });
  // Upright near the floor cannot grow downward: nothing fits, so nothing changes.
  const low = { col: 1, row: 11, w: 2, h: 1 };
  assert.deepEqual(g.turn(f, low), low);
  // A square never changes.
  const sq = { col: 1, row: 1, w: 2, h: 2 };
  assert.deepEqual(g.turn(f, sq), sq);
});

test('a turn never extends above row 0', () => {
  const f = g.makeField(flat(6, 0));
  for (let row = 0; row < 11; row++) {
    for (const [w, h] of [[2, 1], [1, 2], [3, 1], [1, 3]]) {
      const t = g.turn(f, { col: 2, row, w, h });
      assert.ok(t.row >= 0 && t.col >= 0 && t.col + t.w <= 6);
    }
  }
});

test('a turn blocked by terrain slides left into free cells', () => {
  const f = g.makeField([0, 0, 0, 4, 0, 0]); // the wall in column 3 holds rows 8 to 11
  // Upright at column 3 would need row 8 of the wall, so it slides one cell left.
  assert.deepEqual(g.turn(f, { col: 3, row: 7, w: 2, h: 1 }), { col: 2, row: 7, w: 1, h: 2 });
});

test('a brick that ends above the target line is wasted and leaves the field unchanged', () => {
  const f = g.makeField(flat(6, 0)); // target 3
  const tall = g.restRow(f, { col: 0, row: 0, w: 1, h: 3 });
  assert.equal(g.land(f, tall), false); // top at level 3, on the line
  const second = g.restRow(f, { col: 0, row: 1, w: 1, h: 1 });
  assert.equal(g.land(f, second), true); // level 4
  assert.equal(f.wasted, 1);
  assert.equal(f.filled, 3);
  assert.equal(f.occ[second.row][0], 0);
});

test('a brick on a wall column is wasted', () => {
  const f = g.makeField([5, 5, 0, 0, 0, 0]); // median 2.5 rounds to 3
  assert.equal(f.target, 3);
  const b = g.restRow(f, { col: 0, row: 1, w: 2, h: 1 });
  assert.equal(g.land(f, b), true);
  assert.equal(f.filled, 0);
});

test('a roof that stays on the line leaves the cells beneath it unfilled and not open', () => {
  const f = g.makeField([2, 0, 0, 2, 3, 3, 3, 3]); // target 3 (median 2.5)
  assert.equal(f.target, 3);
  const before = g.openGaps(f);
  // Place a flat triple at row 9 (level 3) spanning columns 0 to 2: columns 1 and 2 are empty below it.
  const roof = { col: 0, row: 9, w: 3, h: 1 };
  assert.equal(g.fits(f, roof), true);
  g.land(f, roof);
  // Column 0 gains a filled cell at level 3. Columns 1 and 2: the gap cells under the roof are not filled and not open.
  assert.equal(f.filled, 3, 'only cells at or below the line that the roof occupies count');
  assert.ok(g.openGaps(f) < before);
  assert.equal(f.occ[10][1], 0);
  assert.equal(f.gap[10][1], true);
  // The gap cell under the roof is not open to the sky.
  const open = (r, c) => { for (let y = 0; y < r; y++) if (f.occ[y][c]) return false; return f.gap[r][c] && !f.occ[r][c]; };
  assert.equal(open(10, 1), false);
});

test('the run ends at three wasted bricks', () => {
  const f = g.makeField(flat(6, 0));
  f.wasted = 2;
  assert.equal(g.isOver(f), false);
  f.wasted = 3;
  assert.equal(g.isOver(f), true);
});

test('the run ends when no gap cell is reachable', () => {
  const f = g.makeField([3, 0, 3]); // one basin, target 3
  assert.equal(g.isOver(f), false);
  g.land(f, { col: 1, row: 9, w: 1, h: 3 }); // fills the basin to the line
  assert.equal(f.filled, 3);
  assert.equal(g.isOver(f), true);
});

test('a roofed-only field ends the run when every roofed gap is sealed on both sides', () => {
  const f = g.makeField([2, 0, 0, 2, 3, 3, 3, 3]);
  g.land(f, { col: 0, row: 9, w: 3, h: 1 }); // roof over columns 1 and 2 at level 3
  g.land(f, { col: 3, row: 9, w: 1, h: 1 });
  // Remaining empty gap cells are all under the roof or have a brick above them.
  for (let c = 0; c < f.cols; c++) {
    // every gap cell in columns 0 to 3 is either filled or roofed
    for (let r = 0; r < 12; r++) if (f.gap[r][c] && !f.occ[r][c]) assert.ok(f.occ[9][c] === 2 || f.occ.slice(0, r).some((row) => row[c]));
  }
  assert.equal(g.openGaps(f), 0);
  assert.equal(g.isOver(f), true);
});

test('a gap under an overhang that a brick can slide into keeps the run going', () => {
  const f = g.makeField([3, 0, 0, 0, 3, 3, 3]); // target 3, basin in columns 1 to 3
  g.land(f, { col: 1, row: 9, w: 2, h: 1 }); // overhang at level 3 over columns 1 and 2; column 3 stays open
  g.land(f, { col: 3, row: 11, w: 1, h: 1 }); // column 3 filled at the floor only
  assert.equal(f.occ[9][1], 2);
  assert.equal(g.fits(f, { col: 2, row: 10, w: 1, h: 1 }), true);
  assert.equal(g.openGaps(f) > 0, true);
  assert.equal(g.isOver(f), false);
  assert.equal(g.openGaps(f), 6); // column 3 rows 9 and 10, plus the four cells under the overhang, reached from column 3
});

test('a fully sealed gap ends the run', () => {
  const f = g.makeField([3, 0, 0, 3, 3, 3]); // basin in columns 1 and 2
  g.land(f, { col: 1, row: 9, w: 2, h: 1 }); // roof at level 3 seals rows 10 and 11 between the walls
  assert.equal(f.filled, 2);
  assert.equal(g.openGaps(f), 0);
  assert.equal(g.isOver(f), true);
});

test('the narrow window picks the 16-column span with the most gaps against the year target', () => {
  // Quiet weeks (height 0) only at columns 20 to 35; busy (height 5) elsewhere. Target 3.
  const h = flat(52, 5).map((v, i) => (i >= 20 && i < 36 ? 0 : v));
  assert.deepEqual(g.bestWindow(h, 3, []), [20, 36]);
  // A narrower quiet run in the recent weeks loses to the longer, older one.
  const k = flat(52, 5).map((v, i) => (i >= 10 && i < 26 ? 0 : i >= 44 && i < 50 ? 0 : v));
  assert.deepEqual(g.bestWindow(k, 3, []), [10, 26]);
});

test('the narrow window breaks ties by the most recent span, and snaps to whole bricks', () => {
  assert.deepEqual(g.bestWindow(flat(52, 0), 3, []), [36, 52]);
  const [s, e] = g.bestWindow(flat(52, 0), 3, [[48, 51]]);
  assert.ok(e - s >= 16 && e - s <= 18);
  assert.ok(!(s > 48 && s < 51) && !(e > 48 && e < 51));
});

test("narrow mode on today's year keeps the full-year target and far more than 9 gap cells", () => {
  const target = g.targetFor(TODAY);
  assert.equal(target, 3);
  const [s, e] = g.bestWindow(TODAY, target, []);
  const f = g.makeField(TODAY.slice(s, e), target);
  assert.equal(f.target, 3);
  assert.ok(e - s >= 16 && e - s <= 18);
  assert.ok(f.total > g.makeField(TODAY.slice(-16)).total);
  assert.equal(g.makeField(TODAY.slice(-16), target).target, 3);
});

test('spawn rows: flat bricks in row 1, a square in rows 0 and 1, clamped to the field', () => {
  const f = g.makeField(TODAY);
  const [single, double, triple, square] = g.KINDS;
  assert.equal(g.spawn(f, single, null)?.row, 1);
  assert.equal(g.spawn(f, double, null)?.row, 1);
  assert.equal(g.spawn(f, triple, null)?.row, 1);
  assert.deepEqual(g.spawn(f, square, null), { col: 25, row: 0, w: 2, h: 2 });
  assert.equal(g.spawn(f, triple, 51)?.col, 49);
  assert.equal(g.spawn(f, triple, 0)?.col, 0);
});

test('after any landing in a seeded random play, rows 0 to 3 stay free and a spawn always fits', () => {
  for (const heights of [TODAY, TODAY.slice(-16), flat(52, 0), flat(20, 8)]) {
    for (let seed = 1; seed <= 20; seed++) {
      const rand = g.mulberry32(seed);
      const f = g.makeField(heights);
      let last = null;
      for (let i = 0; i < 80 && !g.isOver(f); i++) {
        const b = g.spawn(f, g.drawKind(rand), last);
        assert.ok(b, 'spawn fits');
        let cur = b;
        for (let m = 0; m < 3; m++) cur = rand() < 0.5 ? g.turn(f, cur) : cur;
        const moved = { ...cur, col: Math.min(Math.floor(rand() * f.cols), f.cols - cur.w) };
        if (g.fits(f, moved)) cur = moved;
        cur = g.restRow(f, cur);
        g.land(f, cur);
        last = cur.col + (cur.w >> 1);
        for (let r = 0; r < 4; r++) assert.ok(f.occ[r].every((v) => v === 0), `row ${r} free`);
      }
    }
  }
});

test('the module exports only start and a frozen _test', async () => {
  const m = await import('../public/game/backfill.js');
  assert.deepEqual(Object.keys(m).sort(), ['_test', 'start']);
  assert.ok(Object.isFrozen(m._test));
});
