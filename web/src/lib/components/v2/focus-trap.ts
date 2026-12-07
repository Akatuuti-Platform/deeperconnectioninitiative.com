/** Keeps Tab and Shift+Tab inside an open dialog. */
export function trapTab(event: KeyboardEvent, container: HTMLElement | undefined) {
	if (event.key !== 'Tab' || !container) return;
	const items = [
		...container.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
		)
	].filter((el) => el.offsetParent !== null);
	if (items.length === 0) return;
	const first = items[0];
	const last = items[items.length - 1];
	if (event.shiftKey && document.activeElement === first) {
		event.preventDefault();
		last.focus();
	} else if (!event.shiftKey && document.activeElement === last) {
		event.preventDefault();
		first.focus();
	}
}
