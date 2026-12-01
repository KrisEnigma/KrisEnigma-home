// Unit tests for the contact mailer Worker. Run: pnpm test:unit
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../functions/contact-resend.js';

const env = { RESEND_API_KEY: 'test-key' };
let sent;

beforeEach(() => {
  sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url, body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
  };
});

function post(body, headers = {}) {
  return new Request('https://mailer.example/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://krisenigma.com', ...headers },
    body: JSON.stringify(body),
  });
}

const valid = () => ({
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'Preguntas',
  message: 'Hola Kris',
  urltrap: '',
  formStart: Date.now() - 10_000,
});

test('answers CORS preflight for the site origin', async () => {
  const res = await worker.fetch(new Request('https://mailer.example/', { method: 'OPTIONS', headers: { Origin: 'https://krisenigma.com' } }), env);
  assert.equal(res.status, 204);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), 'https://krisenigma.com');
});

test('rejects posts from foreign origins', async () => {
  const res = await worker.fetch(post(valid(), { Origin: 'https://evil.example' }), env);
  assert.equal(res.status, 403);
  assert.equal(sent.length, 0);
});

test('honeypot: fake success, nothing sent', async () => {
  const res = await worker.fetch(post({ ...valid(), urltrap: 'http://spam' }), env);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).success, true);
  assert.equal(sent.length, 0);
});

test('too fast or missing timestamp is refused', async () => {
  for (const formStart of [Date.now(), undefined, 'abc']) {
    const res = await worker.fetch(post({ ...valid(), formStart }), env);
    assert.equal(res.status, 400);
    assert.equal((await res.json()).code, 'too_fast');
  }
  assert.equal(sent.length, 0);
});

test('missing fields and bad emails get specific codes', async () => {
  let res = await worker.fetch(post({ ...valid(), message: ' ' }), env);
  assert.equal((await res.json()).code, 'required');
  res = await worker.fetch(post({ ...valid(), email: 'not-an-email' }), env);
  assert.equal((await res.json()).code, 'invalid_email');
});

test('escapes HTML and strips header-breaking characters', async () => {
  const res = await worker.fetch(post({
    ...valid(),
    name: 'Eve <img src=x onerror=alert(1)>\r\nBcc: x@y.z',
    message: '<script>alert(1)</script>\nline 2',
  }), env);
  assert.equal(res.status, 200);
  const { body } = sent[0];
  assert.ok(!body.html.includes('<script>'));
  assert.ok(!body.html.includes('<img src=x'));
  assert.ok(body.html.includes('&lt;script&gt;'));
  assert.ok(body.html.includes('line 2'));
  assert.ok(!/[\r\n<>]/.test(body.from.replace(/<noreply@krisenigma\.com>$/, '')));
  assert.equal(body.reply_to, 'ada@example.com');
  assert.deepEqual(body.to, ['kris@krisenigma.com']);
});

test('a Resend failure is a 500 that leaks nothing', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ name: 'validation_error', message: 'secret detail' }), { status: 422 });
  const res = await worker.fetch(post(valid()), env);
  assert.equal(res.status, 500);
  const text = await res.text();
  assert.ok(!text.includes('secret detail'));
  assert.equal(JSON.parse(text).code, 'server');
});

test('successful send returns the Resend id', async () => {
  const res = await worker.fetch(post(valid()), env);
  const json = await res.json();
  assert.equal(json.success, true);
  assert.equal(json.id, 'email_123');
});
