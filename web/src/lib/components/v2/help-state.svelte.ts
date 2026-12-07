// Shared open state for the Get help panel, so any button on any page can open it.
export const help = $state({ open: false });

export function openHelp() {
	help.open = true;
}

export function closeHelp() {
	help.open = false;
}
