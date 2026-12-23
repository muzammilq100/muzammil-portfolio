// All sound: the recorded ones (snd/), the song on the gramophone, and the robin's
// alarm calls, which are made here.
const FILES = ['fire', 'yawn', 'drawer', 'steps', 'birds', 'tea', 'cage', 'sit', 'paper', 'rub', 'sob', 'burn', 'tap', 'winopen', 'wings', 'wind', 'quill'];
const LOOPS = ['fire', 'cage', 'birds', 'tea'];
export const audio = { ctx: null, buf: {}, loops: {}, started: false, muted: false };
let song = null, songGain = null, songTone = null, crackle = null, songT0 = 0, songFrom = 0;
// song.mp3 begins at 0:50 of the recording and runs to its end
const SONG_LEN = 168.6;
export function unlock() {
	if (audio.started) { if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume(); return; }
	audio.started = true; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
	const c = audio.ctx = new AC(); audio.master = c.createGain(); audio.master.gain.value = audio.muted ? 0 : .9; audio.master.connect(c.destination);
	const get = (f) => fetch('./snd/' + f).then((r) => r.arrayBuffer()).then((b) => c.decodeAudioData(b));
	// the song first (it is the first thing heard), then the rest one after another
	const rest = async () => { for (const f of FILES) { try { audio.buf[f] = await get(f + '.mp3'); if (LOOPS.includes(f)) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = audio.buf[f]; s.loop = true; g.gain.value = 0; s.connect(g).connect(audio.master); s.start(); audio.loops[f] = g; } } catch (e) {} } for (let i = 1; i < 5; i++) try { audio.buf['knock' + i] = await get('knock' + i + '.wav'); } catch (e) {} };
	// (kept as one channel at 24 kHz, as an old record sounds: a fifth of the memory of the full recording)
	const low = (b) => { try { const o = new OfflineAudioContext(1, 1, 24000); return new Promise((ok, no) => { const p = o.decodeAudioData(b.slice(0), ok, no); p && p.catch && p.catch(() => {}); }).catch(() => c.decodeAudioData(b)); } catch (e) { return c.decodeAudioData(b); } };
	fetch('./snd/song.mp3').then((r) => r.arrayBuffer()).then(low).then((b) => { audio.buf.song = b; if (audio.wantSong) playSong(); }).catch(() => {}).then(rest);
	songTone = c.createBiquadFilter(); songTone.type = 'lowpass'; songTone.frequency.value = 6500; songGain = c.createGain(); songGain.gain.value = 0;
	const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 150; hp.connect(songTone).connect(songGain).connect(audio.master); audio.songIn = hp;
	// the needle: a soft hiss with small irregular ticks
	const n = c.sampleRate * 5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l = l * .93 + (Math.random() * 2 - 1) * .07; d[i] = l * .05; if (Math.random() < 14 / c.sampleRate) { const a = .04 + Math.random() * Math.random() * .3, k = 10 + Math.random() * 40; for (let j = 0; j < k && i + j < n; j++) d[i + j] += a * (Math.random() * 2 - 1) * (1 - j / k); } }
	const s = c.createBufferSource(); s.buffer = b; s.loop = true; crackle = c.createGain(); crackle.gain.value = .22; s.connect(crackle).connect(hp); s.start();
}
/** she closes her eyes and leaves: everything dies away */
export function hush() { if (audio.master) audio.master.gain.setTargetAtTime(0, audio.ctx.currentTime, .12); }
export function mute(m) { audio.muted = m; if (audio.master) audio.master.gain.value = m ? 0 : .9; }
/** the needle goes down: from = seconds into song.mp3 (0 is 0:50 of the recording, 10 is 1:00) */
export function startSong(from = 0) { stopSong(); audio.wantSong = true; songFrom = from; songT0 = performance.now(); playSong(); }
function playSong() { const c = audio.ctx; if (!c || !audio.buf.song || song) return; songT0 = performance.now(); song = c.createBufferSource(); song.buffer = audio.buf.song; song.loop = true; song.loopStart = songFrom; song.loopEnd = Math.min(SONG_LEN, song.buffer.duration); song.connect(audio.songIn); song.start(0, songFrom); }
export function stopSong() { audio.wantSong = false; if (song) { try { song.stop(); } catch (e) {} song = null; } }
export const songCue = () => songFrom;
// where each beat of the song falls (hundredths of a second between them), so that a hand can keep time with it
const BEATS = '30,70,65,70,65,67,67,65,68,65,67,65,67,68,65,67,65,65,67,65,68,65,69,68,67,65,70,65,65,65,69,63,67,68,67,65,67,68,67,72,67,65,70,65,65,68,69,70,65,67,68,65,67,65,70,65,69,65,70,65,67,68,67,67,70,65,70,67,67,65,70,63,69,65,70,65,67,68,69,65,70,67,68,67,67,70,67,65,70,67,70,67,68,65,62,63,65,65,65,63,63,65,65,65,69,68,62,68,67,67,68,69,68,69,70,67,70,67,68,65,69,70,67,70,67,70,70,67,70,67,67,65,68,67,67,65,68,67,65,63,67,65,65,65,67,72,68,67,70,67,70,69,70,70,69,68,69,68,69,65,68,69,68,67,65,70,67,67,70,67,65,68,67,70,67,67,68,67,67,66,67,67,68,67,67,70,70,62,70,63,65,65,65,62,65,63,67,68,67,67,68,67,67,68,67,67,68,67,67,70,67,68,69,65,70,67,68,67,67,68,67,67,68,67,67,70,70,67,70,69,68,65,67,70,72,67,70,67,70,67,70,69,72,70,74,70,79,77,69'.split(',').reduce((a, d) => (a.push((a.length ? a[a.length - 1] : 0) + d / 100), a), []);
/** the song counted in beats: 12.5 is half way from the 12th beat to the 13th */
export function songBeat() {
	let t = (performance.now() - songT0) / 1000; const L = SONG_LEN - songFrom; t = songFrom + ((t % L) + L) % L;
	let k = BEATS.findIndex((b) => b > t); if (k < 0) k = BEATS.length - 1; const a = k ? BEATS[k - 1] : 0; return k - 1 + (t - a) / Math.max(.05, BEATS[k] - a);
}
export function songLevel(v, tone = 6500) { if (!songGain) return; const t = audio.ctx.currentTime; songGain.gain.setTargetAtTime(v, t, .7); songTone.frequency.setTargetAtTime(tone, t, .6); }
export const songOn = () => !!song || !!audio.wantSong;
export function play(name, vol = .5, len, rate = 1) {
	const c = audio.ctx, b = audio.buf[name]; if (!c || !b) return; const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime; s.buffer = b; s.playbackRate.value = rate; g.gain.setValueAtTime(vol, t);
	if (len) { g.gain.setValueAtTime(vol, t + Math.max(0, len - .5)); g.gain.linearRampToValueAtTime(0, t + len); } s.connect(g).connect(audio.master); s.start(); if (len) s.stop(t + len + .05);
}
export function loop(name, vol, tc = .6) { if (audio.loops[name]) audio.loops[name].gain.setTargetAtTime(vol, audio.ctx.currentTime, tc); }
/** a robin that is uneasy: short sharp 'tic's, or a thin falling 'seep' */
export function chirp(kind = 'tic', vol = .12) {
	const c = audio.ctx; if (!c) return; let t = c.currentTime + .01; const n = kind === 'tic' ? 2 + (Math.random() * 4 | 0) : 1;
	for (let i = 0; i < n; i++) { const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), f = (kind === 'tic' ? 4300 : 6800) * (.94 + Math.random() * .12), L = kind === 'tic' ? .034 : .26; o.type = 'sine'; o2.type = 'triangle';
		o.frequency.setValueAtTime(f * 1.35, t); o.frequency.exponentialRampToValueAtTime(f * .8, t + L); o2.frequency.setValueAtTime(f * .675, t); o2.frequency.exponentialRampToValueAtTime(f * .4, t + L); const g2 = c.createGain(); g2.gain.value = kind === 'tic' ? .35 : .05;
		g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * (.7 + Math.random() * .5), t + .004); g.gain.exponentialRampToValueAtTime(.0005, t + L); o.connect(g); o2.connect(g2).connect(g); g.connect(audio.master); o.start(t); o2.start(t); o.stop(t + L + .02); o2.stop(t + L + .02); t += L + .045 + Math.random() * .06; }
}
