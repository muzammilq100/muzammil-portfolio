'use strict';

/*
 * THE DARK WALK  ("The Guardians I Built to Defend")
 * --------------------------------------------------
 * Under the painting's story: "Walk into the dark". For about a minute
 * the visitor sees nothing. They are led by sound and by a few words in
 * Muzammil's handwriting, and three times, without being told, they meet
 * one of the painting's guardians in themselves:
 *
 *   the mind    walking blind, with a candle they may light to look.
 *               Every look is counted (the mind that cannot bear not
 *               knowing); the heart beats faster each time, the candle
 *               burns down, and what the light shows is a guardian's eye.
 *   the voice   "Say out loud the name of someone you miss." The
 *               microphone hears only how loud, never what; nothing is
 *               kept. Silence, or writing it instead, is the second one.
 *   the buried  "Your voice was standing on something." Going down, the
 *               muffled voices of grown-ups from long ago come nearer,
 *               and what they said surfaces through the water: "Not now",
 *               "Stop crying", "Who asked you?"... At the bottom the
 *               visitor touches the ones they heard growing up, and is
 *               shown that this is what their voice (a moment ago,
 *               silent or not) was standing on. Turning back before
 *               reading them is the third guardian too.
 *
 * Then the light comes up on the painting, and the three guardians'
 * shadows lie on the floor between it and the visitor, shaped by what
 * they did in the dark.
 *
 * Everything is drawn on one 2D canvas and every sound is made here, so
 * it costs the phone almost nothing; while it is open the gallery behind
 * stops drawing (body.visiting). ?darkwalk opens it on its own.
 */

const HandWriter = require('./handwriter');

const SLUG = 'the-guardians-i-built-to-defend';
const IMG_SRC = 'res/darkwalk/guardians.jpg';
const PREVIEW = /[?&]darkwalk\b/.test(location.search);

// the painting as 600 x 883: each guardian's outline (for its shadow)
const PW = 600, PH = 883;
const MIND = [[100,190],[118,42],[150,140],[190,42],[215,150],[300,165],[380,190],[450,210],[445,240],[380,270],[290,280],[250,300],[235,420],[200,500],[150,580],[135,700],[140,883],[0,883],[0,640],[60,480],[90,300]];
const VOICE = [[310,378],[360,355],[420,335],[470,300],[505,210],[530,285],[560,200],[595,300],[600,883],[540,883],[530,700],[560,640],[520,560],[490,470],[470,430],[400,430],[330,405]];
const BURIED = [[360,445],[420,430],[480,445],[500,520],[520,600],[535,630],[510,642],[470,610],[430,575],[400,560],[390,640],[420,760],[470,883],[370,883],[355,700],[345,560]];
// what the candle shows: the first guardian's head, its eye
const GLIMPSE = { x: 70, y: 20, w: 420, h: 320, eye: [272, 196] };
// what the voices below said, long ago: the ground the voice stands on
const PHRASES = [
	'Not now.', 'Stop crying.', 'Who asked you?', 'Keep it to yourself.', 'Don\'t make a scene.',
	'You\'re too sensitive.', 'Be quiet, the grown-ups are talking.', 'Why can\'t you be more like them?',
	'Nobody wants to hear that.', 'You\'ll understand when you\'re older.'
].map((text, i) => ({ text, i, known: false, box: null }));
const STEPS = 16;          // steps of the walk
const MAX_LOOKS = 4;       // the candle burns out after this many

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;

const CSS = `
.dw-btn {
	display: inline-flex; align-items: center; gap: 10px;
	min-height: 40px; margin: 2px 0 14px; padding: 0 18px 0 14px;
	border: 1px solid rgba(214,186,130,.55); border-radius: 999px;
	background: rgba(0,0,0,.45); color: #f4ecdf;
	font: 500 12px/1.2 Georgia, serif; letter-spacing: .16em; text-transform: uppercase;
	cursor: pointer; pointer-events: auto;
	transition: background .35s ease, border-color .35s ease, box-shadow .35s ease;
}
.dw-btn:hover { background: rgba(0,0,0,.8); border-color: #e3c48a; box-shadow: 0 0 26px rgba(230,190,120,.18); }
.dw-btn:focus-visible { outline: 2px solid #e9cf9a; outline-offset: 3px; }
.dw {
	position: fixed; inset: 0; z-index: 500; background: #000; color: #e9dcc0;
	opacity: 0; transition: opacity 1.6s ease; touch-action: none; user-select: none; -webkit-user-select: none;
	font-family: 'Cormorant Garamond', Georgia, serif; overflow: hidden;
}
.dw.on { opacity: 1; }
.dw canvas.dw-c { position: absolute !important; inset: 0; width: 100% !important; height: 100% !important; display: block; z-index: 0 !important; pointer-events: none; }
.dw-lines {
	position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
	width: min(460px, 82vw); pointer-events: none; z-index: 1;
}
.dw[data-phase="buried"] .dw-lines { top: 7%; transform: translate(-50%, 0); }
.dw-line { opacity: 1; transition: opacity 2.2s ease; margin: 0 0 6px; }
.dw-line.out { opacity: 0; }
.dw-line canvas { display: block; position: static !important; z-index: auto !important; pointer-events: none; }
.dw-line p { margin: 0; font-style: italic; font-size: 22px; line-height: 1.45; color: rgba(226,200,150,.9); }
.dw-notes { position: absolute; z-index: 1; left: 50%; transform: translateX(-50%); width: min(440px, 84vw); pointer-events: none; }
.dw-ui {
	position: absolute; left: 0; right: 0; bottom: 11vh; display: flex; flex-direction: column; align-items: center; gap: 14px;
	opacity: 0; transition: opacity 1.4s ease; pointer-events: none; z-index: 3;
}
.dw-ui.on { opacity: 1; pointer-events: auto; }
.dw-ui button, .dw-link {
	background: none; border: 1px solid rgba(214,186,130,.35); color: rgba(233,220,192,.8);
	border-radius: 999px; padding: 10px 22px; cursor: pointer;
	font: 500 11px/1 Georgia, serif; letter-spacing: .22em; text-transform: uppercase;
}
.dw-ui button.plain { border-color: transparent; color: rgba(233,220,192,.45); }
.dw-ui button:hover { color: #f4ecdf; border-color: rgba(227,196,138,.7); }
.dw-ui input {
	width: min(300px, 70vw); height: 44px; padding: 0 14px; text-align: center;
	background: transparent; color: #ecd9b0; border: 0; border-bottom: 1px solid rgba(214,186,130,.4);
	font: italic 22px 'Cormorant Garamond', Georgia, serif; outline: none; border-radius: 0;
}
.dw-small { font: italic 14px 'Cormorant Garamond', Georgia, serif; color: rgba(233,220,192,.4); letter-spacing: .02em; }
.dw-x {
	position: absolute; top: 12px; right: 12px; width: 40px; height: 40px; z-index: 4;
	background: none; border: 0; color: rgba(233,220,192,.28); font-size: 24px; cursor: pointer;
}
.dw-x:hover { color: rgba(233,220,192,.8); }
.dw-candle {
	position: absolute; right: 14px; bottom: 18px; width: 72px; height: 120px; z-index: 3;
	background: none; border: 0; cursor: pointer; opacity: 0; pointer-events: none;
}
.dw-candle.on { pointer-events: auto; }
`;

function el(tag, cls, html) {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	if (html !== undefined) e.innerHTML = html;
	return e;
}

let styled = false;
function style() {
	if (styled) return;
	styled = true;
	const s = document.createElement('style');
	s.textContent = CSS;
	document.head.appendChild(s);
}

// his handwriting, shared with the rest of the gallery
let HAND = null, handP = null;
function hand() {
	if (!handP) handP = fetch('res/hand.json').then((r) => (r.ok ? r.json() : null)).then((g) => { HAND = g; return g; }).catch(() => null);
	return handP;
}
let img = null;
function picture() {
	if (!img) { img = new Image(); img.decoding = 'async'; img.src = IMG_SRC; }
	return img;
}
function warm(p) { if (!p || p.slug === SLUG) { hand(); picture(); } }

// ---------------------------------------------------------------
// sound: all of it made here
// ---------------------------------------------------------------
function Sound() {
	const AC = window.AudioContext || window.webkitAudioContext;
	const ac = new AC();
	const master = ac.createGain(); master.gain.value = 0.9;
	const comp = ac.createDynamicsCompressor();
	master.connect(comp); comp.connect(ac.destination);
	// a stone room
	const conv = ac.createConvolver();
	const len = Math.floor(ac.sampleRate * 3.4);
	const ir = ac.createBuffer(2, len, ac.sampleRate);
	for (let c = 0; c < 2; c++) {
		const d = ir.getChannelData(c);
		for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
	}
	conv.buffer = ir;
	const wet = ac.createGain(); wet.gain.value = 0.5;
	conv.connect(wet); wet.connect(master);
	const out = (node, w) => {
		node.connect(master);
		const s = ac.createGain(); s.gain.value = w === undefined ? 0.5 : w;
		node.connect(s); s.connect(conv);
	};
	const noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
	{ const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
	const env = (g, t, a, peak, r) => {
		g.gain.setValueAtTime(0.0001, t);
		g.gain.exponentialRampToValueAtTime(peak, t + a);
		g.gain.exponentialRampToValueAtTime(0.0001, t + a + r);
	};

	// the heart
	let bpm = 56, heartAmp = 0, nextBeat = 0;
	function thump(t, amp) {
		const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
		f.type = 'lowpass'; f.frequency.value = 180;
		o.frequency.setValueAtTime(72, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.14);
		env(g, t, 0.012, amp, 0.26);
		o.connect(f); f.connect(g); out(g, 0.15);
		o.start(t); o.stop(t + 0.4);
	}
	// a low drone, like a cello held under everything
	let droneG = null;
	function drone(on) {
		const t = ac.currentTime;
		if (on && !droneG) {
			droneG = ac.createGain(); droneG.gain.value = 0.0001;
			const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; f.Q.value = 0.6;
			[65.41, 65.6, 98.0 * 1.002, 523.25, 554.37].forEach((hz, i) => {
				const o = ac.createOscillator(); o.type = i > 2 ? 'sine' : 'sawtooth'; o.frequency.value = hz;
				const g = ac.createGain(); g.gain.value = i > 2 ? 0.05 : i === 2 ? 0.35 : 0.5;
				o.connect(g); g.connect(f); o.start();
			});
			const lfo = ac.createOscillator(), lg = ac.createGain();
			lfo.frequency.value = 0.07; lg.gain.value = 0.012; lfo.connect(lg); lg.connect(droneG.gain); lfo.start();
			f.connect(droneG); out(droneG, 0.7);
			droneG.gain.setTargetAtTime(0.03, t, 2.5);
		} else if (!on && droneG) {
			droneG.gain.setTargetAtTime(0.0001, t, 1.2);
			droneG = null;
		}
	}
	let pan = 1;
	function step(echo) {
		const t = ac.currentTime + 0.01 + (echo ? 0.34 + Math.random() * 0.05 : 0);
		const s = ac.createBufferSource(); s.buffer = noise;
		const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 380 + Math.random() * 260; f.Q.value = 0.8;
		if (echo) f.frequency.value *= 0.7;
		const g = ac.createGain(); env(g, t, 0.006, echo ? 0.32 : 0.55, echo ? 0.26 : 0.2);
		const p = ac.createStereoPanner ? ac.createStereoPanner() : null;
		if (!echo) pan = -pan;
		s.connect(f); f.connect(g);
		if (p) { p.pan.value = echo ? -pan * 0.6 : pan * 0.22; g.connect(p); out(p, echo ? 1 : 0.7); } else out(g, 0.7);
		s.start(t, Math.random() * 0.5, 0.3);
		const o = ac.createOscillator(), og = ac.createGain();
		o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.1);
		env(og, t, 0.005, 0.3, 0.12); o.connect(og); out(og, 0.4); o.start(t); o.stop(t + 0.2);
	}
	// something breathing beside you, never quite in time with your heart
	let breathLvl = 0, nextBreath = 0, breathPan = -0.7;
	function breathe(t) {
		const s = ac.createBufferSource(); s.buffer = noise; s.loop = true;
		const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700 + Math.random() * 300; f.Q.value = 1.3;
		const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600;
		const g = ac.createGain();
		const a = breathLvl * (0.8 + Math.random() * 0.4);
		g.gain.setValueAtTime(0.0001, t);
		g.gain.linearRampToValueAtTime(a * 0.55, t + 1.1);      // in
		g.gain.linearRampToValueAtTime(0.0001, t + 1.5);
		g.gain.linearRampToValueAtTime(a, t + 1.9);             // out, heavier
		g.gain.linearRampToValueAtTime(0.0001, t + 3.4);
		const p = ac.createStereoPanner ? ac.createStereoPanner() : null;
		s.connect(f); f.connect(lp); lp.connect(g);
		if (p) { p.pan.value = breathPan; g.connect(p); out(p, 0.25); } else out(g, 0.25);
		s.start(t, Math.random() * 0.5); s.stop(t + 3.6);
	}
	// a dissonant sting under the candle's light
	function sting() {
		const t = ac.currentTime;
		const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(300, t + 2.2);
		const g = ac.createGain(); env(g, t, 0.02, 0.09, 2.4);
		lp.connect(g); out(g, 0.8);
		[220, 233.08, 311.13].forEach((hz) => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz; o.connect(lp); o.start(t); o.stop(t + 2.6); });
		const o = ac.createOscillator(), og = ac.createGain();
		o.frequency.setValueAtTime(48, t); o.frequency.exponentialRampToValueAtTime(28, t + 1.2);
		env(og, t, 0.01, 0.5, 1.4); o.connect(og); out(og, 0.3); o.start(t); o.stop(t + 1.6);
	}
	function whoosh() {
		const t = ac.currentTime;
		const s = ac.createBufferSource(); s.buffer = noise;
		const f = ac.createBiquadFilter(); f.type = 'lowpass';
		f.frequency.setValueAtTime(200, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.25); f.frequency.exponentialRampToValueAtTime(220, t + 1.3);
		const g = ac.createGain(); env(g, t, 0.08, 0.28, 1.2);
		s.connect(f); f.connect(g); out(g, 0.5); s.start(t); s.stop(t + 1.5);
	}
	function swell(warmth) {
		const t = ac.currentTime;
		[220, 277.18, 329.63, 440].forEach((hz, i) => {
			const o = ac.createOscillator(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = hz * (1 + (Math.random() - 0.5) * 0.004);
			const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t);
			g.gain.exponentialRampToValueAtTime(0.03 * warmth, t + 1.6);
			g.gain.exponentialRampToValueAtTime(0.0001, t + 6);
			o.connect(g); out(g, 0.8); o.start(t); o.stop(t + 6.2);
		});
	}
	function ping() {
		const t = ac.currentTime + 0.01;
		const o = ac.createOscillator(); o.frequency.value = 523.25 * (1 + (Math.random() - 0.5) * 0.01);
		const g = ac.createGain(); env(g, t, 0.01, 0.05, 1.8);
		o.connect(g); out(g, 0.9); o.start(t); o.stop(t + 2);
	}
	function bell() {
		const t = ac.currentTime + 0.05;
		[[659.25, 0.06], [987.77, 0.03], [1318.5, 0.015]].forEach(([hz, a]) => {
			const o = ac.createOscillator(); o.frequency.value = hz;
			const g = ac.createGain(); env(g, t, 0.01, a, 4.5);
			o.connect(g); out(g, 0.9); o.start(t); o.stop(t + 5);
		});
	}

	// voices from long ago, heard as if through water: no words, only the
	// shape of grown-ups talking. "depth" brings them nearer and clearer
	let mur = null;
	function murStart() {
		if (mur) return;
		const g = ac.createGain(); g.gain.value = 0.0001;
		const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 450;
		g.connect(lp); out(lp, 0.6);
		const voices = [0, 1, 2].map((i) => {
			const s = ac.createBufferSource(); s.buffer = noise; s.loop = true;
			const f1 = ac.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 6;
			const f2 = ac.createBiquadFilter(); f2.type = 'bandpass'; f2.Q.value = 8;
			const vg = ac.createGain(); vg.gain.value = 0.0001;
			const m1 = ac.createGain(); m1.gain.value = 1; const m2 = ac.createGain(); m2.gain.value = 0.6;
			s.connect(f1); s.connect(f2); f1.connect(m1); f2.connect(m2); m1.connect(vg); m2.connect(vg);
			const p = ac.createStereoPanner ? ac.createStereoPanner() : null;
			if (p) { p.pan.value = (i - 1) * 0.5; vg.connect(p); p.connect(g); } else vg.connect(g);
			s.start();
			return { s, f1, f2, vg, low: [300, 420, 360][i], next: ac.currentTime + i * 0.7 };
		});
		mur = { g, lp, voices, depth: 0, quiet: false };
	}
	function murDepth(d) {
		if (!mur) return;
		mur.depth = d;
		const t = ac.currentTime;
		mur.g.gain.setTargetAtTime(mur.quiet ? 0.0001 : 0.25 + 2.2 * d * d, t, 0.3);
		mur.lp.frequency.setTargetAtTime(450 + 1500 * d, t, 0.3);
	}
	function murTick() {
		if (!mur) return;
		const t = ac.currentTime;
		mur.voices.forEach((v) => {
			while (v.next < t + 0.25) {
				// a syllable, or a pause between phrases
				const pause = Math.random() < 0.12;
				const dur = pause ? 0.5 + Math.random() * 0.9 : 0.09 + Math.random() * 0.2;
				if (!pause) {
					const a = v.next;
					v.f1.frequency.setTargetAtTime(v.low + Math.random() * 450, a, 0.03);
					v.f2.frequency.setTargetAtTime(900 + Math.random() * 1300, a, 0.03);
					v.vg.gain.setTargetAtTime(0.05 + Math.random() * 0.12, a, 0.02);
					v.vg.gain.setTargetAtTime(0.0001, a + dur * 0.7, 0.03);
				}
				v.next += dur;
			}
		});
	}
	// all of them, at once, stop: then one of them, nearer
	function murHush() {
		if (!mur) return;
		const m = mur, t = ac.currentTime;
		m.quiet = true;
		m.g.gain.setTargetAtTime(0.0001, t, 0.02);
		setTimeout(() => { if (mur !== m) return; m.quiet = false; m.g.gain.setTargetAtTime(0.4 + 2.6 * m.depth * m.depth, ac.currentTime, 0.05); }, 1500);
	}
	function murStop(mid) {
		if (!mur) return;
		const t = ac.currentTime, m = mur;
		m.g.gain.cancelScheduledValues(t);
		m.g.gain.setValueAtTime(m.g.gain.value, t);
		m.g.gain.setTargetAtTime(0.0001, t, mid ? 0.03 : 1.2);
		setTimeout(() => m.voices.forEach((v) => { try { v.s.stop(); } catch (e) { /* stopped */ } }), 4000);
		mur = null;
	}

	const timer = setInterval(() => {
		const t = ac.currentTime;
		if (heartAmp > 0.001) {
			if (nextBeat < t) nextBeat = t + 0.05;
			while (nextBeat < t + 0.2) {
				thump(nextBeat, heartAmp);
				thump(nextBeat + 0.27, heartAmp * 0.62);
				nextBeat += 60 / bpm;
			}
		}
		murTick();
		if (breathLvl > 0.001) {
			if (nextBreath < t) nextBreath = t + 0.5;
			while (nextBreath < t + 0.2) { breathe(nextBreath); nextBreath += 3.9 + Math.random() * 1.3; breathPan = Math.max(-0.9, Math.min(0.9, breathPan + (Math.random() - 0.5) * 0.5)); }
		}
	}, 50);

	// the microphone: only how loud, for a little while; nothing is kept
	async function listen(ms, onLevel) {
		const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
		const src = ac.createMediaStreamSource(stream);
		const an = ac.createAnalyser(); an.fftSize = 1024;
		src.connect(an);
		const buf = new Float32Array(an.fftSize);
		const t0 = performance.now();
		let floor = 0.01, n = 0, loud = 0, last = t0;
		return new Promise((resolve) => {
			const tick = () => {
				an.getFloatTimeDomainData(buf);
				let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
				const rms = Math.sqrt(s / buf.length);
				const now = performance.now();
				if (now - t0 < 500) { floor = Math.max(floor, rms); n++; }
				else {
					const over = rms > Math.max(0.025, floor * 2.6);
					if (over) loud += now - last;
					if (onLevel) onLevel(clamp01((rms - floor) / 0.12));
				}
				last = now;
				if (now - t0 < ms && loud < 700) requestAnimationFrame(tick);
				else {
					stream.getTracks().forEach((tr) => tr.stop());
					try { src.disconnect(); } catch (e) { /* gone */ }
					resolve(loud >= 280);
				}
			};
			requestAnimationFrame(tick);
		});
	}

	return {
		ac,
		heart(amp, rate) { heartAmp = amp; if (rate) bpm = rate; },
		get bpm() { return bpm; },
		breath(l) { breathLvl = l; }, sting, murHush,
		drone, step, whoosh, swell, bell, ping, murStart, murDepth, murStop, listen,
		close() {
			clearInterval(timer);
			const t = ac.currentTime;
			master.gain.setTargetAtTime(0.0001, t, 0.4);
			setTimeout(() => { try { ac.close(); } catch (e) { /* closed */ } }, 1600);
		}
	};
}

// ---------------------------------------------------------------
// the walk
// ---------------------------------------------------------------
let open = false, gen = 0;
let root, canvas, ctx, linesBox, notesBox, ui, candleBtn;
let snd = null, raf = 0, W = 0, H = 0, dpr = 1;
let onClose = null;

// what happened in the dark
const R = { looks: 0, voice: 'silent', buried: 'turned', known: 0 };
// what is on screen
const V = {
	phase: 'intro', t0: 0,
	candle: 0,                // the candle's presence (0..1)
	glimpse: -10,             // when the candle was last lit
	glow: 0, glowTarget: 0,   // the voice's warmth
	depth: 0, light: 0,       // going down
	ribbon: -1,               // when the red ribbon was found
	sink: 0, still: 0, sorted: 0, choosing: false,   // the voices below
	reveal: -1,               // when the light came up
	pulse: [0, 0, 0]          // a guardian's shadow darkening as its line is written
};

class Gone extends Error {}
function wait(ms) {
	const g = gen;
	return new Promise((res, rej) => setTimeout(() => (g === gen && open ? res() : rej(new Gone())), ms));
}
function alive(g) { if (g !== gen || !open) throw new Gone(); }

function say(text, o) {
	o = Object.assign({ size: 1, box: linesBox, hold: 3800, ink: 'rgba(226,200,150,0.92)' }, o || {});
	const line = el('div', 'dw-line');
	o.box.appendChild(line);
	let dur = 1.5;
	if (HAND) {
		const c = el('canvas');
		line.appendChild(c);
		const pen = HandWriter(c, HAND, {
			ink: o.ink, shadow: 'rgba(255,190,110,0.35)', shadowBlur: 10,
			xh: 11 * o.size, width: 0.13, speed: 34, pace: 0.4, seed: text.length * 7 + 3,
			maxTime: (txt) => 0.9 + txt.length * 0.042
		});
		dur = pen.write(text) || 2;
	} else {
		line.appendChild(el('p', '', text.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]))));
		line.style.opacity = 0;
		requestAnimationFrame(() => { line.style.transition = 'opacity 1.4s ease'; line.style.opacity = 1; });
	}
	const done = dur * 1000;
	if (o.hold !== Infinity) setTimeout(() => { line.classList.add('out'); setTimeout(() => line.remove(), 2400); }, done + o.hold);
	return wait(done);
}
function clearLines(box) {
	(box || linesBox).querySelectorAll('.dw-line').forEach((l) => { l.classList.add('out'); setTimeout(() => l.remove(), 2400); });
}
function showUI(html) {
	ui.innerHTML = html || '';
	ui.classList.toggle('on', !!html);
	return ui;
}

// input: a scroll, a swipe, or the arrow keys, as forward (+) or back (-)
let onMove = null;
let touchY = null;
function wheel(e) { e.preventDefault(); if (onMove) onMove(e.deltaY * (e.deltaMode === 1 ? 30 : 1)); }
function tstart(e) { touchY = e.touches[0].clientY; }
function tmove(e) {
	if (touchY === null) return;
	const y = e.touches[0].clientY;
	// (walking, a swipe up goes on; going down, the finger pulls down)
	if (onMove) onMove((V.phase === 'buried' ? y - touchY : touchY - y) * 2.2);
	touchY = y;
	if (e.cancelable) e.preventDefault();
}
function tend() { touchY = null; }
function key(e) {
	if (e.key === 'Escape') { close(); return; }
	if (!onMove) return;
	if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); onMove(140); }
	if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); onMove(-140); }
}

function resize() {
	dpr = Math.min(window.devicePixelRatio || 1, 2);
	W = window.innerWidth; H = window.innerHeight;
	canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
}

function build() {
	style();
	root = el('div', 'dw');
	root.setAttribute('role', 'dialog');
	root.setAttribute('aria-label', 'The dark walk, from The Guardians I Built to Defend');
	canvas = el('canvas', 'dw-c');
	ctx = canvas.getContext('2d');
	linesBox = el('div', 'dw-lines');
	notesBox = el('div', 'dw-notes');
	ui = el('div', 'dw-ui');
	candleBtn = el('button', 'dw-candle');
	candleBtn.type = 'button';
	candleBtn.setAttribute('aria-label', 'Light the candle');
	const x = el('button', 'dw-x', '×');
	x.type = 'button';
	x.setAttribute('aria-label', 'Leave the dark, back to the gallery');
	x.addEventListener('click', (e) => { e.stopPropagation(); close(); });
	root.append(canvas, linesBox, notesBox, ui, candleBtn, x);
	root.addEventListener('wheel', wheel, { passive: false });
	root.addEventListener('touchstart', tstart, { passive: true });
	root.addEventListener('touchmove', tmove, { passive: false });
	root.addEventListener('touchend', tend, { passive: true });
	root.addEventListener('pointerdown', (e) => e.stopPropagation());
	root.addEventListener('click', touchPhrase);
}

function openWalk(opts) {
	if (open) return;
	if (!root) build();
	warm();
	opts = opts || {};
	onClose = opts.onClose || null;
	open = true; gen++;
	R.looks = 0; R.voice = 'silent'; R.buried = 'turned'; R.known = 0;
	PHRASES.forEach((ph) => { ph.known = false; ph.box = null; });
	Object.assign(V, { phase: 'intro', candle: 0, glimpse: -10, glow: 0, glowTarget: 0, depth: 0, light: 0, ribbon: -1, reveal: -1, pulse: [0, 0, 0], sink: 0, still: 0, sorted: 0, choosing: false, eyesFrom: 0, eyes: [], nextEyes: 0 });
	linesBox.innerHTML = ''; notesBox.innerHTML = ''; showUI('');
	candleBtn.classList.remove('on');
	document.body.appendChild(root);
	document.body.classList.add('visiting', 'in-darkwalk');
	resize();
	window.addEventListener('resize', resize);
	window.addEventListener('keydown', key);
	requestAnimationFrame(() => root.classList.add('on'));
	V.t0 = performance.now();
	cancelAnimationFrame(raf);
	raf = requestAnimationFrame(frame);
	// the sound may only start from a tap: the one that opened it, or "Begin"
	if (opts.fromTap) { try { snd = Sound(); } catch (e) { snd = null; } }
	run(gen).catch((e) => { if (!(e instanceof Gone)) console.error(e); });
}

function close() {
	if (!open) return;
	open = false; gen++;
	onMove = null;
	if (snd) { snd.close(); snd = null; }
	root.classList.remove('on');
	window.removeEventListener('resize', resize);
	window.removeEventListener('keydown', key);
	setTimeout(() => {
		if (open) return;
		cancelAnimationFrame(raf);
		root.remove();
		document.body.classList.remove('visiting', 'in-darkwalk');
		if (onClose) onClose();
	}, 1500);
}

// ---------------------------------------------------------------
// the story
// ---------------------------------------------------------------
async function run(g) {
	await hand();
	alive(g);
	picture();

	// before: a tap, so that there may be sound
	if (!snd) {
		await say('Put on headphones.', { hold: Infinity });
		alive(g);
		await new Promise((res) => {
			showUI('<button type="button" class="dw-begin">Begin</button>');
			ui.querySelector('.dw-begin').addEventListener('click', () => { try { snd = Sound(); } catch (e) { snd = null; } res(); }, { once: true });
		});
		alive(g);
		showUI('');
		clearLines();
		await wait(1600);
	} else {
		await wait(1200);
		await say('Put on headphones.');
		await wait(900);
	}
	if (snd) { snd.drone(true); snd.heart(0.22, 56); }
	await say('For the next minute, you will not see anything.');
	await wait(1600);
	await say('Keep going.');
	await wait(2600);
	alive(g);

	// -------- the mind: walking blind, a candle to look --------
	V.phase = 'walk';
	await say('If you need light, there is a candle.');
	V.candle = 1;
	candleBtn.classList.add('on');
	candleBtn.onclick = (e) => {
		e.stopPropagation();
		if (R.looks >= MAX_LOOKS || performance.now() - V.glimpse < 1600) return;
		R.looks++;
		V.glimpse = performance.now();
		if (snd) { snd.whoosh(); snd.sting(); snd.heart(Math.min(0.5, 0.22 + R.looks * 0.07), 56 + R.looks * 11); }
	};
	await wait(1800);
	showUI('<span class="dw-small">scroll or swipe to walk</span>');
	let steps = 0, acc = 0, lastStep = 0, extra = 0;
	if (snd) snd.breath(0.05);
	await new Promise((res) => {
		onMove = (d) => {
			if (d <= 0) return;
			acc += d;
			const now = performance.now();
			if (acc < 110 || now - lastStep < 430) return;
			acc = 0; lastStep = now; steps++;
			if (steps === 1) showUI('');
			if (snd) snd.step();
			// from here on, someone walks a step behind; stop, and they take one more
			if (snd && steps >= 6) { snd.step(true); clearTimeout(extra); extra = setTimeout(() => { if (open && V.phase === 'walk' && snd) snd.step(true); }, 1500); }
			if (steps === 4) V.eyesFrom = performance.now();
			if (snd && steps === 8) snd.breath(0.11);
			if (steps === 5) say('Keep walking.');
			if (steps === 10) say('Nothing here will hurt you.');
			if (steps >= STEPS) { onMove = null; res(); }
		};
	});
	alive(g);
	candleBtn.classList.remove('on');
	await wait(900);

	// -------- the voice: a name, out loud --------
	V.phase = 'voice';
	if (snd) { snd.heart(0.16, Math.max(56, snd.bpm - 8)); snd.breath(0.14); }
	V.eyesFrom = performance.now();
	await say('Stop here.');
	await wait(1200);
	await say('Say out loud the name of someone you miss.', { hold: Infinity });
	alive(g);
	R.voice = await new Promise((res) => {
		let settled = false;
		const finish = (v) => { if (settled) return; settled = true; clearTimeout(quiet); res(v); };
		// the dark waits; then it moves on
		let quiet = setTimeout(() => finish('silent'), 26000);
		const box = showUI('<button type="button" class="dw-say">I will say it</button><button type="button" class="plain dw-write">write it instead</button>');
		box.querySelector('.dw-say').addEventListener('click', async () => {
			clearTimeout(quiet);
			showUI('<span class="dw-small">listening… only how loud, nothing is recorded</span>');
			let spoke = false;
			try {
				spoke = await snd.listen(9000, (l) => { V.glowTarget = Math.max(V.glowTarget, l); });
			} catch (e) {
				// no microphone: writing it is what is left
				showUI('<input class="dw-in" maxlength="40" autocomplete="off" aria-label="Their name"><button type="button" class="plain dw-leave">leave it here</button>');
				writeName(finish);
				quiet = setTimeout(() => finish('silent'), 26000);
				return;
			}
			finish(spoke ? 'spoke' : 'silent');
		}, { once: true });
		box.querySelector('.dw-write').addEventListener('click', () => {
			clearTimeout(quiet);
			showUI('<input class="dw-in" maxlength="40" autocomplete="off" aria-label="Their name"><button type="button" class="plain dw-leave">leave it here</button>');
			writeName(finish);
			quiet = setTimeout(() => finish('silent'), 30000);
		}, { once: true });
	});
	alive(g);
	showUI('');
	clearLines();
	if (R.voice === 'spoke') { V.glowTarget = 1; if (snd) snd.swell(1); await wait(4200); }
	else if (R.voice === 'wrote') { V.glowTarget = 0.45; if (snd) snd.swell(0.5); await wait(3800); }
	else { await wait(3200); }
	V.glowTarget = 0;
	await wait(1800);

	// -------- the buried: what the voice stands on --------
	// "the second guardian leans back against it ... my voice was never
	// really mine alone. It rests on everything underneath it"
	V.phase = 'buried';
	V.eyesFrom = 0;
	if (snd) { snd.breath(0.06); snd.heart(0.1, 52); snd.murStart(); snd.murDepth(0); }
	await wait(2000);
	await say('Your voice was standing on something.');
	await wait(700);
	await say('Go down and see what.');
	showUI('<span class="dw-small">scroll down, or drag your finger down</span>');
	let deepest = 0, still = performance.now(), hushed = false;
	R.buried = await new Promise((res) => {
		let settled = false;
		const finish = (v) => { if (settled) return; settled = true; onMove = null; clearInterval(check); clearTimeout(upTimer); res(v); };
		const upTimer = setTimeout(() => {
			if (settled) return;
			showUI('<button type="button" class="plain dw-up">go back up</button>');
			ui.querySelector('.dw-up').addEventListener('click', () => finish('turned'), { once: true });
		}, 10000);
		onMove = (d) => {
			V.depth = clamp01(V.depth + d / 2800);
			if (d > 0) still = performance.now();
			deepest = Math.max(deepest, V.depth);
			if (snd) snd.murDepth(V.depth);
			if (!hushed && V.depth > 0.55) { hushed = true; if (snd) snd.murHush(); }
			if (V.depth >= 1) finish('reached');
			else if (deepest - V.depth > 0.2) finish('turned');
		};
		// staying where you are, long enough, is turning back too
		const check = setInterval(() => { if (performance.now() - still > 22000) finish('turned'); }, 500);
	});
	alive(g);
	showUI('');
	clearLines();
	if (R.buried === 'turned') {
		// the voices stop mid-word; what was surfacing sinks again, unread
		if (snd) snd.murStop(true);
		V.sink = performance.now();
		await wait(3600);
	} else {
		// the voices go quiet; what they said hangs still in the water
		if (snd) snd.murStop(false);
		V.still = performance.now();
		await wait(1800);
		await say('Touch the ones you heard growing up.', { hold: Infinity });
		V.choosing = true;
		await new Promise((res) => {
			const tm = setTimeout(res, 45000);
			const box = showUI('<button type="button" class="plain dw-done">that is all of them</button>');
			box.querySelector('.dw-done').addEventListener('click', () => { clearTimeout(tm); res(); }, { once: true });
		});
		alive(g);
		V.choosing = false;
		R.known = PHRASES.filter((ph) => ph.known).length;
		showUI('');
		clearLines();
		// the ones they did not claim sink; theirs stay, lit
		V.sorted = performance.now();
		await wait(2400);
		if (R.known) {
			await say(R.voice === 'silent' ? 'When you stayed silent just now, this is what you were standing on.'
				: R.voice === 'wrote' ? 'When you wrote the name instead of saying it, this was underneath.'
					: 'You said the name anyway, standing on all of this.', { hold: 4200 });
		} else {
			await say('Everyone stands on something.', { hold: 3600 });
		}
		await wait(2600);
		if (snd) snd.bell();
		V.ribbon = performance.now();
		await wait(2600);
		await say(R.known ? 'You were small when you first heard them.' : 'You were small once.');
		await wait(4200);
	}

	// -------- the light comes up --------
	V.phase = 'reveal';
	V.reveal = performance.now();
	// the breathing you heard all along: theirs
	if (snd) { snd.heart(0.07, 50); snd.breath(0.2); }
	await wait(5200);
	const notes = noteLines();
	notesBox.style.top = (revealBox().floorY + 18) + 'px';
	for (let i = 0; i < 3; i++) {
		V.pulse[i] = performance.now();
		await say(notes[i], { box: notesBox, hold: Infinity, size: 0.82, ink: 'rgba(226,206,168,0.88)' });
		await wait(900);
	}
	await wait(2600);
	clearLines(notesBox);
	await wait(2200);
	await say('I built these so carefully, so early, that I forgot they were built at all.', { box: notesBox, hold: Infinity, size: 0.9 });
	await wait(1800);
	await say('You met yours in the dark.', { box: notesBox, hold: Infinity, size: 0.9, ink: 'rgba(240,220,180,0.95)' });
	if (snd) snd.drone(false);
	await wait(1800);
	const box = showUI('<button type="button" class="dw-back">Back to the gallery</button>');
	box.querySelector('.dw-back').addEventListener('click', close, { once: true });
}

function writeName(finish) {
	const input = ui.querySelector('.dw-in');
	const leave = () => {
		const v = input.value.trim();
		if (!v) { finish('silent'); return; }
		input.blur();
		showUI('');
		clearLines();
		// the name, written once, and let go
		setTimeout(() => say(v, { size: 1.5, hold: 1400 }), 600);
		finish('wrote');
	};
	input.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') leave(); });
	ui.querySelector('.dw-leave').addEventListener('click', leave);
	setTimeout(() => { try { input.focus(); } catch (e) { /* fine */ } }, 50);
}

const TIMES = ['', 'once', 'twice', 'three times', 'four times'];
const NUM = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'all ten'];
function noteLines() {
	return [
		R.looks ? `You lit the candle ${TIMES[R.looks]}, just to be sure.` : 'You walked without light.',
		R.voice === 'spoke' ? 'You said their name out loud.' : R.voice === 'wrote' ? 'You wrote their name, but did not say it.' : 'You stayed silent.',
		R.buried === 'turned' ? 'You turned back before you could read them.'
			: R.known ? `You recognised ${NUM[R.known]} of the voices you grew up with.` : 'You read every one of them, and claimed none.'
	];
}

// ---------------------------------------------------------------
// drawing
// ---------------------------------------------------------------
function revealBox() {
	const portrait = H > W;
	const ph = Math.min(H * (portrait ? 0.4 : 0.5), (W * 0.8) * PH / PW);
	const pw = ph * PW / PH;
	const top = H * (portrait ? 0.07 : 0.05);
	return { x: (W - pw) / 2, y: top, w: pw, h: ph, floorY: top + ph };
}

function frame(now) {
	raf = requestAnimationFrame(frame);
	if (root.dataset.phase !== V.phase) root.dataset.phase = V.phase;
	const t = (now - V.t0) / 1000;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	ctx.globalCompositeOperation = 'source-over';
	ctx.globalAlpha = 1;
	ctx.fillStyle = '#000';
	ctx.fillRect(0, 0, W, H);

	V.glow += (V.glowTarget - V.glow) * 0.04;
	if (V.phase === 'voice' || V.glow > 0.003) drawGlow(t);
	if (V.phase === 'buried' || (V.phase === 'reveal' && now - V.reveal < 4000)) drawWater(now, t);
	if (V.eyesFrom) drawEyes(now);
	if (V.phase === 'walk' || V.candle > 0.01) drawCandle(now, t);
	if (now - V.glimpse < 1500) drawGlimpse(now);
	if (V.phase === 'reveal') drawReveal(now, t);
	drawGrain();
}

// eyes in the dark: a pair, low, at the edge, there and gone. Never while
// the candle is lit (they are only there when you cannot see)
function drawEyes(now) {
	if (!V.eyes) V.eyes = [];
	const lit = now - V.glimpse < 1700;
	if (!lit && now > V.nextEyes && now - V.eyesFrom > 1500 && V.eyes.length < 1) {
		const side = Math.random() < 0.5 ? -1 : 1;
		V.eyes.push({ at: now, life: 1600 + Math.random() * 1400, x: W / 2 + side * W * (0.28 + Math.random() * 0.17), y: H * (0.3 + Math.random() * 0.45), gap: 11 + Math.random() * 5, blink: 400 + Math.random() * 800 });
		V.nextEyes = now + (V.phase === 'voice' ? 9000 : 4200) + Math.random() * 5000;
	}
	V.eyes = V.eyes.filter((e) => now - e.at < e.life);
	if (lit) return;
	V.eyes.forEach((e) => {
		const u = (now - e.at) / e.life;
		let a = Math.sin(Math.PI * u) * 0.55;
		if (Math.abs(now - e.at - e.blink) < 90) a = 0;        // it blinks
		[-1, 1].forEach((k) => {
			const gx = e.x + k * e.gap / 2;
			const gr = ctx.createRadialGradient(gx, e.y, 0, gx, e.y, 5);
			gr.addColorStop(0, `rgba(255,210,140,${a})`); gr.addColorStop(0.4, `rgba(200,120,50,${a * 0.5})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
			ctx.fillStyle = gr;
			ctx.fillRect(gx - 6, e.y - 6, 12, 12);
		});
	});
}

// a faint grain over everything, like an old film of the dark
let grain = null;
function drawGrain() {
	if (!grain) {
		const c = document.createElement('canvas'); c.width = c.height = 128;
		const g = c.getContext('2d'), d = g.createImageData(128, 128);
		for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
		g.putImageData(d, 0, 0);
		grain = ctx.createPattern(c, 'repeat');
	}
	ctx.save();
	ctx.globalAlpha = 0.035;
	ctx.globalCompositeOperation = 'lighter';
	ctx.translate((Math.random() * 128) | 0, (Math.random() * 128) | 0);
	ctx.fillStyle = grain;
	ctx.fillRect(-128, -128, W + 256, H + 256);
	ctx.restore();
}

// the candle, bottom right; shorter for every look
function drawCandle(now, t) {
	if (V.phase !== 'walk') V.candle *= 0.95;
	const a = V.candle;
	const cx = W - 50, base = H - 26;
	const left = 1 - R.looks / MAX_LOOKS;
	const h = 8 + 40 * left;
	ctx.save();
	ctx.globalAlpha = a;
	// wax
	const wx = cx - 7;
	const wg = ctx.createLinearGradient(wx, 0, wx + 14, 0);
	wg.addColorStop(0, 'rgba(70,58,40,0.9)'); wg.addColorStop(0.5, 'rgba(120,102,74,0.9)'); wg.addColorStop(1, 'rgba(50,40,28,0.9)');
	ctx.fillStyle = wg;
	ctx.beginPath();
	ctx.moveTo(wx, base); ctx.lineTo(wx, base - h + 3);
	ctx.quadraticCurveTo(cx, base - h - 2, wx + 14, base - h + 3);
	ctx.lineTo(wx + 14, base); ctx.closePath(); ctx.fill();
	// drips, one more for every look
	ctx.fillStyle = 'rgba(130,110,80,0.8)';
	for (let i = 0; i < R.looks; i++) {
		const dx = wx + 2 + ((i * 5) % 11), dl = 6 + i * 3;
		ctx.beginPath(); ctx.ellipse(dx, base - h + 4 + dl / 2, 1.3, dl / 2, 0, 0, 7); ctx.fill();
	}
	if (R.looks < MAX_LOOKS) {
		const fy = base - h - 3;
		const fl = 1 + Math.sin(t * 9.3) * 0.06 + Math.sin(t * 5.1 + 1) * 0.05;
		const flare = Math.max(0, 1 - (now - V.glimpse) / 1400);
		const s = (1 + flare * 1.6) * fl;
		const halo = ctx.createRadialGradient(cx, fy - 6 * s, 0, cx, fy - 6 * s, 46 * s);
		halo.addColorStop(0, `rgba(255,190,110,${0.16 + flare * 0.25})`); halo.addColorStop(1, 'rgba(255,170,90,0)');
		ctx.fillStyle = halo; ctx.fillRect(cx - 60 * s, fy - 70 * s, 120 * s, 120 * s);
		const fg = ctx.createRadialGradient(cx, fy - 3 * s, 0.5, cx, fy - 5 * s, 9 * s);
		fg.addColorStop(0, 'rgba(255,248,225,0.95)'); fg.addColorStop(0.45, 'rgba(255,196,110,0.85)'); fg.addColorStop(1, 'rgba(230,110,40,0)');
		ctx.fillStyle = fg;
		ctx.beginPath();
		ctx.moveTo(cx, fy - 15 * s);
		ctx.quadraticCurveTo(cx + 5 * s, fy - 4 * s, cx, fy + 1);
		ctx.quadraticCurveTo(cx - 5 * s, fy - 4 * s, cx, fy - 15 * s);
		ctx.fill();
	} else {
		// burnt out: a thread of smoke
		ctx.strokeStyle = 'rgba(180,170,150,0.12)'; ctx.lineWidth = 1;
		ctx.beginPath();
		for (let i = 0; i < 30; i++) { const y = base - h - 2 - i * 2.2; const x = cx + Math.sin(t * 1.5 + i * 0.35) * (i * 0.25); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
		ctx.stroke();
	}
	ctx.restore();
}

// what the light shows: a guardian, right beside you, a little nearer each time
function drawGlimpse(now) {
	const im = picture();
	if (!im.complete || !im.naturalWidth) return;
	const u = (now - V.glimpse) / 1500;
	const a = Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.9;
	if (a <= 0) return;
	const sx = im.naturalWidth / PW, sy = im.naturalHeight / PH;
	const G = GLIMPSE;
	const near = 1 + R.looks * 0.12;
	const scale = Math.max(W / G.w, H / G.h) * near;
	const ex = G.eye[0] - G.x, ey = G.eye[1] - G.y;
	const dx = W * 0.5 - ex * scale, dy = H * 0.44 - ey * scale;
	ctx.save();
	ctx.globalAlpha = a;
	ctx.drawImage(im, G.x * sx, G.y * sy, G.w * sx, G.h * sy, dx, dy, G.w * scale, G.h * scale);
	// candlelight: warm near the eye, black everywhere else
	ctx.globalAlpha = 1;
	ctx.globalCompositeOperation = 'multiply';
	ctx.fillStyle = 'rgb(255,196,140)';
	ctx.fillRect(0, 0, W, H);
	ctx.globalCompositeOperation = 'source-over';
	const r = Math.max(W, H);
	const m = ctx.createRadialGradient(W * 0.5, H * 0.44, r * 0.04, W * 0.5, H * 0.44, r * 0.55);
	m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.55, 'rgba(0,0,0,0.75)'); m.addColorStop(1, 'rgba(0,0,0,1)');
	ctx.fillStyle = m;
	ctx.fillRect(0, 0, W, H);
	ctx.restore();
}

// the voice: warmth where it was heard
function drawGlow(t) {
	const g = V.glow;
	if (g < 0.003) return;
	const r = Math.min(W, H) * (0.25 + g * 0.5);
	const cy = H * 0.5;
	const gr = ctx.createRadialGradient(W / 2, cy, 0, W / 2, cy, r);
	gr.addColorStop(0, `rgba(255,196,120,${0.28 * g})`);
	gr.addColorStop(0.4, `rgba(200,120,60,${0.12 * g})`);
	gr.addColorStop(1, 'rgba(0,0,0,0)');
	ctx.fillStyle = gr;
	ctx.fillRect(0, 0, W, H);
}

// going down: a cold light under dark water, nearer as you go
function drawWater(now, t) {
	const fade = V.phase === 'reveal' ? Math.max(0, 1 - (now - V.reveal) / 4000) : 1;
	V.light += ((V.sink ? 0 : V.depth) - V.light) * 0.05;
	const d = V.light * fade;
	if (d > 0.002) {
		const cy = H * (1.15 - 0.55 * d);
		const r = Math.max(W, H) * (0.35 + 0.4 * d);
		const gr = ctx.createRadialGradient(W / 2, cy, 0, W / 2, cy, r);
		gr.addColorStop(0, `rgba(120,150,150,${0.22 * d})`);
		gr.addColorStop(0.35, `rgba(60,85,90,${0.12 * d})`);
		gr.addColorStop(1, 'rgba(0,0,0,0)');
		ctx.fillStyle = gr;
		ctx.fillRect(0, 0, W, H);
		// the surface moving over it
		ctx.save();
		ctx.globalAlpha = 0.08 * d;
		ctx.strokeStyle = 'rgb(200,220,215)';
		ctx.lineWidth = 1;
		for (let i = 0; i < 9; i++) {
			const y0 = H * (0.42 + i * 0.065);
			ctx.beginPath();
			for (let x = 0; x <= W; x += 12) {
				const y = y0 + Math.sin(x * 0.018 + t * 0.7 + i * 1.7) * 5 + Math.sin(x * 0.041 - t * 0.5 + i) * 2.5;
				x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
			}
			ctx.stroke();
		}
		ctx.restore();
	}
	drawPhrases(now, t, fade);
	// at the bottom: a red ribbon, the red of her headband
	if (V.ribbon > 0) {
		const u = (now - V.ribbon) / 1000;
		const a = smooth(u / 3) * fade;
		if (a > 0.003) {
			ctx.save();
			ctx.globalAlpha = a;
			const cx = W / 2, cy = H * 0.9 + Math.sin(u * 0.6) * 6;
			const L = Math.min(W, H) * 0.34;
			ctx.lineCap = 'round';
			for (let k = 0; k < 2; k++) {
				ctx.beginPath();
				for (let i = 0; i <= 40; i++) {
					const s = i / 40;
					const x = cx - L / 2 + s * L + Math.sin(u * 0.8 + s * 5 + k) * 6;
					const y = cy + Math.sin(u * 0.9 + s * 6.3 + k * 0.6) * L * 0.09 * (0.4 + s) + (k ? 2.5 : 0);
					i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
				}
				ctx.strokeStyle = k ? 'rgba(90,10,14,0.9)' : 'rgba(170,28,34,0.95)';
				ctx.lineWidth = k ? 3.2 : 2.6;
				ctx.shadowColor = 'rgba(200,40,40,0.5)'; ctx.shadowBlur = k ? 0 : 10;
				ctx.stroke();
			}
			ctx.restore();
		}
	}
}

// the voices' words, surfacing as you go down: blurred and moving at
// first, still and clear at the bottom
function drawPhrases(now, t, fade) {
	const n = PHRASES.length;
	const fs = Math.max(16, Math.min(22, W / 20));
	ctx.save();
	ctx.font = `italic ${fs}px 'Cormorant Garamond', Georgia, serif`;
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	const clear = V.still ? smooth((now - V.still) / 2000) : 0;
	PHRASES.forEach((ph, i) => {
		const thr = 0.08 + i * 0.075;
		let a = smooth((V.depth - thr) / 0.18) * fade;
		if (a <= 0.003) { ph.box = null; return; }
		const blur = 1 - Math.max(clear, smooth((V.depth - thr - 0.1) / 0.5));
		const col = i % 2 ? 0.62 : 0.38;
		let x = W * (col + (((i * 37) % 11) - 5) / 100);
		let y = H * (0.24 + (i / (n - 1)) * 0.58);
		// drifting while they surface
		x += Math.sin(t * 0.4 + i * 2.1) * 10 * blur;
		y += Math.sin(t * 0.55 + i) * 6 * blur;
		// sinking away: all of them (turned back) or the unclaimed
		const sinkAt = V.sink || (V.sorted && !ph.known ? V.sorted : 0);
		if (sinkAt) { const k = (now - sinkAt) / 1000; y += k * k * 22; a *= Math.max(0, 1 - k / 2.6); }
		if (a <= 0.003) { ph.box = null; return; }
		const w = ctx.measureText(ph.text).width;
		x = Math.max(w / 2 + 14, Math.min(W - w / 2 - 14, x));
		ph.box = [x - w / 2 - 12, y - fs, w + 24, fs * 2];
		const lit = ph.known ? 1 : 0;
		if (blur > 0.02) {
			// heard through water: doubled, wavering
			ctx.globalAlpha = a * 0.3 * blur;
			ctx.fillStyle = 'rgb(170,190,186)';
			ctx.fillText(ph.text, x + 3 * blur, y - 2 * blur);
			ctx.fillText(ph.text, x - 3 * blur, y + 2 * blur);
		}
		ctx.globalAlpha = a * (0.35 + 0.45 * (1 - blur) + 0.2 * lit);
		ctx.fillStyle = lit ? 'rgb(240,206,140)' : 'rgb(196,210,204)';
		ctx.shadowColor = lit ? 'rgba(255,190,110,0.7)' : 'rgba(0,0,0,0)';
		ctx.shadowBlur = lit ? 14 : 0;
		ctx.fillText(ph.text, x, y);
		ctx.shadowBlur = 0;
	});
	ctx.restore();
}
function touchPhrase(e) {
	if (!V.choosing) return;
	if (e.target && e.target.closest && e.target.closest('button, input')) return;
	const r = root.getBoundingClientRect();
	const x = e.clientX - r.left, y = e.clientY - r.top;
	const ph = PHRASES.find((q) => q.box && x >= q.box[0] && x <= q.box[0] + q.box[2] && y >= q.box[1] && y <= q.box[1] + q.box[3]);
	if (!ph) return;
	ph.known = !ph.known;
	if (snd && ph.known) snd.ping();
}

// the light comes up: the painting, and the guardians' shadows on the
// floor between it and you
let shadowCv = null;
function drawReveal(now, t) {
	const u = (now - V.reveal) / 1000;
	const B = revealBox();
	const lit = smooth((u - 0.5) / 4);
	const sh = smooth((u - 2.5) / 3.5);
	const im = picture();
	// the floor: light falling from the painting toward you
	if (lit > 0) {
		const fg = ctx.createRadialGradient(W / 2, B.floorY, 0, W / 2, B.floorY, Math.max(W, H - B.floorY) * 0.95);
		fg.addColorStop(0, `rgba(170,132,80,${0.7 * lit})`);
		fg.addColorStop(0.5, `rgba(90,68,40,${0.42 * lit})`);
		fg.addColorStop(1, 'rgba(0,0,0,0)');
		ctx.fillStyle = fg;
		ctx.fillRect(0, B.floorY, W, H - B.floorY);
		// a faint line where the wall meets the floor
		ctx.fillStyle = `rgba(150,120,80,${0.12 * lit})`;
		ctx.fillRect(0, B.floorY, W, 1);
	}
	// the shadows
	if (sh > 0) drawShadows(B, sh, now, t);
	// the painting, lit from the left
	if (lit > 0 && im.complete && im.naturalWidth) {
		ctx.save();
		ctx.globalAlpha = lit;
		ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
		ctx.drawImage(im, B.x, B.y, B.w, B.h);
		ctx.shadowColor = 'transparent';
		const lg = ctx.createLinearGradient(B.x, 0, B.x + B.w, 0);
		lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.55, 'rgba(0,0,0,0.12)'); lg.addColorStop(1, 'rgba(0,0,0,0.55)');
		ctx.fillStyle = lg;
		ctx.fillRect(B.x, B.y, B.w, B.h);
		ctx.restore();
		// light around it, from the left
		const wl = ctx.createRadialGradient(B.x - B.w * 0.2, B.y + B.h * 0.3, 0, B.x - B.w * 0.2, B.y + B.h * 0.3, B.w * 1.6);
		wl.addColorStop(0, `rgba(90,74,46,${0.1 * lit})`); wl.addColorStop(1, 'rgba(0,0,0,0)');
		ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = wl; ctx.fillRect(0, 0, W, B.floorY); ctx.restore();
	}
}

function drawShadows(B, a, now, t) {
	// drawn small, then enlarged: soft edges for nothing
	const k = 0.45;
	const sw = Math.max(2, Math.round(W * k)), shh = Math.max(2, Math.round(H * k));
	if (!shadowCv) shadowCv = document.createElement('canvas');
	if (shadowCv.width !== sw || shadowCv.height !== shh) { shadowCv.width = sw; shadowCv.height = shh; }
	const c = shadowCv.getContext('2d');
	c.setTransform(1, 0, 0, 1, 0, 0);
	c.clearRect(0, 0, sw, shh);
	c.setTransform(k, 0, 0, k, 0, 0);
	const floorH = H - B.floorY;
	// each guardian's shadow, from how it was met
	const looks = R.looks;
	const S = [
		{ poly: MIND, len: 0.45 + 0.14 * Math.min(looks, MAX_LOOKS), dark: 0.55 + 0.08 * looks, lean: -0.15, phase: 0 },
		{ poly: VOICE, len: R.voice === 'silent' ? 1.05 : R.voice === 'wrote' ? 0.75 : 0.4, dark: R.voice === 'silent' ? 0.85 : R.voice === 'wrote' ? 0.65 : 0.4, lean: R.voice === 'silent' ? -0.55 : 0.1, phase: 2.1 },
		{ poly: BURIED, len: R.buried === 'turned' ? 0.95 : 0.38 + 0.065 * R.known, dark: R.buried === 'turned' ? 0.85 : 0.38 + 0.05 * R.known, lean: R.buried === 'turned' ? 0.25 : 0.05 + 0.02 * R.known, phase: 4.2 }
	];
	S.forEach((s, i) => {
		const pulse = V.pulse[i] ? Math.max(0, 1 - Math.abs((now - V.pulse[i]) / 1000 - 1.2) / 1.6) : 0;
		const breathe = 1 + 0.018 * Math.sin(t * 1.05 + s.phase);
		let ymin = 1e9, ymax = -1e9;
		s.poly.forEach((p) => { ymin = Math.min(ymin, p[1]); ymax = Math.max(ymax, p[1]); });
		c.globalAlpha = Math.min(1, s.dark * (1 + pulse * 0.35));
		c.fillStyle = '#000';
		c.beginPath();
		s.poly.forEach((p, j) => {
			const uu = p[0] / PW;
			const v = (ymax - p[1]) / (ymax - ymin);       // 0 at its feet, 1 at its ears
			const px = B.x + uu * B.w;
			const reach = v * s.len * breathe;
			const y = B.floorY + reach * floorH * 0.98;
			// toward you, the shadow spreads and leans
			const x = px + (px - W / 2) * reach * 0.35 + s.lean * reach * W * 0.3;
			j ? c.lineTo(x, y) : c.moveTo(x, y);
		});
		c.closePath();
		c.fill();
	});
	ctx.save();
	ctx.globalAlpha = a;
	ctx.imageSmoothingEnabled = true;
	ctx.drawImage(shadowCv, 0, 0, sw, shh, 0, 0, W, H);
	ctx.restore();
}

// ---------------------------------------------------------------
// the way in, under the painting's story
// ---------------------------------------------------------------
const EYE_SVG = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/></svg>';
function button(p) {
	if (!p || p.slug !== SLUG) return null;
	style();
	warm(p);
	const b = el('button', 'dw-btn', EYE_SVG + '<span>Walk into the dark</span>');
	b.type = 'button';
	b.setAttribute('aria-label', 'Walk into the dark: about a minute, with sound, no pictures');
	b.addEventListener('pointerdown', (e) => e.stopPropagation());
	b.addEventListener('click', (e) => { e.stopPropagation(); openWalk({ fromTap: true }); });
	return b;
}

if (PREVIEW) window.__dw = { PHRASES, R };
module.exports = { SLUG, PREVIEW, button, open: openWalk, close, warm, get isOpen() { return open; } };
