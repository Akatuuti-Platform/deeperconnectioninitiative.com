import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// /give is the address shared with supporters abroad: the Toolkit with
// "For someone else" already selected.
export const load: PageServerLoad = () => {
	redirect(307, '/toolkit?for=someone');
};
