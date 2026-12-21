const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateContact } = require('../lib/contact');

const valid = { username: ' Demo ', email: 'demo@example.test', content: ' Hello ' };

test('normalizes a valid contact message', () => {
  assert.deepEqual(validateContact(valid), {
    username: 'Demo', email: 'demo@example.test', content: 'Hello'
  });
});

test('rejects malformed, missing, oversized or repeated form values', () => {
  for (const input of [
    null, [], {}, { ...valid, email: 'invalid' },
    { ...valid, username: ' ' }, { ...valid, content: 'a'.repeat(2001) },
    { ...valid, email: ['a@example.test', 'b@example.test'] }
  ]) assert.equal(validateContact(input), null);
});

test('rejects attempts to submit extra credential or payment fields', () => {
  for (const key of ['password', 'passward', 'number', 'cvc', 'cardno']) {
    assert.equal(validateContact({ ...valid, [key]: 'test' }), null);
  }
});
