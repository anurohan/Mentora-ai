import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { test, before, after } from 'node:test';

const port = 4199;
let dataDir;
let server;
const request = async (path, options = {}) => {
  const response = await fetch(`http://127.0.0.1:${port}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) } });
  const body = response.status === 204 ? null : await response.json().catch(() => ({}));
  return { response, body };
};
const startServer = () => spawn(process.execPath, ['dist/server.js'], { env: { ...process.env, PORT: String(port), MENTORA_DATA_DIR: dataDir, MENTORA_AUTH_MODE: 'local' }, stdio: 'ignore' });
const waitForServer = async () => { for (let attempt = 0; attempt < 40; attempt += 1) { try { await fetch(`http://127.0.0.1:${port}/`); return; } catch { await new Promise(resolve => setTimeout(resolve, 50)); } } throw new Error('Local-mode server did not start'); };

before(async () => { dataDir = await mkdtemp(join(tmpdir(), 'mentora-local-')); server = startServer(); await waitForServer(); });
after(async () => { server?.kill(); await rm(dataDir, { recursive: true, force: true }); });

test('local single-user mode is direct, persistent, and cloud-disabled', async () => {
  const state = await request('/api/state');
  assert.equal(state.response.status, 200);
  assert.equal(state.body.user.id, 'local-development-user');
  assert.equal((await request('/api/register', { method: 'POST', body: '{}' })).response.status, 404);
  assert.equal((await request('/api/login', { method: 'POST', body: '{}' })).response.status, 404);
  assert.equal((await request('/api/cloud/status')).response.status, 503);
  const session = await request('/api/sessions/start', { method: 'POST', body: JSON.stringify({ subject: 'Local persistence' }) });
  assert.equal(session.response.status, 201);
  await new Promise(resolve => { server.once('exit', resolve); server.kill(); });
  server = startServer(); await waitForServer();
  const restarted = await request('/api/state');
  assert.equal(restarted.body.sessions.some(item => item.id === session.body.id), true);
  const stored = JSON.parse(await readFile(join(dataDir, 'mentora.json'), 'utf8'));
  assert.equal(stored.users.some(item => item.id === 'local-development-user'), true);
});
