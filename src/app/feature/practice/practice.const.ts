import { Rank } from '@wawjs/edu-practice';

/** A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Beginner', nameUa: 'Новачок', from: 0 },
	{ name: 'Traveler', nameUa: 'Мандрівник', from: 1100 },
	{ name: 'Pathfinder', nameUa: 'Слідопит', from: 1250 },
	{ name: 'Navigator', nameUa: 'Штурман', from: 1450 },
	{ name: 'Explorer', nameUa: 'Дослідник', from: 1650 },
	{ name: 'Geographer', nameUa: 'Географ', from: 1850 },
];
