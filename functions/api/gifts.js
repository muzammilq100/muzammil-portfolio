// THE HARDEST GIFTS
// A Cloudflare Pages Function at /api/gifts. Before her room ("The Hardest
// Gift I Gave") the visitor is asked what the hardest gift was that they ever
// gave. If they answer, the answer is left here for Muzammil alone.
//
//   POST /api/gifts  { a: "their answer" }   ->  { kept: true|false }
//
// There is no way to read them from the site: he finds them in his Cloudflare
// account, in the same Workers KV store as the roses (binding ROSES), one
// entry each, named "gift <day> <time> <letters>" (Pakistan time).
// Nothing about the visitor is kept with an answer. To keep out floods, a hash
// of the address is held apart for a day, never the address itself.

const LONGEST = 600, A_DAY = 4;
const json = (d, status) => new Response(JSON.stringify(d), {
	status: status || 200,
	headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

export async function onRequestPost({ request, env }) {
	if (!env.ROSES) return json({ kept: false, error: 'no store' }, 503);
	const url = new URL(request.url), from = request.headers.get('Origin');
	if (from && from !== url.origin) return json({ kept: false }, 403);
	if (+(request.headers.get('Content-Length') || 0) > 8000) return json({ kept: false }, 413);
	let a = '';
	try { a = (await request.json()).a; } catch (e) { /* no body */ }
	if (typeof a !== 'string') return json({ kept: false }, 400);
	// (plain words only: no control characters, no long gaps)
	a = a.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
	a = Array.from(a).slice(0, LONGEST).join('');
	if (!a) return json({ kept: false }, 400);

	const now = new Date();
	const dig = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('gift|' + (request.headers.get('CF-Connecting-IP') || '') + '|' + now.toISOString().slice(0, 10)));
	const tag = 'day:g' + [...new Uint8Array(dig)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
	const n = +(await env.ROSES.get(tag)) || 0;
	if (n >= A_DAY) return json({ kept: false });
	await env.ROSES.put(tag, String(n + 1), { expirationTtl: 60 * 60 * 26 });

	const when = new Date(now.getTime() + 5 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
	const live = url.hostname === 'muzammil-gallery.pages.dev';
	await env.ROSES.put((live ? 'gift ' : 'preview-gift ') + when + ' ' + crypto.randomUUID().slice(0, 4), a);
	return json({ kept: true });
}
