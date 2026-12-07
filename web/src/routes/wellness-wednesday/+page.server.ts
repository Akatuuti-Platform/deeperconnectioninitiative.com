import { calendarYear, clinicKey, upcomingClinicDates, upcomingClinics } from '$lib/clinics';
import type { PageServerLoad } from './$types';

// Worked out on the server so every visitor sees the same schedule.
export const load: PageServerLoad = () => {
	const year = 2027;
	return {
		year,
		calendar: calendarYear(year),
		upcoming: upcomingClinics(4),
		bookable: upcomingClinicDates(53).map(clinicKey)
	};
};
