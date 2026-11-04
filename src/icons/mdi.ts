// Local resolver for `<Icon pack="mdi" name="..." />` — astro-icon 0.8's
// `load()` checks for this file (src/icons/<pack>.ts) before falling back to
// its hosted default resolver at api.astroicon.dev, which is dead (broken
// TLS cert, confirmed 2026-09-25 — every production build was failing on
// this well before today, it just never got investigated since a live old
// build was already deployed). Reading straight from the locally installed
// @iconify-json/mdi package removes the network dependency entirely.
import iconSet from '@iconify-json/mdi/icons.json';

export default function getMdiIcon(name: string) {
	const icon = iconSet.icons[name];
	if (!icon) {
		throw new Error(`[icons/mdi] Unknown icon "${name}" in @iconify-json/mdi`);
	}
	const width = icon.width ?? iconSet.width ?? 24;
	const height = icon.height ?? iconSet.height ?? 24;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${icon.body}</svg>`;
}
