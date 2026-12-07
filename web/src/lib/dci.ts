// Shared DCI content for the Phase 1 site: the glossary, Connection Miles,
// the four doors, proof points, Mood Tracker colours and Card of the day.
// One set of facts, used everywhere.

export const WELLBEING_LINE = 'Our tools support wellbeing and are not a substitute for treatment.';

/** Display prices. The amount charged always comes from lib/server/flutterwave.ts. */
export const PRICES = {
	moodTracker: { ugx: 31_000, usd: 7.75 },
	cardGame: { ugx: 69_000 },
	journal: { ugx: 100_000 },
	toolkit: { ugx: 200_000, usd: 50 },
	scholarship: { ugx: 500_000, usd: 125 },
	angelKit: { ugx: 119_000 },
	championDeposit: { ugx: 150_000, balance: 350_000 },
	certFoundation: { ugx: 500_000, usd: 125 },
	certAdvanced: { ugx: 1_500_000 },
	certMaster: { ugx: 3_000_000 },
	clinicSeat: { ugx: 20_000 }
};

export const ugx = (n: number) => `UGX ${n.toLocaleString('en-US')}`;
export const usd = (n: number) => `USD ${n % 1 === 0 ? n : n.toFixed(2)}`;

// ---------------------------------------------------------------- Glossary

export type TermKey =
	| 'connection-miles'
	| 'conversation-clinic'
	| 'community-champion'
	| 'mood-tracker'
	| 'early-warning-system'
	| 'wellness-wednesday'
	| 'play-connect'
	| 'learn-connect'
	| 'share-connect'
	| 'dci-angels'
	| 'wellness-hub'
	| 'professional-champion'
	| 'endowment-fund'
	| 'mental-models'
	| 'connection-house'
	| 'morning-movement';

export const GLOSSARY: Record<TermKey, { term: string; definition: string }> = {
	'connection-miles': {
		term: 'Connection Miles',
		definition: "DCI's impact measure: 1 Mile = 1 life meaningfully impacted, verified by check-ins."
	},
	'conversation-clinic': {
		term: 'Conversation Clinic',
		definition:
			'A facilitated 150-minute experience where people practise connection through structured conversation and play.'
	},
	'community-champion': {
		term: 'Community Champion',
		definition: 'A trained person who supports up to 100 people: encouraging, connecting and referring early.'
	},
	'mood-tracker': {
		term: 'Mood Tracker',
		definition: 'A daily colour check-in, on paper and, from Phase 2, in the Early Warning System.'
	},
	'early-warning-system': {
		term: 'Early Warning System',
		definition:
			"DCI's app: after a 90-day baseline it flags rapid mood changes so a Champion can help early. It does not diagnose."
	},
	'wellness-wednesday': {
		term: '#WellnessWednesday',
		definition: "DCI's weekly Conversation Clinic, 5:30 to 8:00 PM, live from Connection House."
	},
	'play-connect': {
		term: 'Play & Connect',
		definition: 'The clinic format built around play: the Puzzle Relay, then Card Game groups.'
	},
	'learn-connect': {
		term: 'Learn & Connect',
		definition: 'The monthly specialist-led clinic on the last Wednesday.'
	},
	'share-connect': {
		term: 'Share & Connect',
		definition: 'The monthly community outreach: a lived-experience story, then the Card Game.'
	},
	'dci-angels': {
		term: 'DCI Angels',
		definition: "DCI's volunteer squad, who run Share & Connect outreach."
	},
	'wellness-hub': {
		term: 'Wellness Hub',
		definition: 'A café, restaurant or community space certified to host clinics and watch parties.'
	},
	'professional-champion': {
		term: 'Professional Champion',
		definition: "A verified counsellor or psychologist in DCI's referral network."
	},
	'endowment-fund': {
		term: 'Mental Health Endowment Fund',
		definition: 'Receives 10% of every toolkit sale and funds outreach, toolkits and Champion scholarships.'
	},
	'mental-models': {
		term: 'Mental Models',
		definition: "DCI's 12 patterns of how people respond to stress, found through the free scorecard."
	},
	'connection-house': {
		term: 'Connection House',
		definition:
			"Connection House by Utalii Creative, in Kampala: DCI's home for clinics, training and the livestream studio."
	},
	'morning-movement': {
		term: 'Morning Movement',
		definition: 'Dancing and meditation, 7:00 to 8:00 AM on weekdays, live-streamed.'
	}
};

// ------------------------------------------------------- Connection Miles

export const MILES_TABLE = [
	{ action: 'Mood Tracker', miles: '1 Mile' },
	{ action: 'Reflection Journal', miles: '1 Mile' },
	{ action: 'DCI Card Game', miles: '8 Miles' },
	{ action: 'Full toolkit', miles: '10 Miles' },
	{ action: 'Community Champion certified', miles: '50 Miles, plus 1 per Mood Tracker monitored' },
	{ action: 'Conversation Clinic or breakout', miles: '10 Miles, plus 1 per verified check-in' },
	{ action: 'Community outreach (Share & Connect)', miles: '100 Miles' },
	{ action: 'Wellness Hub', miles: '100 Miles a year' },
	{ action: 'Sponsoring a tool or scholarship', miles: 'The Miles of what is sponsored, credited to the sponsor' }
];

// ------------------------------------------------------------- The doors

export type Door = {
	key: 'me' | 'organisation' | 'community' | 'members';
	label: string;
	who: string;
	href: string;
	links: { label: string; href: string }[];
	/** Shown beside the Menu when this door is hovered or focused. */
	photo: string;
	locked?: boolean;
};

export const DOORS: Door[] = [
	{
		key: 'me',
		label: 'Me',
		who: 'For you and your family',
		href: '/toolkit',
		photo: '/photos/events/event-1.jpg',
		links: [
			{ label: 'Toolkit', href: '/toolkit' },
			{ label: 'Performance Blueprint', href: '/performance' },
			{ label: 'Card of the day', href: '/toolkit#card-of-the-day' }
		]
	},
	{
		key: 'organisation',
		label: 'My organisation',
		who: 'HR, insurers, banks, NGOs, schools',
		href: '/organisations',
		photo: '/photos/partner-training-room.jpg',
		links: [
			{ label: 'Consultancy', href: '/organisations#services' },
			{ label: 'Early Warning System', href: '/organisations#ews' },
			{ label: 'Book a consultation', href: '/organisations#consultation' }
		]
	},
	{
		key: 'community',
		label: 'My community',
		who: 'Volunteers, advocates, venues, professionals',
		href: '/champions',
		photo: '/photos/champion-training-hero.jpg',
		links: [
			{ label: 'Champions', href: '/champions' },
			{ label: '#WellnessWednesday', href: '/wellness-wednesday' }
		]
	},
	{
		key: 'members',
		label: 'Members',
		who: 'By invitation',
		href: '/connection-house',
		photo: '/photos/section7-venue.jpg',
		links: [{ label: 'Connection House', href: '/connection-house' }],
		locked: true
	}
];

// ------------------------------------------------------------- Proof

/** Shown only once agreed or signed. Restless Development and anchor partners are added when they are. */
export const PROOF = [
	'Featured on BBC Africa',
	"Consulted on validating amendments to Uganda's Mental Health Act",
	'Piloted at Ekisaakaate Kya Nnaabagereka'
];

export const AIRBNB_VIDEO_ID = 'wMUYQ6uZn0Q';

// ------------------------------------------------------- Mood Tracker

/** The nine colours of the printed Mood Tracker, sampled from the 2025 print file. */
export const MOOD_COLOURS = [
	{ name: 'Happy', hex: '#deea2c' },
	{ name: 'Positive', hex: '#7dcb29' },
	{ name: 'Neutral', hex: '#94dce9' },
	{ name: 'Sick', hex: '#8a5419' },
	{ name: 'Angry', hex: '#ef3030' },
	{ name: 'Bored', hex: '#3c63b8' },
	{ name: 'Stressed', hex: '#eb8a16' },
	{ name: 'Sad', hex: '#ef2c9a' },
	{ name: 'Depressed', hex: '#050606' }
];

// ------------------------------------------------------- Card of the day

export type Prompt = { text: string; theme: string; tone: 'burgundy' | 'teal' | 'clay'; no: number };

/** DCI Card Game prompts, kept from the earlier card-draw section. */
export const PROMPTS: Prompt[] = [
		{
			text: 'What are you using to get through a normal Tuesday, and is it actually working?',
			theme: 'Coping',
			tone: 'clay',
			no: 7
		},
		{
			text: 'Who was the last person you told the whole truth to, and how did it feel?',
			theme: 'Honesty',
			tone: 'burgundy',
			no: 12
		},
		{
			text: 'What emotion do you feel most often but almost never say out loud?',
			theme: 'Feeling',
			tone: 'teal',
			no: 19
		},
		{
			text: 'If someone really knew you, what would surprise them most?',
			theme: 'Identity',
			tone: 'clay',
			no: 23
		},
		{
			text: 'What did you need to hear as a child that no one ever said?',
			theme: 'Childhood',
			tone: 'burgundy',
			no: 31
		},
		{
			text: 'What is the hardest thing you have forgiven yourself for?',
			theme: 'Forgiveness',
			tone: 'teal',
			no: 38
		},
		{
			text: 'When was the last time you felt genuinely safe with another person?',
			theme: 'Safety',
			tone: 'clay',
			no: 44
		},
		{
			text: 'What conversation are you avoiding right now, and why?',
			theme: 'Courage',
			tone: 'burgundy',
			no: 51
		},
		{
			text: 'What would your younger self think about the life you are living?',
			theme: 'Reflection',
			tone: 'teal',
			no: 56
		},
		{
			text: 'What would change if you stopped pretending to be fine?',
			theme: 'Truth',
			tone: 'burgundy',
			no: 60
		}
	];

/** The same card for everyone on a given day (Kampala time). */
export function cardOfTheDay(now: Date = new Date()): Prompt {
	const kampala = new Date(now.getTime() + 3 * 3_600_000);
	const day = Math.floor(kampala.getTime() / 86_400_000);
	return PROMPTS[day % PROMPTS.length];
}
