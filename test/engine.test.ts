import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Engine } from '../src/engine.ts';

test('shrinking a reservation returns units', () => {
  const e = new Engine();
  e.reserve('a', 2);
  assert.equal(e.resize('a', 1), true);
  assert.equal(e.free, 4);
});

test('move rejects a previously used id and changes nothing', () => {
  const e = new Engine();
  e.reserve('a', 2);
  e.move('a', 'b');
  assert.equal(e.move('b', 'a'), false);
  assert.deepEqual([...e.active], [['b', 2]]);
});
