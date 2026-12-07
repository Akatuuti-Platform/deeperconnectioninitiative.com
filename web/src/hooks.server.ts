import { redirect, type Handle } from '@sveltejs/kit';
import { REDIRECTS } from '$lib/redirects';

// Baseline security headers for every response.
export const handle: Handle = async ({ event, resolve }) => {
	// Old addresses keep working (vercel.json handles these first in production).
	const to = REDIRECTS[event.url.pathname.replace(/\/$/, '') || '/'];
	if (to) redirect(301, to);

	const response = await resolve(event);
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
	response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
	return response;
};
