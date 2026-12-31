import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDemoSession } from './assistant.mjs';

test('proposal is read-only until explicitly accepted', () => {
  const s = createDemoSession();
  const result = s.run({ type: 'suggest' });
  assert.equal(result.status, 'proposed');
  assert.deepEqual(s.snapshot().accepted, []);
  assert.deepEqual(s.run({ type: 'accept', token: result.token }), { status: 'accepted' });
  assert.deepEqual(s.snapshot().accepted, ['demo-a']);
});

test('cancellation never commits a proposal', () => {
  const s = createDemoSession();
  const result = s.run({ type: 'suggest' });
  assert.equal(s.run({ type: 'cancel', token: result.token }).status, 'cancelled');
  assert.equal(s.run({ type: 'accept', token: result.token }).status, 'stale-or-missing');
  assert.deepEqual(s.snapshot().accepted, []);
});

test('preference normalization and matching', () => {
  const s = createDemoSession();
  assert.equal(s.run({ type: 'preference', tag: ' COLD ' }).tag, 'cold');
  assert.equal(s.run({ type: 'suggest' }).id, 'demo-b');
});

test('correction invalidates outstanding proposal', () => {
  const s = createDemoSession();
  s.run({ type: 'preference', tag: 'warm' });
  const first = s.run({ type: 'suggest' });
  s.run({ type: 'preference', tag: 'cold' });
  const next = s.run({ type: 'suggest' });
  assert.equal(next.id, 'demo-b');
  assert.equal(s.run({ type: 'accept', token: first.token }).status, 'stale-or-missing');
  assert.deepEqual(s.snapshot().accepted, []);
  assert.equal(s.run({ type: 'accept', token: next.token }).status, 'accepted');
});

test('a new proposal invalidates the earlier token', () => {
  const s = createDemoSession();
  const first = s.run({ type: 'suggest' });
  const second = s.run({ type: 'suggest' });
  assert.notEqual(first.token, second.token);
  assert.equal(s.run({ type: 'cancel', token: first.token }).status, 'stale-or-missing');
  assert.equal(s.run({ type: 'accept', token: second.token }).status, 'accepted');
});

test('replayed acceptance cannot add a second record', () => {
  const s = createDemoSession();
  const result = s.run({ type: 'suggest' });
  s.run({ type: 'accept', token: result.token });
  assert.equal(s.run({ type: 'accept', token: result.token }).status, 'stale-or-missing');
  assert.deepEqual(s.snapshot().accepted, ['demo-a']);
});

test('accepted example is not repeated', () => {
  const s = createDemoSession();
  const first = s.run({ type: 'suggest' });
  s.run({ type: 'accept', token: first.token });
  const second = s.run({ type: 'suggest' });
  assert.equal(second.id, 'demo-b');
});

test('no candidate returns an explicit no-match state', () => {
  const s = createDemoSession();
  s.run({ type: 'preference', tag: 'unlisted' });
  assert.deepEqual(s.run({ type: 'suggest' }), { status: 'no-example-match' });
  assert.equal(s.snapshot().pending, null);
});

test('exhausted matching choices are not silently repeated', () => {
  const s = createDemoSession();
  s.run({ type: 'preference', tag: 'cold' });
  const result = s.run({ type: 'suggest' });
  s.run({ type: 'accept', token: result.token });
  assert.equal(s.run({ type: 'suggest' }).status, 'no-example-match');
});

test('invalid or unsupported input cannot mutate session', () => {
  const s = createDemoSession();
  const result = s.run({ type: 'suggest' });
  const before = s.snapshot();
  assert.equal(s.run({ type: 'preference', tag: {} }).status, 'invalid-preference');
  assert.equal(s.run(null).status, 'unsupported');
  assert.equal(s.run({ type: 'unknown' }).status, 'unsupported');
  assert.equal(s.run({ type: 'accept', token: String(result.token) }).status, 'stale-or-missing');
  assert.deepEqual(s.snapshot(), before);
});

test('independent sessions do not share history', () => {
  const a = createDemoSession();
  const b = createDemoSession();
  const result = a.run({ type: 'suggest' });
  a.run({ type: 'accept', token: result.token });
  assert.deepEqual(b.snapshot().accepted, []);
  assert.equal(b.run({ type: 'suggest' }).id, 'demo-a');
});

test('returned proposal and snapshot cannot alter session state', () => {
  const s = createDemoSession();
  const result = s.run({ type: 'suggest' });
  const before = s.snapshot();
  result.id = 'tampered';
  before.accepted.push('tampered');
  before.pending.id = 'tampered';
  assert.deepEqual(s.snapshot().accepted, []);
  assert.equal(s.snapshot().pending.id, 'demo-a');
});
