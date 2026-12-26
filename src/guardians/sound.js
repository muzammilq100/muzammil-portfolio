/*
 * WHAT IS HEARD
 * -------------
 * Everything is made here, except Noor's laughs (one voice at seven, another from fifteen on), the knuckles on the door and the breath that blows the match out: recordings, cut by scripts/guardians/sounds.py. The tune is a small waltz for a music
 * box: each phrase of the chime ends on a held note, and three little wooden taps answer
 * it, in tune, like a part of the music. As the day goes (S.wood, S.thin) the taps lose their
 * notes and turn into knuckles, they answer more often, and the melody drops its notes one by
 * one, until handOver(): the last note is held, and what answers it, on the beat, is the door.
 */
let ac = null, out, duck, wet, chime, soft, sfx, room; const S = { rate: 1, bar: 0, beat: 0, next: 0, on: false, door: false, gap: 0, onKnock: null, muted: false, wood: 0, thin: 0 };
const hz = (m) => 440 * 2 ** ((m - 69) / 12), rnd = (a, b) => a + Math.random() * (b - a);
// [beat in the bar, note, length]
const D5 = 74, E5 = 76, F5s = 78, G5 = 79, A5 = 81, B5 = 83, C6 = 84, D6 = 86, C5 = 72, E5b = 75;
const TUNE = [[[0, D5], [1, G5], [2, B5]], [[0, A5], [2, G5]], [[0, E5], [1, G5], [2, C6]], [[0, B5]], [[0, D6], [1, B5], [2, G5]], [[0, A5], [1.5, B5], [2, A5]], [[0, F5s], [1, A5], [2, D5]], [[0, G5]], [[0, E5], [1, G5], [2, B5]], [[0, A5], [2, F5s]], [[0, C5], [1, E5], [2, G5]], [[0, F5s]], [[0, D5], [1, G5], [2, B5]], [[0, C6], [1, E5b], [2, A5]], [[0, B5], [1, A5], [2, F5s]], [[0, G5]]];
const LOW = [[55, 62, 59], [50, 57, 62], [48, 55, 64], [55, 0, 0], [55, 62, 59], [50, 57, 62], [50, 57, 60], [55, 0, 0], [52, 59, 55], [50, 57, 62], [48, 55, 52], [50, 0, 0], [55, 62, 59], [48, 55, 63], [50, 57, 60], [55, 0, 0]];
export const sound = S;
let noise = null; const REC = { laugh7: 4, laugh15: 9, knock: 4, blow: 0, laughlong7: 0, laughlong15: 0 }, rec = {}; let laughing = null, long = null;
function cutLong(t) { if (!long) return; S['at' + long.n] = long.from + (t - long.t) * long.rate; long.g.gain.cancelScheduledValues(t); long.g.gain.setTargetAtTime(0, t, .07); long.s.stop(t + .6); long = null; duck.gain.setTargetAtTime(1, t, .4); }
/** a recording: which one, when, how loud, how fast */ function sample(n, t, v, rate = 1, to = sfx) { const b = rec[n]; if (!b) return null; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = v; s.connect(g).connect(to); s.start(t); return { s, g, end: t + b.duration / rate }; }
export function wake() {
	if (ac) { ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); ac.resume();
	out = ac.createGain(); out.gain.value = .9; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; out.connect(lim).connect(ac.destination);
	const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; noise = b;
	const L = ac.sampleRate * 2.2 | 0, ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L; lp += ((Math.random() * 2 - 1) - lp) * (.6 - .5 * t); q[i] = lp * (1 - t) ** 3.2; } }
	const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .32; wet.connect(cv).connect(out);
	const bus = (v, w, to = out) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); const s = ac.createGain(); s.gain.value = w; g.connect(s).connect(wet); return g; };
	duck = ac.createGain(); duck.connect(out); chime = bus(0, 1.1, duck); soft = bus(0, .5, duck); sfx = bus(1, .5); room = bus(0, .1);
	// the fire, and the air of the room
	const f = ac.createBufferSource(); f.buffer = noise; f.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; const g = ac.createGain(); g.gain.value = .05; f.connect(lp).connect(g).connect(room); f.start();
	for (const k in REC) for (let i = 1; i <= (REC[k] || 1); i++) { const n = REC[k] ? `${k}_${i}` : k; fetch(`./snd/${n}.mp3`).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((b) => { rec[n] = b; }).catch(() => {}); }
	setInterval(tick, 60); document.addEventListener('visibilitychange', () => document.hidden ? ac.suspend() : ac.resume());
}
export const level = (which, v, secs = 1) => { if (!ac) return; const g = { chime, soft, room, all: out }[which].gain; g.cancelScheduledValues(ac.currentTime); g.setTargetAtTime(v, ac.currentTime, secs / 3); };
function env(g, t, a, v, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function tone(f, t, v, d, to, type = 'sine', bend) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + d); env(g, t, .002, v, d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .05); }
function hiss(t, v, d, to, type, f, q = 1, a = .002, f2) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = type; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + a + d); b.Q.value = q; env(g, t, a, v, d); s.connect(b).connect(g).connect(to); s.start(t, Math.random() * 1.5); s.stop(t + a + d + .05); }
function tine(m, t, v) { const f = hz(m + (S.sour || 0)) * (1 + rnd(-.0012, .0012)); tone(f, t, v, 2.6, chime); tone(f * 2.003, t, v * .22, 1.3, chime); tone(f * 5.41, t, v * .13, .28, chime); hiss(t, v * .25, .012, chime, 'bandpass', 5200, 2); }
/** knuckles on wood. near 0: felt through the tune; near 1: on that door */
function knock(t, v, near) { if (near > .5 && rec.knock_1) { S.kn = ((S.kn || 0) + 1 + Math.floor(Math.random() * 2)) % 4; sample('knock_' + (S.kn + 1), t, v * 1.05, rnd(.96, 1.03)); return; } const to = near > .5 ? sfx : soft; tone(near > .5 ? 168 : 132, t, v * .9, near > .5 ? .13 : .16, to, 'sine', near > .5 ? 92 : 80); tone(268, t, v * .32 * (.4 + near), .07, to, 'triangle', 200); hiss(t, v * (.25 + near * .8), .045, to, 'bandpass', 420 + near * 500, 1.4); if (near > .5) { hiss(t, v * .35, .012, to, 'highpass', 1800, .7); tone(61, t, v * .5, .3, to); } }
/** the tune's own little drum: at first a wooden bar with a note in it (G, G, D), later only the wood, later somebody's hand */
function tap(t, v, k) {
	const w = S.wood || 0, f = hz([67, 67, 62][k]), m = (1 - w) ** 1.3; if (m > .02) { tone(f, t, v * .52 * m, .30, soft); tone(f * 3.93, t, v * .16 * m, .07, soft); hiss(t, v * .10 * m, .02, soft, 'bandpass', 1500, 2); }
	if (w > .02) { const a = v * w ** 1.2; tone(lerp_(f, 168, w), t, a * .62, .14, sfx, 'sine', lerp_(f * .9, 96, w)); tone(268, t, a * .26, .07, sfx, 'triangle', 200); hiss(t, a * .42, .045, sfx, 'bandpass', 760, 1.4); }
}
const lerp_ = (a, b, k) => a + (b - a) * k;
/** metal dragged over metal */
function screech(t, v = .16) { for (const [f, g_] of [[2350, 1], [3120, .6]]) { const o = ac.createOscillator(), w = ac.createOscillator(), wg = ac.createGain(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .82, t); o.frequency.linearRampToValueAtTime(f * 1.12, t + .35); o.frequency.linearRampToValueAtTime(f * .93, t + 1); w.frequency.value = 31; wg.gain.value = f * .035; w.connect(wg).connect(o.frequency); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .16 * g_, t + .08); g.gain.setValueAtTime(v * .16 * g_, t + .7); g.gain.linearRampToValueAtTime(0, t + 1); o.connect(g).connect(sfx); o.start(t); w.start(t); o.stop(t + 1.05); w.stop(t + 1.05); } hiss(t, v * .5, .9, sfx, 'bandpass', 3300, 7, .06, 2500); }
let rainG = null;
export const rain = (v, secs = 3) => { if (!ac) return; if (!rainG) { rainG = ac.createGain(); rainG.gain.value = 0; rainG.connect(out); for (const [f, q, k, r] of [[900, .4, .16, .8], [4200, .5, .07, 1.13]]) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; s.playbackRate.value = r; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = k; s.connect(b).connect(g).connect(rainG); s.start(); } } rainG.gain.cancelScheduledValues(ac.currentTime); rainG.gain.setTargetAtTime(v, ac.currentTime, secs / 3); };
function tick() {
	if (long && ac.currentTime - S.lgT > .4) cutLong(ac.currentTime);
	if (!S.on || !ac || ac.state !== 'running') return; const now = ac.currentTime; if (S.next < now) S.next = now + .06;
	while (S.next < now + .16) {
		const t = S.next, B = .62 / S.rate * (S.broken ? rnd(.86, 1.22) : 1);
		if (S.broken && !S.door) {   // the key is out: it limps, sticks on a tooth, and for one second in every five or so it goes sour and screeches
			S.bk ??= t; if (t - S.bk > 4.6) { S.bk = t + rnd(-.4, 1.2); S.sourTo = t + 1; S.sour = rnd(0, 1) < .5 ? -1.4 : 1.7; screech(t, .16); } if (S.sourTo && t > S.sourTo) { S.sour = 0; S.sourTo = 0; }
			if (rnd(0, 1) < .10) { const m = TUNE[S.bar % 16][0][1]; for (let i = 0; i < 3; i++) tine(m, t + i * .11, .13); hiss(t, .10, .02, sfx, 'bandpass', 2600, 6); S.next += B * 1.3; continue; } if (rnd(0, 1) < .12) { hiss(t, .12, .03, sfx, 'bandpass', 1900, 5); S.next += B; if (++S.beat > 2) { S.beat = 0; S.bar++; } continue; }
		}
		if (S.door) { S.dr = lerp_(S.dr ?? S.doorRate ?? 1, S.doorRate || 1, .22); if (S.beat < 3) { S.dv = lerp_(S.dv ?? S.doorV, S.doorV ?? .8, .5); if (S.dv > .015) knock(t, S.dv, 1); const k = S.beat; setTimeout(() => S.onKnock && S.onKnock(k), Math.max(0, (t - now) * 1000)); } S.beat++; if (S.beat >= 3 + (S.gap ?? 3)) S.beat = 0; S.next += .62 / S.dr; continue; }
		const b = S.bar % 16, h = S.beat; const z = S.thin || 0; for (const [at, m] of TUNE[b]) if (Math.floor(at) === h && !(z > .25 && at % 1) && !(z > .5 && h === 1) && !(z > .75 && h === 2 && b % 2)) tine(m, t + (at - h) * B + rnd(0, .008), .20 + (at === 0 ? .04 : 0)); if (LOW[b][h] && !(z > .12 && h) && z < .6) tine(LOW[b][h] + 12, t + rnd(0, .01), .075);
		if (b % 4 === 3) tap(t, .62, h); else if (S.under && b % 2 === 1) tap(t, .5 * S.under, h);
		if (++S.beat > 2) { S.beat = 0; S.bar++; } S.next += B;
	}
}
export const play = () => { if (!ac) return; Object.assign(S, { sour: 0, on: true, door: false, wood: 0, thin: 0, bar: 0, beat: 0, next: ac.currentTime + .1 }); };
export const doorKnocks = (after = .1) => { Object.assign(S, { on: true, door: true, beat: 0, dr: S.doorRate, dv: undefined, next: (ac ? ac.currentTime : 0) + after }); };
/** no gap between the tune and the door: the held note fills one bar, and the knocks come in on the next, at the tune's own speed */
export const handOver = (v = .62, rate = .92) => { Object.assign(S, { on: true, door: true, beat: 3, gap: 3, dr: S.rate, dv: v * .7, doorV: v, doorRate: rate, next: ac ? Math.max(ac.currentTime + .05, S.next) : 0 }); };
export const hush = () => { S.on = false; };
const now = () => ac.currentTime;
export const fx = new Proxy({
	click() { const t = now(); hiss(t, .20, .018, sfx, 'bandpass', rnd(2300, 2900), 5); tone(rnd(900, 1050), t, .05, .03, sfx, 'triangle'); },
	jam() { const t = now(); tone(210, t, .30, .16, sfx, 'triangle', 120); hiss(t, .5, .06, sfx, 'bandpass', 1200, 2.5); hiss(t + .05, .16, .22, sfx, 'bandpass', 2900, 9, .02, 2100); tone(1370, t, .05, .5, sfx); },
	lastNote() { const t = now(), o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(hz(B5), t); o.frequency.setValueAtTime(hz(B5), t + .5); o.frequency.exponentialRampToValueAtTime(hz(B5) * .86, t + 2.6); env(g, t, .003, .22, 2.9); o.connect(g).connect(sfx); o.start(t); o.stop(t + 3.1); tone(hz(55), t, .07, 2.4, sfx); },
	creak(d = 2.2, v = .10) { const t = now(); for (let x = 0; x < d; x += rnd(.035, .09)) { const k = x / d; hiss(t + x, v * Math.sin(k * Math.PI) * rnd(.3, 1), .04, sfx, 'bandpass', 380 + 260 * Math.sin(k * 5) + rnd(-40, 40), 14); } },
	roll(d = 1.6) { const t = now(); for (let x = 0; x < d; x += .075 + .05 * x / d) hiss(t + x, .11 * (1 - x / d * .7), .02, sfx, 'bandpass', rnd(900, 1300), 5); },
	crayon(d = .3) { hiss(now(), .07, d, sfx, 'bandpass', rnd(2300, 3300), 1.6, .04); },
	scrape() { hiss(now(), .10, .10, sfx, 'bandpass', rnd(2600, 3600), 1.2, .01); },
	strike() { const t = now(); hiss(t, .5, .16, sfx, 'highpass', 2400, .7, .01); hiss(t + .08, .75, .5, sfx, 'bandpass', 3400, .7, .03, 700); hiss(t + .15, .22, 1.5, sfx, 'lowpass', 900, .5, .1); for (let i = 0; i < 14; i++) hiss(t + .1 + Math.random() * .6, rnd(.1, .35), .008, sfx, 'highpass', 5000); },
	flame() { const t = now(); hiss(t, .15, .28, sfx, 'lowpass', 700, .7, .05); tone(rnd(1180, 1240), t + .02, .02, .5, sfx); },
	puff() { hiss(now(), .16, .3, sfx, 'bandpass', 900, .8, .03, 300); },
	/** the visitor blows: lips, then air, then the little flutter of the flame going */
	blow(v = .34) { const t = now(); if (sample('blow', t, v * 2.6)) return; hiss(t, v * .5, .12, sfx, 'bandpass', 1900, 1.2, .05, 1200); hiss(t + .05, v, .62, sfx, 'bandpass', 1150, .55, .10, 620); hiss(t + .05, v * .55, .55, sfx, 'lowpass', 420, .6, .12); hiss(t + .06, v * .30, .50, sfx, 'highpass', 3600, .5, .10); for (let i = 0; i < 6; i++) hiss(t + .16 + i * .045, v * .5, .03, sfx, 'lowpass', 300 + i * 40, 1); hiss(t + .62, v * .16, .7, sfx, 'highpass', 4200, .5, .03); },
	clap() { const t = now(); hiss(t, .20, .03, sfx, 'bandpass', rnd(1500, 1900), 1.5); tone(rnd(2100, 2300), t, .04, .05, sfx); },
	tick(v = .2) { const t = now(); hiss(t, v, .012, sfx, 'bandpass', 3100, 5); tone(1650, t, v * .35, .03, sfx); },
	latch() { const t = now(); hiss(t, .3, .02, sfx, 'bandpass', 1700, 3); tone(320, t, .16, .06, sfx, 'triangle'); },
	/** she laughs, one breath at a time and never over herself */
	giggle(i = 0, v = .75) { const k = S.older ? 'laugh15' : 'laugh7', t = now(); if (laughing && laughing.end > t + .02) return; let n = Math.floor(Math.random() * REC[k]); if (n === S.lastLaugh) n = (n + 1) % REC[k]; S.lastLaugh = n; laughing = sample(`${k}_${n + 1}`, t, v * 1.5, rnd(.98, 1.03)); },
	/** her laugh as it was recorded, running on for as long as this is called every picture; it goes on where it stopped. The music makes room for it */
	laugh(v = .8, rate = 1) { const n = S.older ? 'laughlong15' : 'laughlong7', t = now(), b = rec[n]; if (!b) { if (v > .3) fx.giggle(0, v * .6); return; } S.lgT = t; if (v > .03) { if (!long || long.n !== n) { cutLong(t); const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; g.gain.value = 0; s.connect(g).connect(sfx); const from = (S['at' + n] || 0) % b.duration; s.start(t, from); long = { n, s, g, t, from, rate }; } long.g.gain.setTargetAtTime(v, t, .05); duck.gain.setTargetAtTime(1 - .5 * Math.min(1, v), t, .15); } else cutLong(t); },
	/** and stops short */
	unlaugh() { if (!laughing) return; const t = now(); laughing.g.gain.cancelScheduledValues(t); laughing.g.gain.setTargetAtTime(0, t, .06); laughing.end = t + .2; },
	/** somebody walks away from the door: each step a little farther */
	leave(n = 7, gap = .74) { for (let i = 0; i < n; i++) { const t = now() + .1 + i * gap * (1 + i * .015), k = 1 - i / n, v = .62 * k ** 1.5; tone(74 - i * 2, t, v, .20, sfx, 'sine', 46); hiss(t, v * .28, .06, sfx, 'lowpass', 520 - i * 45, .8); hiss(t + .11, v * .10, .05, sfx, 'bandpass', 700 - i * 60, 1.2); if (i % 3 === 1) hiss(t + .05, v * .10, .12, sfx, 'bandpass', 420, 12); } },
	boing(v = .10, up = 1) { const t = now(), o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(190 * up, t); o.frequency.exponentialRampToValueAtTime(430 * up, t + .22); l.frequency.value = 17; lg.gain.setValueAtTime(46, t); lg.gain.linearRampToValueAtTime(4, t + .4); l.connect(lg).connect(o.frequency); env(g, t, .006, v, .42); o.connect(g).connect(sfx); o.start(t); l.start(t); o.stop(t + .5); l.stop(t + .5); },
	squeak(v = .10) { const t = now(); tone(rnd(1050, 1250), t, v, .11, sfx, 'triangle', 1900); tone(rnd(1500, 1700), t + .13, v * .8, .10, sfx, 'triangle', 980); },
	cloth(v = .10) { hiss(now(), v, .16, sfx, 'bandpass', rnd(800, 1300), .7, .04); }, pat(v = .16) { const t = now(); tone(118, t, v, .08, sfx, 'sine', 80); hiss(t, v * .5, .05, sfx, 'lowpass', 900, .7); },
	setdown(v = .22) { const t = now(); tone(196, t, v, .07, sfx, 'triangle', 130); hiss(t, v * .8, .03, sfx, 'bandpass', 900, 1.5); },
	ratchet() { const t = now(); hiss(t, .15, .012, sfx, 'bandpass', rnd(3000, 3600), 6); tone(rnd(1300, 1500), t, .03, .02, sfx, 'triangle'); },
	/** two metal plates hit together: loud, shrill, and it goes on ringing */
	cymbal(v = .5, ring = 1) { const t = now(); hiss(t, v * 1.1, .05, sfx, 'highpass', 5200, .7, .001); hiss(t, v * .9, .55 * ring, sfx, 'bandpass', 7600, .8, .001, 4200); hiss(t, v * .5, 1.15 * ring, sfx, 'highpass', 6800, .5, .003); const k = rnd(.985, 1.015); for (const [f, a, d] of [[1180, .10, .5], [1763, .13, .7], [2489, .15, .8], [3127, .16, .95], [4211, .14, .8], [5377, .10, .6], [6893, .07, .4]]) tone(f * k, t, v * a * .55, d * ring, sfx, 'square', f * k * .996); tone(420, t, v * .25, .06, sfx, 'triangle', 300); },
	/** the key comes away in the hand */ keyout() { const t = now(); hiss(t, .35, .03, sfx, 'bandpass', 1500, 3); tone(170, t, .30, .12, sfx, 'triangle', 110); hiss(t + .03, .14, .24, sfx, 'bandpass', 3400, 9, .02, 2300); tone(2210, t + .05, .05, .7, sfx); }, screech(v = .16) { screech(now(), v); },
	buzz() { const t = now(); for (const a of [0, .34]) { hiss(t + a, .06, .20, sfx, 'bandpass', 190, 3, .02); tone(158, t + a, .10, .20, sfx, 'square', 156); } }, stroke(d = .5, v = .06) { hiss(now(), v, d, sfx, 'bandpass', rnd(1100, 1700), .8, .08, rnd(700, 1000)); },
	step(v = .2) { const t = now(); tone(82, t, v, .12, sfx, 'sine', 58); hiss(t, v * .35, .06, sfx, 'lowpass', 620, .8); hiss(t + .07, v * .12, .05, sfx, 'bandpass', 900, 1.2); }, turn(v = .2) { const t = now(); hiss(t, v, .016, sfx, 'bandpass', rnd(1900, 2300), 5); tone(rnd(610, 680), t, v * .35, .05, sfx, 'triangle', 420); tone(1240, t, v * .10, .12, sfx); },
	small() { const t = now(); if (rec.knock_1) { for (const [i, a] of [0, .34, .68].entries()) sample('knock_' + (i + 1), t + a, .42, 1.42); return; } for (const a of [0, .42, .84]) { tone(420, t + a, .20, .06, sfx, 'triangle', 330); hiss(t + a, .16, .022, sfx, 'bandpass', 1600, 2); tone(190, t + a, .10, .08, sfx); } }, breath(v = .06) { const t = now(); hiss(t, v, 1.0, sfx, 'bandpass', 900, .7, .5, 1300); hiss(t + 1.5, v * .9, 1.3, sfx, 'bandpass', 700, .7, .4, 480); }, rustle(v = .1) { const t = now(); for (let i = 0; i < 7; i++) hiss(t + i * .05 + rnd(0, .03), v * rnd(.4, 1), .06, sfx, 'bandpass', rnd(2300, 4200), 1.2, .01); },
	drum(k = 0, v = .5) { const t = now(); tone(k ? 246 : 196, t, v * .8, .11, sfx, 'triangle', k ? 190 : 140); hiss(t, v * .75, .09, sfx, 'bandpass', 1900, .6); hiss(t, v * .5, .02, sfx, 'highpass', 4200); tone(96, t, v * .5, .14, sfx, 'sine', 70); },
	gears(d = .3, v = .05) { const t = now(); for (let x = 0; x < d; x += .035) hiss(t + x, v * rnd(.5, 1), .010, sfx, 'bandpass', rnd(2500, 3300), 7); },
	whistle(v = .11) { const t = now(); for (const [a, d] of [[0, .16], [.24, .42]]) { for (const f of [932, 1175, 1397]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * .96, t + a); o.frequency.linearRampToValueAtTime(f, t + a + .05); g.gain.setValueAtTime(0, t + a); g.gain.linearRampToValueAtTime(v * .4, t + a + .03); g.gain.setValueAtTime(v * .4, t + a + d); g.gain.linearRampToValueAtTime(0, t + a + d + .08); o.connect(g).connect(sfx); o.start(t + a); o.stop(t + a + d + .1); } hiss(t + a, v * .5, d, sfx, 'bandpass', 2400, 1.5, .03); } },
	chuff(v = .2, k = 0) { const t = now(); hiss(t, v, .13, sfx, 'bandpass', k ? 760 : 1050, .8, .008, 420); tone(k ? 92 : 104, t, v * .5, .09, sfx, 'sine', 70); },
	page() { const t = now(); hiss(t, .15, .34, sfx, 'bandpass', 1500, .7, .12, 3600); hiss(t + .30, .13, .07, sfx, 'lowpass', 1400, .7); }, popup() { const t = now(); hiss(t, .10, .22, sfx, 'bandpass', 2300, 1, .05, 1100); tone(330, t + .16, .05, .06, sfx, 'triangle', 240); },
	/** the paper friend screams: a small, thin, toy scream */ yell(v = .05) { const t = now(); for (const [m, a] of [[1, 1], [2.02, .5], [3.1, .3]]) { const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(760 * m, t + .1); o.frequency.linearRampToValueAtTime(1180 * m, t + .28); o.frequency.setValueAtTime(1180 * m, t + .75); o.frequency.linearRampToValueAtTime(880 * m, t + 1.05); l.frequency.value = 11; lg.gain.value = 34 * m; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0, t + .1); g.gain.linearRampToValueAtTime(v * a, t + .18); g.gain.setValueAtTime(v * a, t + .8); g.gain.linearRampToValueAtTime(0, t + 1.08); o.connect(g).connect(sfx); o.start(t); l.start(t); o.stop(t + 1.15); l.stop(t + 1.15); } },
	gulp(v = .30) { const t = now(); tone(150, t + .10, v, .16, sfx, 'sine', 74); tone(92, t + .30, v * .9, .20, sfx, 'sine', 150); hiss(t + .10, v * .35, .09, sfx, 'lowpass', 500, 1); hiss(t + .95, v * .25, .5, sfx, 'bandpass', 230, 2.5, .06, 140); },
	pick() { const t = now(); tone(hz(G5), t, .08, .9, sfx); tone(hz(D6), t + .09, .06, 1.1, sfx); }, hover() { tone(hz(B5), now(), .025, .25, sfx); }, hug() { hiss(now(), .10, .25, sfx, 'lowpass', 1100, .6, .06); }
}, { get: (o, k) => (...a) => { if (ac && ac.state === 'running') o[k](...a); } });
