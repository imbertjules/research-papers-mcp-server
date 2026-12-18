import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const MCP_ACCEPT = 'application/json, text/event-stream';
const REPO_ROOT = join(import.meta.dirname, '..');

async function waitForListen(proc, timeoutMs = 15_000) {
    let buffer = '';
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            reject(new Error(`Server did not start within ${timeoutMs}ms. Log:\n${buffer}`));
        }, timeoutMs);
        const onData = (chunk) => {
            buffer += chunk.toString();
            if (buffer.includes('listening on port')) {
                clearTimeout(timer);
                resolve(buffer);
            }
        };
        proc.stdout.on('data', onData);
        proc.stderr.on('data', onData);
        proc.on('exit', (code) => {
            clearTimeout(timer);
            reject(new Error(`Server exited early (${code}). Log:\n${buffer}`));
        });
    });
}

async function withServer(envExtra, fn) {
    const storage = await mkdtemp(join(tmpdir(), 'rpmcp-test-'));
    const port = 18_000 + Math.floor(Math.random() * 1000);
    const env = {
        ...process.env,
        APIFY_LOCAL_STORAGE_DIR: storage,
        ACTOR_WEB_SERVER_PORT: String(port),
        APIFY_CONTAINER_PORT: String(port),
        ...envExtra,
    };
    const proc = spawn('node', ['dist/main.js'], { cwd: REPO_ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
    try {
        await waitForListen(proc);
        return await fn(port);
    } finally {
        proc.kill('SIGINT');
        await new Promise((r) => proc.on('exit', r));
        await rm(storage, { recursive: true, force: true });
    }
}

test('standby readiness probe and MCP initialize', async () => {
    await withServer({ APIFY_META_ORIGIN: 'STANDBY' }, async (port) => {
        const base = `http://127.0.0.1:${port}`;
        const probe = await fetch(base, { headers: { 'x-apify-container-server-readiness-probe': '1' } });
        assert.equal(probe.status, 200);
        assert.equal((await probe.text()).trim(), 'ok');

        const init = await fetch(`${base}/mcp`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', accept: MCP_ACCEPT },
            body: JSON.stringify({
                jsonrpc: '2.0',
                id: 1,
                method: 'initialize',
                params: {
                    protocolVersion: '2024-11-05',
                    capabilities: {},
                    clientInfo: { name: 'standby-test', version: '1' },
                },
            }),
        });
        assert.equal(init.status, 200);
        const body = await init.text();
        assert.match(body, /research-papers-mcp/);
    });
});

test('standby lists MCP tools after initialize', async () => {
    await withServer({ APIFY_META_ORIGIN: 'STANDBY' }, async (port) => {
        const base = `http://127.0.0.1:${port}`;
        const headers = { 'content-type': 'application/json', accept: MCP_ACCEPT };

        const init = await fetch(`${base}/mcp`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                jsonrpc: '2.0',
                id: 1,
                method: 'initialize',
                params: {
                    protocolVersion: '2024-11-05',
                    capabilities: {},
                    clientInfo: { name: 'standby-test', version: '1' },
                },
            }),
        });
        assert.equal(init.status, 200);

        const listed = await fetch(`${base}/mcp`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }),
        });
        assert.equal(listed.status, 200);
        const body = await listed.text();
        assert.match(body, /search_pubmed/);
        assert.match(body, /search_arxiv/);
        assert.match(body, /search_clinical_trials/);
    });
});