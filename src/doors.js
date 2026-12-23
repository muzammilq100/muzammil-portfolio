'use strict';

/*
 * THE DOORS
 * ---------
 * The paintings with a room of their own have an address of their own too:
 *
 *   /the-hardest-gift-i-gave            her room (a page of its own)
 *   /a-private-eulogy                   the red room
 *   /love-me-like-i-am-already-dead     the Conservatory of Unsaid Things
 *
 * scripts/build.js makes a small page for each (<slug>.html, with its own
 * title and link picture). The first is her room itself. The other two rooms
 * are part of the gallery, so their pages are the gallery with a dark door in
 * front: the painting's title, and "Step in" once everything is there (that
 * tap also lets the room's sound begin). Behind it the visitor is already
 * before the painting, and goes in the way anyone in the gallery does; the
 * conservatory still asks its question.
 */

const DOORS = [
	{ slug: 'the-hardest-gift-i-gave', title: 'The Hardest Gift I Gave', line: 'Borrow her eyes for a while.', page: 'rooms/hardest-gift/' },
	{ slug: 'a-private-eulogy', title: 'A Private Eulogy', line: 'Step through the door of her thoughts.' },
	{ slug: 'love-me-like-i-am-already-dead', title: 'Love me like I am Already Dead', line: 'The Conservatory of Unsaid Things.' }
];

// the address bar follows the visitor into a room and out again, so the
// address can be copied and shared ('' is the gallery's own)
let home = null;
function address(slug) {
	const d = DOORS.find((x) => x.slug === slug);
	if (home === null) home = document.documentElement.dataset.door ? 'Muzammil · Oil Paintings · A Virtual Gallery' : document.title;
	try { history.replaceState(history.state, '', (d ? d.slug : './') + location.search); } catch (e) { /* it stays as it was */ }
	document.title = d ? d.title + ' · Muzammil' : home;
}

/** a visitor who came by a room's own address: wait until all is there, then let them in.
    before(slug): put them before the painting; find(slug): the painting, once it has loaded; go(p): in */
function open(o) {
	const slug = document.documentElement.dataset.door, el = document.getElementById('door');
	if (!slug || !el) return;
	const step = el.querySelector('button');
	['pointerdown', 'pointerup', 'wheel', 'touchstart', 'touchmove', 'touchend', 'click', 'keydown'].forEach((t) => el.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
	o.before(slug);
	const t0 = performance.now();
	const look = () => {
		const p = o.find(slug);
		if (!p) {
			// (it never came: the gallery, then, rather than a door that does not open)
			if (performance.now() - t0 > 25000) { el.remove(); address(''); return; }
			setTimeout(look, 150);
			return;
		}
		o.warm(p);
		el.classList.add('ready');
		step.disabled = false;
		step.addEventListener('click', () => {
			step.disabled = true;
			el.classList.add('open');
			setTimeout(() => el.remove(), 1300);
			address('');   // (they are in the gallery now; the address is the room's again once they are in it)
			o.go(p);
		}, { once: true });
	};
	o.whenReady(look);
}

module.exports = { DOORS, address, open };
