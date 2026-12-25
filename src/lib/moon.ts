const SYNODIC_MONTH = 29.530588853;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

/** Mean lunar phase: accurate to within about half a day, plenty for a picture. */
export function getMoon(date = new Date()) {
	const days = (date.getTime() - KNOWN_NEW_MOON) / 86_400_000;
	const cycle = (((days / SYNODIC_MONTH) % 1) + 1) % 1; // 0 = new, 0.5 = full
	const angle = cycle * 2 * Math.PI;
	const lit = Math.round(((1 - Math.cos(angle)) / 2) * 100);
	let name = cycle < 0.5 ? 'wassende maan' : 'afnemende maan';
	if (lit <= 2) name = 'nieuwe maan';
	else if (lit >= 98) name = 'volle maan';
	else if (Math.abs(cycle - 0.25) < 0.02) name = 'eerste kwartier';
	else if (Math.abs(cycle - 0.75) < 0.02) name = 'laatste kwartier';
	return { angle, lit, name };
}
