'use strict';

/*
 * THE QUESTION BEFORE HER ROOM
 * ----------------------------
 * "What is the hardest gift you have ever given?" Asked of everyone who goes
 * into her room ("The Hardest Gift I Gave"): over the gallery when they come
 * by the painting (conservatory.js), and on the black first screen of the
 * room, while it loads, when they come by its own address (room.js). They may
 * answer or pass it by; either way they go in. An answer is left for Muzammil
 * alone (functions/api/gifts.js).
 */

const KEY = 'gift-asked';
const asked = () => { try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; } };
let left = false;   // (they have answered: not asked twice)

const FEATHER = '<svg aria-hidden="true" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4C12 4 6 9 5 19"/><path d="M20 4c0 7-5 12-12 13"/><path d="M5 19l-2 2"/></svg>';
const CSS = `
.gift-ask {
	position: fixed; inset: 0; z-index: 420; display: flex; align-items: center; justify-content: center; overflow: auto;
	background: rgba(6,3,4,.55); color: #f4ecdf; opacity: 0; transition: opacity .6s ease;
	font-family: 'Cormorant Garamond', Georgia, serif; backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.gift-ask.on { opacity: 1; }
.gift-card {
	position: relative; box-sizing: border-box; width: min(524px, 94vw); margin: auto; padding: 34px 30px 24px; text-align: center;
	background: rgba(24,10,12,.82); border: 1px solid rgba(190,40,60,.45); border-radius: 4px; box-shadow: 0 30px 80px rgba(0,0,0,.6);
}
.gift-k { display: block; margin-bottom: 18px; font: 500 11px/1.4 Georgia, serif; letter-spacing: .26em; text-transform: uppercase; color: #d98a96; }
.gift-q { margin: 0 0 22px; font-size: 23px; line-height: 1.4; font-style: italic; }
.gift-form { display: flex; flex-direction: column; align-items: center; margin: 0; }
.gift-in {
	box-sizing: border-box; width: 100%; padding: 12px 14px; resize: none; text-align: center; font: 18px/1.4 Georgia, serif;
	background: rgba(0,0,0,.35); color: #f4ecdf; border: 1px solid rgba(244,236,223,.3); border-radius: 3px;
}
.gift-in:focus { outline: none; border-color: #d9475d; }
.gift-in::placeholder { color: rgba(244,236,223,.42); font-style: italic; }
.gift-n { margin: 10px 0 20px; font-size: 15.5px; line-height: 1.35; font-style: italic; opacity: .75; text-wrap: balance; }
.gift-send {
	height: 48px; padding: 0 26px; display: inline-flex; align-items: center; gap: 10px; border-radius: 999px; cursor: pointer;
	border: 1px solid rgba(190,40,60,.75); background: rgba(140,15,35,.35); color: #f4ecdf; font: 500 12px/1 Georgia, serif; letter-spacing: .18em; text-transform: uppercase;
}
.gift-send:hover { background: rgba(170,20,45,.55); }
.gift-send:disabled { opacity: .4; cursor: default; }
.gift-skip { margin-top: 12px; min-height: 44px; padding: 0 16px; background: none; border: 0; color: #f4ecdf; opacity: .8; cursor: pointer; font: italic 500 18px/1 'Cormorant Garamond', Georgia, serif; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(244,236,223,.35); }
.gift-skip:hover, .gift-skip:focus-visible { opacity: 1; }
.gift-thanks { margin: 26px 0; }
.gift-x { position: absolute; top: 8px; right: 10px; width: 34px; height: 34px; background: none; border: 0; color: rgba(244,236,223,.6); font-size: 22px; cursor: pointer; }
.gift-x:hover { color: #f4ecdf; }
/* on the room's own black first screen: no card, her title's letters */
.gift-ask.bare { z-index: 7; background: #020101; backdrop-filter: none; -webkit-backdrop-filter: none; font-family: Marcellus, Georgia, serif; }
.bare .gift-card { background: none; border: 0; box-shadow: none; }
.bare .gift-k { color: #e9cf9a; opacity: .85; }
.bare .gift-q { color: #f6ead0; font-size: clamp(25px, 3.2vw, 36px); line-height: 1.3; font-style: normal; }
.bare .gift-in:focus { border-color: #e2c590; }
.bare .gift-n { font: italic 14.5px/1.45 Georgia, serif; }
.bare .gift-send { border-color: rgba(226,197,144,.6); background: rgba(226,197,144,.10); }
.bare .gift-send:hover { background: rgba(226,197,144,.2); }
.bare .gift-skip { font: 17px/1 Marcellus, Georgia, serif; }
`;

/** o.api: where answers go; o.bare: on the black screen; o.close: they may also close it and stay;
    o.touched(): called within their tap (sound may begin only from one); o.done(): in they go */
function ask(o) {
	if (left) { o.done(); return; }
	if (document.querySelector('.gift-ask')) return;
	if (!document.getElementById('gift-css')) { const st = document.createElement('style'); st.id = 'gift-css'; st.textContent = CSS; document.head.appendChild(st); }
	const wrap = document.createElement('div');
	wrap.className = 'gift-ask' + (o.bare ? ' bare' : '');
	wrap.setAttribute('role', 'dialog');
	wrap.setAttribute('aria-modal', 'true');
	wrap.setAttribute('aria-labelledby', 'gift-q');
	wrap.innerHTML = `<div class="gift-card">
		${o.close ? '<button type="button" class="gift-x" aria-label="Close, and stay in the gallery">×</button>' : ''}
		<span class="gift-k">Before you borrow her eyes</span>
		<p class="gift-q" id="gift-q">What is the hardest gift<br>you have ever given?</p>
		<form class="gift-form" autocomplete="off">
			<textarea class="gift-in" rows="3" maxlength="600" aria-labelledby="gift-q" aria-describedby="gift-n" placeholder="One word is enough"></textarea>
			<p class="gift-n" id="gift-n">Only if your heart allows it. The hardest gifts are given quietly, and yours will carry no name.</p>
			<button type="submit" class="gift-send" disabled>${FEATHER}<span>Leave it here</span></button>
			<button type="button" class="gift-skip">Enter without answering</button>
		</form>
	</div>`;
	document.body.appendChild(wrap);
	document.body.classList.add('cons-asking');
	requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('on')));
	const $ = (q) => wrap.querySelector(q), input = $('.gift-in'), send = $('.gift-send');
	const close = () => {
		wrap.classList.remove('on');
		wrap.style.pointerEvents = 'none';
		document.body.classList.remove('cons-asking');
		setTimeout(() => wrap.remove(), 600);
		window.removeEventListener('keydown', onKey, true);
	};
	const onKey = (e) => {
		e.stopPropagation();
		if (e.key === 'Escape' && o.close) close();
		if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && e.target === input && !send.disabled) $('form').requestSubmit();
	};
	window.addEventListener('keydown', onKey, true);
	['pointerdown', 'pointerup', 'wheel', 'touchstart', 'touchmove', 'touchend', 'click'].forEach((t) => wrap.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
	if (o.close) $('.gift-x').addEventListener('click', close);
	input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
	// (on a phone the keyboard would jump up over the question: they tap when they are ready)
	if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) setTimeout(() => input.focus(), 350);
	const goIn = () => {
		try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* asked again another time, then */ }
		o.done();
		if (o.bare) close(); else setTimeout(close, 700);
	};
	$('.gift-skip').addEventListener('click', () => { if (o.touched) o.touched(); goIn(); });
	$('form').addEventListener('submit', (e) => {
		e.preventDefault();
		const a = input.value.trim();
		if (!a || left) return;
		left = true;
		if (o.touched) o.touched();
		// (whether or not it could be kept, the room is open to them)
		try { fetch(o.api, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ a }) }).catch(() => { /* never mind */ }); } catch (err) { /* never mind */ }
		$('.gift-card').innerHTML = '<p class="gift-q gift-thanks" role="status">Thank you.<br>It will be kept gently.</p>';
		setTimeout(goIn, 2200);
	});
}

module.exports = { ask, asked };
