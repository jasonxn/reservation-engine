// Exhaustive search of the ORIGINAL rules: no trace under 4 steps shows both bugs.
import { test } from 'node:test';
import assert from 'node:assert/strict';

type State = { free: number; active: Record<string, number>; used: string[] };
type Bug = 'resize' | 'move';

// The buggy pseudocode from the task, as a pure function.
function step(s: State, op: string, id: string, x: string | number): [State, Bug?] | null {
  const t: State = structuredClone(s);
  if (op === 'reserve') {
    const n = x as number;
    if (t.used.includes(id) || n > t.free) return null;
    t.active[id] = n; t.used.push(id); t.free -= n;
    return [t];
  }
  const old = t.active[id];
  if (old === undefined) return null;
  if (op === 'resize') {
    const n = x as number;
    if (n > t.free + old) return null;
    t.free -= Math.max(0, n - old); t.active[id] = n;
    return [t, n < old ? 'resize' : undefined];
  }
  const b = x as string;
  if (b in t.active) return null;
  const reused = t.used.includes(b);
  delete t.active[id]; t.active[b] = old;
  if (!reused) t.used.push(b);
  return [t, reused ? 'move' : undefined];
}

// Rejected operations change nothing, so only accepted ones need exploring.
function exposesBoth(s: State, depth: number, found: Set<Bug>): boolean {
  if (found.size === 2) return true;
  if (depth === 0) return false;
  const ids = ['a', 'b', 'c', 'd'];
  for (const id of ids)
    for (const [op, args] of [['reserve', [1, 2, 3, 4, 5]], ['resize', [1, 2, 3, 4, 5]], ['move', ids]] as const)
      for (const x of args) {
        const r = step(s, op, id, x);
        if (!r) continue;
        const next = new Set(found);
        if (r[1]) next.add(r[1]);
        if (exposesBoth(r[0], depth - 1, next)) return true;
      }
  return false;
}

const start: State = { free: 5, active: {}, used: [] };

test('the shortest trace exposing both bugs has 4 operations', () => {
  assert.equal(exposesBoth(start, 3, new Set()), false);
  assert.equal(exposesBoth(start, 4, new Set()), true);
});
