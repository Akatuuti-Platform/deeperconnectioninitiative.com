// #WellnessWednesday: a Conversation Clinic every Wednesday, 5:30 to 8:00 PM.
// Play & Connect runs every Wednesday except the last of the month, which is
// Learn & Connect. Dates are generated rather than hardcoded so the schedule
// never goes stale.

import { dciConfig } from '$lib/config/site';

export const CLINIC_START = '5:30 PM';
export const CLINIC_END = '8:00 PM';
export const CLINIC_TIME = `${CLINIC_START} to ${CLINIC_END}`;
export const CLINIC_PRICE_UGX = 20_000;

/** Connection House opens in January 2027; clinics before then stay at the current venue. */
const CONNECTION_HOUSE_OPENS = Date.UTC(2027, 0, 1);
export const CONNECTION_HOUSE_VENUE = 'Connection House, Kampala';
const CURRENT_VENUE = 'Yujo Izakaya Restaurant, Kampala';

/** How far ahead a seat can be booked. */
const BOOKING_WINDOW_WEEKS = 53;

export type ClinicFormat = 'Play & Connect' | 'Learn & Connect';
export type WeekLabel = '1st' | '2nd' | '3rd' | '4th' | 'Last';

/** Learn & Connect topics for 2027, by month (0 = January). */
export const TOPICS_2027: Record<number, string> = {
	0: 'Money and Mind',
	1: 'Work and Mind',
	2: 'Family Matters',
	3: 'Money and Mind',
	4: 'Work and Mind',
	5: 'Family Matters',
	6: 'Money and Mind',
	7: 'Work and Mind',
	8: 'Family Matters',
	9: 'Mental Health Day',
	10: "Men's mental health",
	11: 'Family Matters'
};

export type Clinic = {
	/** ISO day (YYYY-MM-DD), used as the booking and check-in key. */
	iso: string;
	format: ClinicFormat;
	topic: string | null;
	venue: string;
	week: WeekLabel;
};

/** Every Wednesday in the given month. Month is 0-indexed, matching Date. */
export function wednesdaysInMonth(year: number, month: number): Date[] {
	const first = new Date(Date.UTC(year, month, 1));
	const offset = (3 - first.getUTCDay() + 7) % 7;
	const dates: Date[] = [];
	for (let day = 1 + offset; ; day += 7) {
		const d = new Date(Date.UTC(year, month, day));
		if (d.getUTCMonth() !== month) break;
		dates.push(d);
	}
	return dates;
}

/** Last Wednesday of the given month. */
export function lastWednesday(year: number, month: number): Date {
	const all = wednesdaysInMonth(year, month);
	return all[all.length - 1];
}

/** Last Saturday of the given month: Share & Connect outreach. */
export function lastSaturday(year: number, month: number): Date {
	const date = new Date(Date.UTC(year, month + 1, 0));
	const offset = (date.getUTCDay() - 6 + 7) % 7;
	date.setUTCDate(date.getUTCDate() - offset);
	return date;
}

export function clinicFor(date: Date): Clinic {
	const year = date.getUTCFullYear();
	const month = date.getUTCMonth();
	const all = wednesdaysInMonth(year, month);
	const index = all.findIndex((d) => d.getTime() === date.getTime());
	const isLast = index === all.length - 1;
	const format: ClinicFormat = isLast ? 'Learn & Connect' : 'Play & Connect';
	const week: WeekLabel = isLast ? 'Last' : (['1st', '2nd', '3rd', '4th'] as const)[index];
	return {
		iso: clinicKey(date),
		format,
		topic: format === 'Learn & Connect' && year === 2027 ? TOPICS_2027[month] : null,
		venue: date.getTime() >= CONNECTION_HOUSE_OPENS ? CONNECTION_HOUSE_VENUE : CURRENT_VENUE,
		week
	};
}

function startOfDay(from: Date): number {
	return Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate());
}

/** The next `count` Wednesdays, starting today if today is a Wednesday. */
export function upcomingClinicDates(count = 4, from: Date = new Date()): Date[] {
	const today = new Date(startOfDay(from));
	const offset = (3 - today.getUTCDay() + 7) % 7;
	const dates: Date[] = [];
	for (let i = 0; i < count; i++) {
		dates.push(new Date(today.getTime() + (offset + i * 7) * 86_400_000));
	}
	return dates;
}

export function upcomingClinics(count = 4, from: Date = new Date()): Clinic[] {
	return upcomingClinicDates(count, from).map(clinicFor);
}

/**
 * The next clinic, as shown in the header and on the Wednesday card. A
 * manual override in site config wins over the schedule.
 */
export function nextClinic(from: Date = new Date()): Clinic {
	const scheduled = upcomingClinics(1, from)[0];
	const o = dciConfig.nextClinic;
	if (!o.date && !o.format && !o.topic) return scheduled;
	const base = o.date && /^\d{4}-\d{2}-\d{2}$/.test(o.date) ? clinicFor(new Date(o.date)) : scheduled;
	return {
		...base,
		format: (o.format as ClinicFormat) || base.format,
		topic: o.topic || base.topic
	};
}

/** True only for a date that is a scheduled clinic within the booking window,
 *  used to validate the ?date= parameter before it reaches the payment provider. */
export function isClinicDate(iso: string, from: Date = new Date()): boolean {
	return upcomingClinicDates(BOOKING_WINDOW_WEEKS, from).some((d) => clinicKey(d) === iso);
}

export function formatClinicDate(date: Date): string {
	return date.toLocaleDateString('en-GB', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
}

export function formatClinicDateShort(date: Date): string {
	return date.toLocaleDateString('en-GB', {
		weekday: 'short',
		day: 'numeric',
		month: 'short',
		timeZone: 'UTC'
	});
}

/** ISO day (YYYY-MM-DD), used as the booking and check-in key. */
export function clinicKey(date: Date): string {
	return date.toISOString().slice(0, 10);
}

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Endowment Fund Luncheons in January, April and July; the Mental Health Gala in October. */
export const EVENTS: Record<number, string> = {
	0: 'Endowment Fund Luncheon',
	3: 'Endowment Fund Luncheon',
	6: 'Endowment Fund Luncheon',
	9: 'Mental Health Gala'
};

export type CalendarMonth = {
	month: number;
	label: string;
	/** Wednesdays in the 1st, 2nd, 3rd, 4th and Last rows. The 4th is null in months with four Wednesdays. */
	rows: Record<WeekLabel, Clinic | null>;
	topic: string | null;
	shareAndConnect: string;
	event: string | null;
};

/** The 52-Wednesday calendar for a year, laid out as in the partner guides. */
export function calendarYear(year: number): CalendarMonth[] {
	return MONTHS.map((label, month) => {
		const all = wednesdaysInMonth(year, month).map(clinicFor);
		const rows: Record<WeekLabel, Clinic | null> = { '1st': null, '2nd': null, '3rd': null, '4th': null, Last: null };
		for (const c of all) rows[c.week] = c;
		return {
			month,
			label,
			rows,
			topic: year === 2027 ? TOPICS_2027[month] : null,
			shareAndConnect: clinicKey(lastSaturday(year, month)),
			event: EVENTS[month] ?? null
		};
	});
}
