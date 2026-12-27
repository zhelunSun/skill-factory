// Run with Node 18+ from the repository root: node --test tests/pair.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const engine = read('pair-test.html').match(/<script id="pair-engine">([\s\S]*?)<\/script>/)[1];
// Exercise the same code shipped to browsers. No user data is evaluated as JS.
const Pair = vm.runInNewContext(engine + '\nPair');
const ticket = JSON.parse(read('references/example.json'));
const run = (pair, a = pair.a.expected, b = pair.b.expected) =>
  Pair.grade(pair, JSON.stringify(a), JSON.stringify(b));

for (const pair of Pair.cases) {
  test(pair.name + ': exact replies pass, sample and swapped replies fail', () => {
    assert.equal(run(pair).pass, true);
    assert.equal(run(pair, pair.a.demo, pair.b.demo).pass, false);
    assert.equal(run(pair, pair.b.expected, pair.a.expected).pass, false);
    assert.ok(run(pair).changed.length > 0);
    assert.ok(run(pair).stable.length > 0);
  });
}

test('ticket: report changed and invariant fields, ignoring key order', () => {
  const a = {assigned_to: 'Aya', escalated: false, ticket_id: 'T-42'};
  const result = run(ticket, a);
  assert.ok(result.pass);
  assert.deepEqual([...result.changed], ['escalated']);
  assert.deepEqual([...result.stable], ['ticket_id', 'assigned_to']);
  const wrong = run(ticket, a, {...ticket.b.expected, ticket_id: 'T-43'});
  assert.equal(wrong.pass, false);
  assert.ok(wrong.a.pass);
  assert.match(wrong.b.errors[0], /ticket_id.*T-42.*T-43/);
});

test('empty or malformed replies fail independently', () => {
  const result = Pair.grade(ticket, '', 'Here is the answer: {}');
  assert.equal(result.a.pass, false);
  assert.equal(result.b.pass, false);
  assert.equal(result.pass, false);
  assert.equal(Pair.grade(ticket, '1e999', 'null').pass, false);
});

test('types, extra fields, array order and missing values are significant', () => {
  const expected = {items: [{id: 1}, {id: 2}], note: null};
  const pair = {...ticket, a: {...ticket.a, expected}};
  assert.ok(run(pair).pass);
  for (const bad of [
    {items: expected.items},
    {...expected, invented: 'value'},
    {...expected, items: [{id:'1'}, {id:2}]},
    {...expected, items: [{id:2}, {id:1}]},
    {...expected, items: [{id:1}]}
  ]) assert.equal(run(pair, bad).pass, false);
});

test('reject bad imports and keep only case fields', () => {
  for (const bad of [null, {}, {...ticket, name: ''}, {...ticket, b: ticket.a},
                     {...ticket, b: {prompt:'x', expected:[]}}])
    assert.throws(() => Pair.validate(bad));
  const imported = Pair.validate({...ticket, reply: 'do not export'});
  assert.equal('reply' in imported, false);
  const extraKey = JSON.parse('{"__proto__":{"x":1}}');
  assert.equal(run(ticket, {...ticket.a.expected, ...extraKey}).pass, false);
  assert.equal({}.x, undefined);
});
