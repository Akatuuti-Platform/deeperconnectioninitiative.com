// Central SEO metadata. One entry per route; the <Seo> component reads the
// current pathname and emits title / description / canonical / OG / Twitter.
// Keeps all page metadata in one place instead of scattered <svelte:head> blocks.

export const SITE_URL = 'https://deeperconnectioninitiative.com';
// Public-facing brand name.
export const SITE_NAME = 'DCI Wellness';
// Registered legal entity name (used in structured data / legal pages).
export const LEGAL_NAME = 'Deeper Connection Initiative';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const TWITTER_HANDLE = '@dci_wellness';
// Date of the last meaningful content update. Bump when pages change
// substantially so the sitemap's <lastmod> stays honest for crawlers.
export const SITE_LASTMOD = '2026-12-07';

export type PageMeta = { title: string; description: string };

const SUFFIX = ` | ${SITE_NAME}`;

export const DEFAULT_META: PageMeta = {
	title: `${SITE_NAME} | Notice early. Connect weekly.`,
	description:
		'Mental health infrastructure built in Africa: the DCI toolkit, #WellnessWednesday clinics every week in Kampala, trained Community Champions and an Early Warning System that helps people notice early.'
};

export const PAGE_META: Record<string, PageMeta> = {
	'/': DEFAULT_META,
	'/toolkit': {
		title: `The DCI Toolkit${SUFFIX}`,
		description:
			'The Mood Tracker, Card Game and Reflection Journal: tools you hold in your hands to notice how you feel. Buy one for yourself, gift one, or sponsor one for someone DCI supports.'
	},
	'/wellness-wednesday': {
		title: `#WellnessWednesday${SUFFIX}`,
		description:
			'Every Wednesday, 5:30 to 8:00 PM in Kampala. Play & Connect most weeks, Learn & Connect on the last Wednesday. See the 2027 calendar and book a seat.'
	},
	'/champions': {
		title: `Community Champions${SUFFIX}`,
		description:
			'One Champion supports up to 100 people. Become a DCI Angel, Community Champion, Mental Health Advocate, Venue Champion or Professional Champion, or sponsor a scholarship.'
	},
	'/organisations': {
		title: `For Organisations${SUFFIX}`,
		description:
			'Mental health infrastructure for HR teams, insurers, banks, NGOs, schools and government: consultancy, custom dashboards on the Early Warning System, Champion training and anchor partnerships.'
	},
	'/connection-house': {
		title: `Connection House${SUFFIX}`,
		description: 'Fifty founding memberships, by invitation. A home in Kampala and a table at every Wednesday. Opening January 2027.'
	},
	'/our-story': {
		title: `Our Story${SUFFIX}`,
		description:
			'Why DCI exists, Connection Miles (1 Mile = 1 life meaningfully impacted) and the Mental Health Endowment Fund.'
	},
	'/performance': {
		title: `Performance Blueprint™${SUFFIX}`,
		description:
			'Coaching for founders and leaders winning on the outside and fighting themselves on the inside. Rebuild the systems beneath how you think, recover, and lead.'
	},
	'/performance/assessment': {
		title: `The Blueprint Assessment${SUFFIX}`,
		description:
			'A free 10-minute reflection tool. Twenty statements across five facets: how you think, recover, decide, communicate, and lead under pressure, with a personal Blueprint snapshot at the end.'
	},
	'/contact': {
		title: `Contact${SUFFIX}`,
		description:
			'Reach out about toolkits, clinics, Champion training, organisations or referrals. We reply within two working days.'
	},
	'/signin': {
		title: `Sign In${SUFFIX}`,
		description: 'Sign in to continue your DCI work.'
	},
	'/signup': {
		title: `Create a Profile${SUFFIX}`,
		description: 'Create your DCI Wellness profile as a Champion, volunteer, partner, or supporter.'
	},
	'/privacy': {
		title: `Privacy Policy${SUFFIX}`,
		description: 'How Deeper Connection Initiative collects, uses, and protects your personal information.'
	},
	'/terms': {
		title: `Terms of Service${SUFFIX}`,
		description: 'The terms that govern your use of the Deeper Connection Initiative website and services.'
	},
	'/accessibility': {
		title: `Accessibility Statement${SUFFIX}`,
		description: 'Our commitment to making Deeper Connection Initiative usable for everyone, and how to reach us about access barriers.'
	}
};

export function metaForPath(pathname: string): PageMeta {
	return PAGE_META[pathname] ?? DEFAULT_META;
}
