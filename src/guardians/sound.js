/*
 * WHAT IS HEARD
 * -------------
 * Everything is made here, except Noor's laugh (three short recordings, see credits). The tune is a small waltz for a music
 * box: each phrase of the chime ends on a held note, and three soft knocks answer
 * it. Turn the chime down and only the knocking is left: the same three beats, at
 * the same speed, come from the door.
 */
let ac = null, out, wet, chime, soft, sfx, room; const S = { rate: 1, bar: 0, beat: 0, next: 0, on: false, door: false, gap: 0, onKnock: null, muted: false };
const hz = (m) => 440 * 2 ** ((m - 69) / 12), rnd = (a, b) => a + Math.random() * (b - a);
// [beat in the bar, note, length]
const D5 = 74, E5 = 76, F5s = 78, G5 = 79, A5 = 81, B5 = 83, C6 = 84, D6 = 86, C5 = 72, E5b = 75;
const TUNE = [[[0, D5], [1, G5], [2, B5]], [[0, A5], [2, G5]], [[0, E5], [1, G5], [2, C6]], [[0, B5]], [[0, D6], [1, B5], [2, G5]], [[0, A5], [1.5, B5], [2, A5]], [[0, F5s], [1, A5], [2, D5]], [[0, G5]], [[0, E5], [1, G5], [2, B5]], [[0, A5], [2, F5s]], [[0, C5], [1, E5], [2, G5]], [[0, F5s]], [[0, D5], [1, G5], [2, B5]], [[0, C6], [1, E5b], [2, A5]], [[0, B5], [1, A5], [2, F5s]], [[0, G5]]];
const LOW = [[55, 62, 59], [50, 57, 62], [48, 55, 64], [55, 0, 0], [55, 62, 59], [50, 57, 62], [50, 57, 60], [55, 0, 0], [52, 59, 55], [50, 57, 62], [48, 55, 52], [50, 0, 0], [55, 62, 59], [48, 55, 63], [50, 57, 60], [55, 0, 0]];
export const sound = S;
let noise = null; const laughs = [];
export function wake() {
	if (ac) { ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); ac.resume();
	out = ac.createGain(); out.gain.value = .9; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; out.connect(lim).connect(ac.destination);
	const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; noise = b;
	const L = ac.sampleRate * 2.2 | 0, ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L; lp += ((Math.random() * 2 - 1) - lp) * (.6 - .5 * t); q[i] = lp * (1 - t) ** 3.2; } }
	const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .32; wet.connect(cv).connect(out);
	const bus = (v, w) => { const g = ac.createGain(); g.gain.value = v; g.connect(out); const s = ac.createGain(); s.gain.value = w; g.connect(s).connect(wet); return g; };
	chime = bus(0, 1.1); soft = bus(0, .5); sfx = bus(1, .5); room = bus(0, .1);
	// the fire, and the air of the room
	const f = ac.createBufferSource(); f.buffer = noise; f.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; const g = ac.createGain(); g.gain.value = .05; f.connect(lp).connect(g).connect(room); f.start();
	for (const i of [1, 2, 3]) fetch(`./snd/giggle${i}.mp3`).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((b) => { laughs[i - 1] = b; }).catch(() => {});
	setInterval(tick, 60); document.addEventListener('visibilitychange', () => document.hidden ? ac.suspend() : ac.resume());
}
export const level = (which, v, secs = 1) => { if (!ac) return; const g = { chime, soft, room, all: out }[which].gain; g.cancelScheduledValues(ac.currentTime); g.setTargetAtTime(v, ac.currentTime, secs / 3); };
function env(g, t, a, v, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function tone(f, t, v, d, to, type = 'sine', bend) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + d); env(g, t, .002, v, d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .05); }
function hiss(t, v, d, to, type, f, q = 1, a = .002, f2) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = type; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + a + d); b.Q.value = q; env(g, t, a, v, d); s.connect(b).connect(g).connect(to); s.start(t, Math.random() * 1.5); s.stop(t + a + d + .05); }
function tine(m, t, v) { const f = hz(m) * (1 + rnd(-.0012, .0012)); tone(f, t, v, 2.6, chime); tone(f * 2.003, t, v * .22, 1.3, chime); tone(f * 5.41, t, v * .13, .28, chime); hiss(t, v * .25, .012, chime, 'bandpass', 5200, 2); }
/** knuckles on wood. near 0: felt through the tune; near 1: on that door */
function knock(t, v, near) { const to = near > .5 ? sfx : soft; tone(near > .5 ? 168 : 132, t, v * .9, near > .5 ? .13 : .16, to, 'sine', near > .5 ? 92 : 80); tone(268, t, v * .32 * (.4 + near), .07, to, 'triangle', 200); hiss(t, v * (.25 + near * .8), .045, to, 'bandpass', 420 + near * 500, 1.4); if (near > .5) { hiss(t, v * .35, .012, to, 'highpass', 1800, .7); tone(61, t, v * .5, .3, to); } }
function tick() {
	if (!S.on || !ac || ac.state !== 'running') return; const now = ac.currentTime; if (S.next < now) S.next = now + .06;
	while (S.next < now + .16) {
		const t = S.next, B = .62 / S.rate;
		if (S.door) { if (S.beat < 3) { knock(t, S.doorV || .8, 1); const k = S.beat; setTimeout(() => S.onKnock && S.onKnock(k), Math.max(0, (t - now) * 1000)); } S.beat++; if (S.beat >= 3 + (S.gap ?? 3)) S.beat = 0; S.next += .62 / (S.doorRate || 1); continue; }
		const b = S.bar % 16, h = S.beat; for (const [at, m] of TUNE[b]) if (Math.floor(at) === h) tine(m, t + (at - h) * B + rnd(0, .008), .20 + (at === 0 ? .04 : 0)); if (LOW[b][h]) tine(LOW[b][h] + 12, t + rnd(0, .01), .075);
		if (b % 4 === 3) knock(t, .55, 0); else if (S.under && b % 2 === 1) knock(t, .4 * S.under, 0);
		if (++S.beat > 2) { S.beat = 0; S.bar++; } S.next += B;
	}
}
export const play = () => { if (!ac) return; Object.assign(S, { on: true, door: false, bar: 0, beat: 0, next: ac.currentTime + .1 }); };
export const doorKnocks = (after = .1) => { Object.assign(S, { on: true, door: true, beat: 0, next: (ac ? ac.currentTime : 0) + after }); };
export const hush = () => { S.on = false; };
const now = () => ac.currentTime;
export const fx = new Proxy({
	click() { const t = now(); hiss(t, .20, .018, sfx, 'bandpass', rnd(2300, 2900), 5); tone(rnd(900, 1050), t, .05, .03, sfx, 'triangle'); },
	jam() { const t = now(); tone(210, t, .30, .16, sfx, 'triangle', 120); hiss(t, .5, .06, sfx, 'bandpass', 1200, 2.5); hiss(t + .05, .16, .22, sfx, 'bandpass', 2900, 9, .02, 2100); tone(1370, t, .05, .5, sfx); },
	lastNote() { const t = now(), o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(hz(B5), t); o.frequency.exponentialRampToValueAtTime(hz(B5) * .82, t + 1.5); env(g, t, .003, .20, 1.7); o.connect(g).connect(sfx); o.start(t); o.stop(t + 2); },
	creak(d = 2.2, v = .10) { const t = now(); for (let x = 0; x < d; x += rnd(.035, .09)) { const k = x / d; hiss(t + x, v * Math.sin(k * Math.PI) * rnd(.3, 1), .04, sfx, 'bandpass', 380 + 260 * Math.sin(k * 5) + rnd(-40, 40), 14); } },
	roll(d = 1.6) { const t = now(); for (let x = 0; x < d; x += .075 + .05 * x / d) hiss(t + x, .11 * (1 - x / d * .7), .02, sfx, 'bandpass', rnd(900, 1300), 5); },
	crayon(d = .3) { hiss(now(), .07, d, sfx, 'bandpass', rnd(2300, 3300), 1.6, .04); },
	scrape() { hiss(now(), .10, .10, sfx, 'bandpass', rnd(2600, 3600), 1.2, .01); },
	strike() { const t = now(); hiss(t, .5, .16, sfx, 'highpass', 2400, .7, .01); hiss(t + .08, .75, .5, sfx, 'bandpass', 3400, .7, .03, 700); hiss(t + .15, .22, 1.5, sfx, 'lowpass', 900, .5, .1); for (let i = 0; i < 14; i++) hiss(t + .1 + Math.random() * .6, rnd(.1, .35), .008, sfx, 'highpass', 5000); },
	flame() { const t = now(); hiss(t, .15, .28, sfx, 'lowpass', 700, .7, .05); tone(rnd(1180, 1240), t + .02, .02, .5, sfx); },
	puff() { hiss(now(), .16, .3, sfx, 'bandpass', 900, .8, .03, 300); },
	clap() { const t = now(); hiss(t, .20, .03, sfx, 'bandpass', rnd(1500, 1900), 1.5); tone(rnd(2100, 2300), t, .04, .05, sfx); },
	tick(v = .2) { const t = now(); hiss(t, v, .012, sfx, 'bandpass', 3100, 5); tone(1650, t, v * .35, .03, sfx); },
	latch() { const t = now(); hiss(t, .3, .02, sfx, 'bandpass', 1700, 3); tone(320, t, .16, .06, sfx, 'triangle'); },
	giggle(i = 0, v = .75) { const b = laughs[i % 3]; if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rnd(.97, 1.05); g.gain.value = v; s.connect(g).connect(sfx); s.start(); },
	/** somebody walks away from the door: each step a little farther */
	leave(n = 7, gap = .74) { for (let i = 0; i < n; i++) { const t = now() + .1 + i * gap * (1 + i * .015), k = 1 - i / n, v = .62 * k ** 1.5; tone(74 - i * 2, t, v, .20, sfx, 'sine', 46); hiss(t, v * .28, .06, sfx, 'lowpass', 520 - i * 45, .8); hiss(t + .11, v * .10, .05, sfx, 'bandpass', 700 - i * 60, 1.2); if (i % 3 === 1) hiss(t + .05, v * .10, .12, sfx, 'bandpass', 420, 12); } },
	boing(v = .10, up = 1) { const t = now(), o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(190 * up, t); o.frequency.exponentialRampToValueAtTime(430 * up, t + .22); l.frequency.value = 17; lg.gain.setValueAtTime(46, t); lg.gain.linearRampToValueAtTime(4, t + .4); l.connect(lg).connect(o.frequency); env(g, t, .006, v, .42); o.connect(g).connect(sfx); o.start(t); l.start(t); o.stop(t + .5); l.stop(t + .5); },
	squeak(v = .10) { const t = now(); tone(rnd(1050, 1250), t, v, .11, sfx, 'triangle', 1900); tone(rnd(1500, 1700), t + .13, v * .8, .10, sfx, 'triangle', 980); },
	cloth(v = .10) { hiss(now(), v, .16, sfx, 'bandpass', rnd(800, 1300), .7, .04); }, pat(v = .16) { const t = now(); tone(118, t, v, .08, sfx, 'sine', 80); hiss(t, v * .5, .05, sfx, 'lowpass', 900, .7); },
	setdown(v = .22) { const t = now(); tone(196, t, v, .07, sfx, 'triangle', 130); hiss(t, v * .8, .03, sfx, 'bandpass', 900, 1.5); },
	ratchet() { const t = now(); hiss(t, .15, .012, sfx, 'bandpass', rnd(3000, 3600), 6); tone(rnd(1300, 1500), t, .03, .02, sfx, 'triangle'); },
	/** two metal plates hit together: loud, shrill, and it goes on ringing */
	cymbal(v = .5, ring = 1) { const t = now(); hiss(t, v * 1.1, .05, sfx, 'highpass', 5200, .7, .001); hiss(t, v * .9, .55 * ring, sfx, 'bandpass', 7600, .8, .001, 4200); hiss(t, v * .5, 1.15 * ring, sfx, 'highpass', 6800, .5, .003); const k = rnd(.985, 1.015); for (const [f, a, d] of [[1180, .10, .5], [1763, .13, .7], [2489, .15, .8], [3127, .16, .95], [4211, .14, .8], [5377, .10, .6], [6893, .07, .4]]) tone(f * k, t, v * a * .55, d * ring, sfx, 'square', f * k * .996); tone(420, t, v * .25, .06, sfx, 'triangle', 300); },
	drum(k = 0, v = .5) { const t = now(); tone(k ? 246 : 196, t, v * .8, .11, sfx, 'triangle', k ? 190 : 140); hiss(t, v * .75, .09, sfx, 'bandpass', 1900, .6); hiss(t, v * .5, .02, sfx, 'highpass', 4200); tone(96, t, v * .5, .14, sfx, 'sine', 70); },
	gears(d = .3, v = .05) { const t = now(); for (let x = 0; x < d; x += .035) hiss(t + x, v * rnd(.5, 1), .010, sfx, 'bandpass', rnd(2500, 3300), 7); },
	whistle(v = .11) { const t = now(); for (const [a, d] of [[0, .16], [.24, .42]]) { for (const f of [932, 1175, 1397]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * .96, t + a); o.frequency.linearRampToValueAtTime(f, t + a + .05); g.gain.setValueAtTime(0, t + a); g.gain.linearRampToValueAtTime(v * .4, t + a + .03); g.gain.setValueAtTime(v * .4, t + a + d); g.gain.linearRampToValueAtTime(0, t + a + d + .08); o.connect(g).connect(sfx); o.start(t + a); o.stop(t + a + d + .1); } hiss(t + a, v * .5, d, sfx, 'bandpass', 2400, 1.5, .03); } },
	chuff(v = .2, k = 0) { const t = now(); hiss(t, v, .13, sfx, 'bandpass', k ? 760 : 1050, .8, .008, 420); tone(k ? 92 : 104, t, v * .5, .09, sfx, 'sine', 70); },
	page() { const t = now(); hiss(t, .15, .34, sfx, 'bandpass', 1500, .7, .12, 3600); hiss(t + .30, .13, .07, sfx, 'lowpass', 1400, .7); }, popup() { const t = now(); hiss(t, .10, .22, sfx, 'bandpass', 2300, 1, .05, 1100); tone(330, t + .16, .05, .06, sfx, 'triangle', 240); },
	pick() { const t = now(); tone(hz(G5), t, .08, .9, sfx); tone(hz(D6), t + .09, .06, 1.1, sfx); }, hover() { tone(hz(B5), now(), .025, .25, sfx); }, hug() { hiss(now(), .10, .25, sfx, 'lowpass', 1100, .6, .06); }
}, { get: (o, k) => (...a) => { if (ac && ac.state === 'running') o[k](...a); } });
