/*
  Consent and analytics test for the Pyrotima website (not part of the site).

  Drives headless Chrome over the DevTools protocol (no packages needed, Node 22+)
  and checks: reject, accept, booking_engine_click, double clicks, withdrawal,
  refreshes, expired consent, two tabs, the click-to-load map, invalid form.
  Requests to Google Analytics and Rentlio are intercepted and never sent.

  Usage (from the project folder):
    npm run build
    python3 -m http.server 4329 --directory dist     # in another terminal
    node context/tools/consent-test.mjs

  GA only runs on pyrotima.apartments, so Chrome is told to send that domain
  to the local server (--host-resolver-rules). To test the live site instead,
  remove that flag and change H below to 'https://pyrotima.apartments'.
  Needs Google Chrome at the usual macOS location (CHROME below).
*/
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function session(label, steps) {
	const profile = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'chrome-'));
	const chrome = spawn(CHROME, [
		'--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
		'--host-resolver-rules=MAP pyrotima.apartments 127.0.0.1:4329', '--window-size=1300,900', 'about:blank',
	], { stdio: 'ignore' });
	let targets;
	for (let i = 0; i < 50; i++) {
		try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; } catch { await sleep(200); }
	}
	const page = targets.find((t) => t.type === 'page');
	const ws = new WebSocket(page.webSocketDebuggerUrl);
	await new Promise((r) => (ws.onopen = r));
	let id = 0; const pending = new Map(); const log = [];
	const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })); });
	ws.onmessage = async ({ data }) => {
		const msg = JSON.parse(data);
		if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result ?? msg); pending.delete(msg.id); return; }
		if (msg.method === 'Network.requestWillBeSent') log.push(msg.params.request.url);
		if (msg.method === 'Fetch.requestPaused') {
			const { requestId, request } = msg.params;
			const body = request.postData ? `\n      body: ${request.postData}` : '';
			if (/google-analytics\.com\/(g\/)?collect/.test(request.url)) {
				const u = new URL(request.url);
				const events = (request.postData || '').split('\n').filter(Boolean).map((l) => new URLSearchParams(l).get('en'));
				log.push(`COLLECT en=${u.searchParams.get('en') ?? events.join(',')} ${[...u.searchParams].filter(([k]) => /^(ep|epn)\./.test(k)).map(([k, v]) => `${k}=${v}`).join(' ')}${body}`);
				send('Fetch.fulfillRequest', { requestId, responseCode: 204 });
			} else if (/rentl\.io/.test(request.url)) {
				log.push(`RENTLIO ${request.url}`);
				send('Fetch.fulfillRequest', { requestId, responseCode: 200, body: Buffer.from('<p>rentlio stub</p>').toString('base64') });
			} else send('Fetch.continueRequest', { requestId });
		}
	};
	await send('Network.enable');
	await send('Fetch.enable', { patterns: [{ urlPattern: '*google-analytics.com*' }, { urlPattern: '*rentl.io*' }] });
	await send('Page.enable');
	const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;
	const go = async (url) => { await send('Page.navigate', { url }); await sleep(2500); };
	const cookies = async () => (await send('Network.getAllCookies')).cookies.map((c) => `${c.name}@${c.domain}`).join(', ') || 'none';
	const gaRequests = () => log.filter((u) => /googletagmanager|google-analytics|analytics\.google|COLLECT/.test(u));
	const mark = () => log.length;
	const since = (n) => log.slice(n).filter((u) => /googletagmanager|COLLECT|RENTLIO/.test(u));

	console.log(`\n===== ${label} =====`);
	await steps({ evaluate, go, cookies, gaRequests, mark, since, log });
	ws.close(); chrome.kill();
}

const H = 'http://pyrotima.apartments';
const state = `({banner: !document.querySelector('[data-cookie-banner]').hidden, gtagScript: !!document.querySelector('script[src*="googletagmanager"]'), saved: localStorage.getItem('pyrotima-cookie-consent')})`;
const fillAndSend = (unitIndex) => `(() => {
	const f = document.querySelector('[data-rentlio-form]');
	const choice = f.querySelector('[data-unit-choice]');
	if (choice) { choice.selectedIndex = ${unitIndex}; choice.dispatchEvent(new Event('change')); }
	f.querySelector('[data-rentlio-date="from"]').value = '2027-06-10';
	f.querySelector('[data-rentlio-date="to"]').value = '2027-06-13';
	const b = f.querySelector('button[type=submit]'); b.click(); b.click(); // double click
	return 'sent';
})()`;

await session('REJECT', async ({ evaluate, go, cookies, gaRequests, mark, since }) => {
	await go(`${H}/`);
	console.log('first visit:', await evaluate(state));
	await evaluate(`document.querySelector('[data-consent=denied]').click()`);
	await go(`${H}/units/room/`);
	console.log('room page after reject:', await evaluate(state));
	const m = mark();
	await evaluate(fillAndSend(0)); await new Promise((r) => setTimeout(r, 2500));
	console.log('booking click →', since(m));
	console.log('cookies:', await cookies());
	console.log('GA requests in whole session:', gaRequests().length ? gaRequests() : 'none');
});

await session('ACCEPT', async ({ evaluate, go, cookies, mark, since }) => {
	let m = mark();
	await go(`${H}/`);
	await evaluate(`document.querySelector('[data-consent=granted]').click()`);
	await new Promise((r) => setTimeout(r, 3000));
	console.log('homepage after accept:', await evaluate(state), '\n  requests:', since(m));
	console.log('cookies:', await cookies());
	m = mark(); await go(`${H}/units/studio/`);
	console.log('studio page (returning):', await evaluate(state), '\n  requests:', since(m));
	m = mark(); await evaluate(fillAndSend(0)); await new Promise((r) => setTimeout(r, 3000));
	console.log('studio booking click (double-clicked) →\n ', since(m).join('\n  '));
	m = mark(); await go(`${H}/`); await evaluate(fillAndSend(3)); await new Promise((r) => setTimeout(r, 3000));
	console.log('homepage booking click, Two-Bedroom →\n ', since(m).join('\n  '));
	// Withdraw consent
	m = mark(); await go(`${H}/units/room/`);
	await evaluate(`document.querySelector('[data-cookie-settings]').click()`);
	console.log('cookie settings opens banner:', await evaluate(state));
	await evaluate(`document.querySelector('[data-consent=denied]').click()`);
	await new Promise((r) => setTimeout(r, 3000));
	console.log('after withdrawing:', await evaluate(state), '| cookies:', await cookies());
	m = mark(); await go(`${H}/units/two-bedroom/`);
	console.log('next page after withdrawing, GA requests:', since(m).length ? since(m) : 'none');
});

await session('MAP + EDGE CASES', async ({ evaluate, go, cookies, mark, since, log }) => {
	const mapReqs = () => log.filter((u) => /google\.com\/maps.*output=embed/.test(u));
	await go(`${H}/`);
	await evaluate(`window.scrollTo(0, document.querySelector('[data-map]').offsetTop)`); await sleep(1500);
	console.log('map before click: iframe?', await evaluate(`!!document.querySelector('[data-map] iframe')`), '| map requests:', mapReqs().length);
	await evaluate(`document.querySelector('[data-map-load]').click()`); await sleep(2500);
	console.log('map after click: iframe?', await evaluate(`!!document.querySelector('[data-map] iframe')`), '| map requests:', mapReqs().length, '| iframe height:', await evaluate(`document.querySelector('[data-map] iframe').offsetHeight`));

	// Accept, then try to send the homepage form without a unit (invalid)
	await evaluate(`document.querySelector('[data-consent=granted]').click()`); await sleep(2500);
	let m = mark();
	await evaluate(`document.querySelector('[data-home-booking] button[type=submit]').click()`); await sleep(2000);
	console.log('invalid form (no unit) →', since(m).filter((u) => /booking_engine_click|RENTLIO/.test(u)).length ? since(m) : 'no event, no navigation');

	// Refresh with consent: page view again
	m = mark(); await go(`${H}/units/room/`); await sleep(1000);
	console.log('refresh with consent →', since(m).filter((u) => /COLLECT/.test(u)));

	// Withdraw, then click booking before/after reload, and refresh
	await evaluate(`document.querySelector('[data-cookie-settings]').click()`);
	await evaluate(`document.querySelector('[data-consent=denied]').click()`); await sleep(3000);
	m = mark();
	await evaluate(fillAndSend(0)); await sleep(2500);
	console.log('booking click after withdrawing →', since(m));
	m = mark(); await go(`${H}/units/room/`); await go(`${H}/`);
	console.log('refresh + navigate after withdrawing → GA:', since(m).filter((u) => /googletagmanager|COLLECT/.test(u)).length ? since(m) : 'none', '| cookies:', await cookies());

	// Saved choice older than 12 months → asked again, GA not loaded
	await evaluate(`localStorage.setItem('pyrotima-cookie-consent', JSON.stringify({analytics:'granted', date: Date.now() - 400*864e5}))`);
	m = mark(); await go(`${H}/`);
	console.log('expired consent:', await evaluate(state), '| GA:', since(m).filter((u) => /googletagmanager|COLLECT/.test(u)).length ? since(m) : 'none');
});

// Two tabs: withdrawing in one stops GA in the other
await session('TWO TABS', async ({ evaluate, go, mark, since }) => {
	await go(`${H}/`);
	await evaluate(`document.querySelector('[data-consent=granted]').click()`); await sleep(2500);
	// Simulate the other tab writing "denied" (fires the storage event here)
	await evaluate(`(() => { const v = JSON.stringify({analytics:'denied', date: Date.now()}); localStorage.setItem('pyrotima-cookie-consent', v); window.dispatchEvent(new StorageEvent('storage', {key: 'pyrotima-cookie-consent', newValue: v})); })()`);
	await sleep(3000);
	const m = mark();
	console.log('after other tab rejects:', await evaluate(state), '| track() sends?', await evaluate(`window.pyrotimaAnalytics.track('test_event', {})`));
	await sleep(1500);
	console.log('GA after:', since(m).length ? since(m) : 'none');
});
