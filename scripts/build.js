'use strict';

/*
 * BUILD
 * -----
 *   npm run build     makes the finished site in dist/
 *   npm start         the same, then serves dist/ at http://localhost:8000
 *                     and rebuilds the code whenever a file in src/ changes
 *
 * dist/ holds: index.html (from base.html), app.js (all of src/ in one
 * small file), res/ (with a gzipped copy of every .bin), images/ (the web
 * copies and the originals) and everything in static/ (icons, the link
 * preview picture, Cloudflare's _headers).
 *
 * The site's address (for the link preview) comes from SITE_URL, or
 * defaults to the Cloudflare one.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const esbuild = require('esbuild');
const { DOORS } = require('../src/doors');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = (process.env.SITE_URL || 'https://muzammil-gallery.pages.dev').replace(/\/$/, '');
const serve = process.argv.includes('--serve');

const BUNDLE = {
	entryPoints: [path.join(ROOT, 'src/index.js')],
	bundle: true,
	minify: true,
	format: 'iife',
	target: 'es2018',
	outfile: path.join(DIST, 'app.js'),
	legalComments: 'none',
	logLevel: 'warning'
};

// the Conservatory of Unsaid Things (src/studio.js and its tour) is a file
// of its own, conservatory.js, fetched only when a visitor is let in
// (src/conservatory.js); app.js learns its version to fetch the right one
const ROOM = {
	entryPoints: [path.join(ROOT, 'src/conservatory-room.js')],
	bundle: true,
	minify: true,
	format: 'iife',
	target: 'es2018',
	outfile: path.join(DIST, 'conservatory.js'),
	legalComments: 'none',
	logLevel: 'warning'
};
// the red room (src/redroom.js and its look-round), likewise a file of its
// own, redroom.js, fetched only on ?redroom
const RED = { ...ROOM, entryPoints: [path.join(ROOT, 'src/redroom-room.js')], outfile: path.join(DIST, 'redroom.js') };
// her room, behind "The Hardest Gift I Gave" (src/hardest-gift/): a page of its own
// in static/rooms/hardest-gift/, drawn with three.js
const GIFT = {
	entryPoints: [path.join(ROOT, 'src/hardest-gift/room.js')],
	bundle: true,
	minify: true,
	format: 'esm',
	target: 'es2022',
	outfile: path.join(DIST, 'rooms/hardest-gift/room.js'),
	legalComments: 'none',
	logLevel: 'warning'
};
// the dollhouse, behind "The Guardians I Built to Defend" (src/guardians/): likewise a
// page of its own, in static/rooms/guardians/
const DOLLS = { ...GIFT, entryPoints: [path.join(ROOT, 'src/guardians/room.js')], outfile: path.join(DIST, 'rooms/guardians/room.js') };
async function buildRoom(opts) {
	await esbuild.build({ ...GIFT, ...(opts || {}) });
	await esbuild.build({ ...DOLLS, ...(opts || {}) });
	await esbuild.build({ ...ROOM, ...(opts || {}) });
	await esbuild.build({ ...RED, ...(opts || {}) });
	const v = crypto.createHash('sha1').update(fs.readFileSync(ROOM.outfile)).digest('hex').slice(0, 10);
	const r = crypto.createHash('sha1').update(fs.readFileSync(RED.outfile)).digest('hex').slice(0, 10);
	return { '__ROOM_V__': JSON.stringify(v), '__RED_V__': JSON.stringify(r) };
}

function copyDir(from, to, filter = () => true) {
	if (!fs.existsSync(from)) return;
	fs.mkdirSync(to, { recursive: true });
	for (const name of fs.readdirSync(from)) {
		const a = path.join(from, name), b = path.join(to, name);
		if (fs.statSync(a).isDirectory()) copyDir(a, b, filter);
		else if (filter(a)) fs.copyFileSync(a, b);
	}
}

function writeHtml() {
	const app = fs.readFileSync(path.join(DIST, 'app.js'));
	const v = crypto.createHash('sha1').update(app).digest('hex').slice(0, 10);
	const html = fs.readFileSync(path.join(ROOT, 'base.html'), 'utf8')
		.replace(/%APP%/g, 'app.js?v=' + v)
		.replace(/%SITE%/g, SITE);
	fs.writeFileSync(path.join(DIST, 'index.html'), html);
	writeDoors(html);
}

// each room's own address: <slug>.html, served at /<slug> (src/doors.js).
// Beside index.html, so every file is found just as from the gallery.
function writeDoors(gallery) {
	const swap = (h, a, b) => { if (!a.test(h)) throw new Error('doors: nothing to change at ' + a); return h.replace(a, () => b); };
	for (const d of DOORS) {
		const share = `<link rel="canonical" href="${SITE}/${d.slug}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Muzammil · Virtual Gallery">
    <meta property="og:title" content="${d.title}">
    <meta property="og:description" content="${d.line} An oil painting by Muzammil, and the room behind it.">
    <meta property="og:url" content="${SITE}/${d.slug}">
    <meta property="og:image" content="${SITE}/og/${d.slug}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${d.title}, an oil painting by Muzammil">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${d.title}">
    <meta name="twitter:description" content="${d.line}">
    <meta name="twitter:image" content="${SITE}/og/${d.slug}.jpg">`;
		const about = `<meta name="description" content="${d.title}, an oil painting by Muzammil, and the room behind it. ${d.line}">`;
		let h;
		if (d.page) {
			// a page of its own: the same page, its files found where they are
			h = fs.readFileSync(path.join(DIST, d.page, 'index.html'), 'utf8');
			h = swap(h, /<meta name="robots" content="noindex">/, `<base href="${d.page}">\n${about}\n${share}`);
			h = swap(h, /<title>[^<]*<\/title>/, `<title>${d.title} · Muzammil</title>`);
		} else {
			h = swap(gallery, /<html lang="en">/, `<html lang="en" data-door="${d.slug}">`);
			h = swap(h, /<title>[^<]*<\/title>/, `<title>${d.title} · Muzammil</title>`);
			h = swap(h, /<meta name="description"[^>]*>/, about);
			h = swap(h, /<link rel="canonical"[\s\S]*?<meta name="twitter:image"[^>]*>/, share);
			h = swap(h, /<\/style>\s*<script>try/, DOOR_CSS + '    </style>\n    <script>try');
			h = swap(h, /<body>/, `<body>
    <div id="door"><span>An oil painting by Muzammil</span><h1>${d.title}</h1><button type="button" disabled><b>Step in</b><i aria-hidden="true"></i></button></div>`);
		}
		fs.writeFileSync(path.join(DIST, d.slug + '.html'), h);
	}
}
const DOOR_CSS = `
      /* a room's own address: a dark door with the painting's name (src/doors.js) */
      #door { position: fixed; inset: 0; z-index: 1001; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box;
        background: #020101; color: #f6ead0; text-align: center; font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif; transition: opacity 1.1s ease; }
      #door.open { opacity: 0; pointer-events: none; }
      #door span { font: 500 11px/1.4 Georgia, serif; letter-spacing: .3em; text-indent: .3em; text-transform: uppercase; color: #e9cf9a; opacity: .8; }
      #door h1 { margin: 20px 0 34px; max-width: 14em; font-weight: 500; font-size: clamp(36px, 5.4vw, 76px); line-height: 1.12; text-wrap: balance; }
      #door button { position: relative; min-width: 168px; height: 50px; padding: 0 30px; border: 1px solid rgba(233, 207, 154, .5); border-radius: 26px; background: rgba(120, 20, 34, .22); color: #f6ead0; cursor: pointer;
        font: 500 21px/1 'Cormorant Garamond', Georgia, serif; letter-spacing: .04em; transition: border-color .8s, background .5s; }
      #door button:disabled { border-color: transparent; background: none; cursor: default; }
      #door button:not(:disabled):hover { background: rgba(150, 26, 44, .45); }
      #door button:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 4px; }
      #door b { font-weight: 500; opacity: 0; transition: opacity .9s; }
      #door.ready b { opacity: 1; }
      #door i { position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; margin: -3px; border-radius: 50%; background: #e9cf9a; box-shadow: 0 0 14px 4px rgba(233, 190, 120, .5); animation: door 2.2s ease-in-out infinite; transition: opacity .5s; }
      #door.ready i { opacity: 0; animation: none; }
      @keyframes door { 0%, 100% { opacity: .25; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.15); } }
      .returning #door { display: none; }
`;

function copyAssets() {
	// 3D models, textures; every .bin also gets a .bin.gz (see src/loader.js)
	copyDir(path.join(ROOT, 'res'), path.join(DIST, 'res'));
	for (const f of walk(path.join(DIST, 'res'))) {
		if (f.endsWith('.bin')) fs.writeFileSync(f + '.gz', zlib.gzipSync(fs.readFileSync(f), { level: 9 }));
	}
	// the paintings: web copies, and the originals as a fallback
	copyDir(path.join(ROOT, 'images'), path.join(DIST, 'images'), (f) => /\.(jpe?g|png|webp)$/i.test(f));
	copyDir(path.join(ROOT, 'static'), DIST);
}

function walk(dir) {
	return fs.readdirSync(dir).flatMap((n) => {
		const f = path.join(dir, n);
		return fs.statSync(f).isDirectory() ? walk(f) : [f];
	});
}

async function main() {
	fs.rmSync(DIST, { recursive: true, force: true });
	fs.mkdirSync(DIST, { recursive: true });
	copyAssets();

	if (!serve) {
		const define = await buildRoom();
		await esbuild.build({ ...BUNDLE, define });
		writeHtml();
		const kb = (f) => (fs.statSync(path.join(DIST, f)).size / 1024).toFixed(0) + ' KB';
		console.log('Built dist/ (app.js ' + kb('app.js') + ', conservatory.js ' + kb('conservatory.js') + ', her room ' + kb('rooms/hardest-gift/room.js') + ', the dollhouse ' + kb('rooms/guardians/room.js') + ')');
		return;
	}

	const define = await buildRoom({ minify: false });
	const ctx = await esbuild.context({
		...BUNDLE,
		define,
		minify: false,
		sourcemap: true,
		plugins: [{ name: 'html', setup(b) { b.onEnd(() => { try { writeHtml(); } catch (e) { console.error(e); } }); } }]
	});
	await ctx.watch();
	const { port } = await ctx.serve({ servedir: DIST, port: 8000 });
	console.log('Gallery at http://localhost:' + port);
}

main().catch((e) => { console.error(e); process.exit(1); });
