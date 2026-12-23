'use strict';

/*
 * THE BLINK
 * ---------
 * Between the gallery and her room ("The Hardest Gift I Gave") the visitor
 * blinks: the lids close on the painting and open in the room, and the same
 * way home. The two are separate pages, so the lids also cover the moment in
 * which one page makes way for the other: the next page starts with its eyes
 * shut and opens them when its picture is ready.
 *
 *   go(url, tag)        close, leave a word for the next page, and go there
 *   cameFrom(tag)       did the visitor get here by a blink with this tag?
 *   shut(z), open()     start with closed eyes; open them (with the small
 *                       flutter of eyes getting used to the light)
 */

const KEY = 'blink';
const DARK = '#020101';
const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
let eyes = null;

function make(z) {
	if (eyes) return eyes;
	const box = document.createElement('div');
	box.setAttribute('aria-hidden', 'true');
	box.style.cssText = 'position:fixed;inset:0;z-index:' + z + ';overflow:hidden;pointer-events:none;visibility:hidden';
	const lid = (up) => {
		const d = document.createElement('div');
		d.style.cssText = 'position:absolute;left:-16%;right:-16%;height:62%;' + (up ? 'top:-5%' : 'bottom:-5%') + ';background:' + DARK +
			';border-radius:' + (up ? '0 0 50% 50% / 0 0 40% 40%' : '50% 50% 0 0 / 40% 40% 0 0') + ';box-shadow:0 0 46px 34px ' + DARK + ';will-change:transform;transform:translateY(' + (up ? -125 : 125) + '%)';
		box.appendChild(d);
		return d;
	};
	const top = lid(true), bottom = lid(false);
	// (behind the lids it is wholly dark: no light in the corners of the eye)
	const dark = document.createElement('div');
	dark.style.cssText = 'position:absolute;inset:0;background:' + DARK + ';opacity:0';
	box.appendChild(dark);
	document.body.appendChild(box);
	eyes = { box, top, bottom, dark };
	return eyes;
}

// how open the eyes are, in steps: [when (0..1), how open (0..1), the easing on to the next]
function play(steps, ms) {
	const e = eyes, last = steps[steps.length - 1];
	const rest = (o) => {
		e.top.style.transform = 'translateY(' + (-125 * o) + '%)';
		e.bottom.style.transform = 'translateY(' + (125 * o) + '%)';
		e.dark.style.opacity = o < 0.02 ? 1 : 0;
		e.box.style.visibility = o > 0.98 ? 'hidden' : 'visible';
	};
	e.box.style.visibility = 'visible';
	if (!e.top.animate) { rest(last[1]); return Promise.resolve(); }
	const soft = calm();
	const o = { duration: soft ? 500 : ms, fill: 'both' };
	const run = soft
		? [e.dark.animate([{ opacity: 1 - steps[0][1] }, { opacity: 1 - last[1] }], o)]
		: [
			e.top.animate(steps.map((s) => ({ offset: s[0], transform: 'translateY(' + (-125 * s[1]) + '%)', easing: s[2] || 'linear' })), o),
			e.bottom.animate(steps.map((s) => ({ offset: s[0], transform: 'translateY(' + (125 * s[1]) + '%)', easing: s[2] || 'linear' })), o),
			e.dark.animate(last[1] < 0.5 ? [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1, offset: 1 }] : [{ opacity: 1, offset: 0 }, { opacity: 0, offset: 0.1 }, { opacity: 0, offset: 1 }], o)
		];
	if (soft) { e.top.style.transform = 'translateY(-125%)'; e.bottom.style.transform = 'translateY(125%)'; }
	// (a timer as well: a page that is being left may never hear the end of its animation)
	return new Promise((ok) => {
		let done = false;
		const end = () => { if (done) return; done = true; rest(last[1]); run.forEach((a) => a.cancel()); ok(); };
		run[0].onfinish = end;
		setTimeout(end, o.duration + 260);
	});
}

function shut(z) {
	make(z === undefined ? 2147483000 : z);
	eyes.top.style.transform = eyes.bottom.style.transform = 'translateY(0%)';
	eyes.dark.style.opacity = 1;
	eyes.box.style.visibility = 'visible';
}
function close() {
	make(2147483000).box.style.zIndex = 2147483000;   // (over everything, also where the page began with its eyes shut behind its title)
	return play([[0, 1, 'cubic-bezier(.5,0,.75,.6)'], [1, 0]], 420);
}
function open() {
	if (!eyes) return Promise.resolve();
	return play([[0, 0, 'cubic-bezier(.3,0,.4,1)'], [0.24, 0.20, 'cubic-bezier(.5,0,.5,1)'], [0.40, 0.03, 'cubic-bezier(.35,0,.2,1)'], [1, 1]], 1350);
}

let word = null;
function cameFrom(tag) {
	if (word === null) {
		try { word = sessionStorage.getItem(KEY) || ''; sessionStorage.removeItem(KEY); } catch (e) { word = ''; }
	}
	return word === tag;
}

let going = false;
/** back: the page the visitor came from is just behind; going back to it finds it as it was left, already loaded */
function go(url, tag, back) {
	if (going) return;
	going = true;
	close().then(() => {
		try { sessionStorage.setItem(KEY, tag); } catch (e) { /* they simply open on the first page */ }
		if (!back) { location.href = url; return; }
		const t = setTimeout(() => { location.href = url; }, 3000);
		window.addEventListener('pagehide', () => clearTimeout(t));
		history.back();
	});
}

// the browser kept this page and shows it again as it was: with its eyes shut
window.addEventListener('pageshow', (e) => {
	if (!e.persisted) return;
	going = false;
	word = null; cameFrom('');
	setTimeout(open, 180);
});

module.exports = { go, shut, open, close, cameFrom };
