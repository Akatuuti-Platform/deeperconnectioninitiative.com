import { nextClinic } from '$lib/clinics';
import type { LayoutServerLoad } from './$types';

// The next #WellnessWednesday is worked out on the server, so every visitor
// sees the same status label whatever their device clock says.
export const load: LayoutServerLoad = () => ({ clinic: nextClinic() });
