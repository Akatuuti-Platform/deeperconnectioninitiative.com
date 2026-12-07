// Permanent (301) redirects from the earlier site's pages to their new homes
// (rebuild brief, section 5.3). Mirrored in vercel.json.
export const REDIRECTS: Record<string, string> = {
	'/connection-miles': '/our-story#miles',
	'/clinics': '/wellness-wednesday',
	'/events': '/wellness-wednesday#events',
	'/trainings': '/champions#levels',
	'/volunteering': '/champions#angel',
	'/partners': '/organisations',
	'/platform': '/organisations#ews'
};
