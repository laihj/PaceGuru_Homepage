import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  A7S_COLLECT_URL,
  isAutomatedUserAgent,
  reportA7sCrawler,
} from '../src/lib/a7s.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const layoutPath = path.join(projectRoot, 'src', 'app', 'layout.js');

function makeRequest({ url = 'https://paceguru.app/en', headers = {}, method = 'GET', ip = '' } = {}) {
  const parsed = new URL(url);
  return {
    url,
    method,
    ip,
    nextUrl: {
      pathname: parsed.pathname,
      search: parsed.search,
      protocol: parsed.protocol,
    },
    headers: new Headers({
      host: parsed.host,
      ...headers,
    }),
  };
}

test('installs the A7s queue snippet and deferred script tag in root layout head', async () => {
  const layout = await readFile(layoutPath, 'utf8');
  const headMatch = layout.match(/<head>([\s\S]*?)<\/head>/);
  assert.ok(headMatch, 'RootLayout must render a <head> element');

  const head = headMatch[1];
  assert.match(head, /window\.a7s=window\.a7s\|\|function\(\)\{\(window\.a7s\.q=window\.a7s\.q\|\|\[\]\)\.push\(arguments\)\};/);
  assert.match(head, /data-site="s_v60d6ncc"/);
  assert.match(head, /data-scroll-depth/);
  assert.match(head, /data-outbound-links/);
  assert.match(head, /src="https:\/\/a7s\.ai\/js\/a7s\.js"/);
});

test('isAutomatedUserAgent detects AI crawlers and bots while ignoring browsers', () => {
  for (const ua of [
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot',
    'OAI-SearchBot/1.0',
    'ChatGPT-User/1.0',
    'ClaudeBot/1.0; +claudebot@anthropic.com',
    'PerplexityBot/1.0',
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36; Bytespider',
  ]) {
    assert.equal(isAutomatedUserAgent(ua), true, `Expected bot match for ${ua}`);
  }

  for (const ua of [
    '',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  ]) {
    assert.equal(isAutomatedUserAgent(ua), false, `Did not expect bot match for ${ua}`);
  }
});

test('reportA7sCrawler skips when secretKey is unset, human UA, or static asset', async () => {
  let called = 0;
  const fetchImpl = async () => {
    called += 1;
    return new Response(null, { status: 204 });
  };

  assert.equal(
    reportA7sCrawler({
      request: makeRequest({ headers: { 'user-agent': 'GPTBot/1.2' } }),
      response: { status: 200 },
      secretKey: '',
      fetchImpl,
    }),
    null
  );

  assert.equal(
    reportA7sCrawler({
      request: makeRequest({
        headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Safari/537.36' },
      }),
      response: { status: 200 },
      secretKey: 'test_secret',
      fetchImpl,
    }),
    null
  );

  assert.equal(
    reportA7sCrawler({
      request: makeRequest({
        url: 'https://paceguru.app/ograph.png',
        headers: { 'user-agent': 'GPTBot/1.2' },
      }),
      response: { status: 200 },
      secretKey: 'test_secret',
      fetchImpl,
    }),
    null
  );

  assert.equal(called, 0);
});

test('reportA7sCrawler sends expected non-blocking POST and calls waitUntil for bots', async () => {
  const calls = [];
  const waitUntilPromises = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    return new Response(null, { status: 204 });
  };

  const promise = reportA7sCrawler({
    request: makeRequest({
      url: 'https://paceguru.app/zh/blog/test?ref=ai',
      headers: {
        'user-agent': 'ClaudeBot/1.0',
        'x-forwarded-for': '203.0.113.10, 10.0.0.1',
        'x-forwarded-proto': 'https',
        referer: 'https://claude.ai/',
      },
    }),
    response: { status: 200 },
    event: {
      waitUntil: (p) => waitUntilPromises.push(p),
    },
    secretKey: 'test_secret',
    fetchImpl,
  });

  assert.ok(promise, 'Expected a background promise to be returned');
  assert.equal(waitUntilPromises.length, 1);
  await promise;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, A7S_COLLECT_URL);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer test_secret');
  assert.equal(calls[0].init.headers['Content-Type'], 'application/json');

  const body = JSON.parse(calls[0].init.body);
  assert.equal(body.events.length, 1);
  assert.equal(typeof body.events[0].t, 'number');
  assert.equal(body.events[0].u, 'https://paceguru.app/zh/blog/test?ref=ai');
  assert.equal(body.events[0].ua, 'ClaudeBot/1.0');
  assert.equal(body.events[0].ip, '203.0.113.10');
  assert.equal(body.events[0].r, 'https://claude.ai/');
  assert.equal(body.events[0].st, 200);
});
