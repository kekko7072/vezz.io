import { error } from '@sveltejs/kit';
import { PACKAGES, getPackage } from '$lib/data/universal-local-ai';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => PACKAGES.map((pkg) => ({ slug: pkg.slug }));

export const load = (({ params }) => {
	const pkg = getPackage(params.slug);

	if (!pkg) {
		throw error(404, 'Package not found');
	}

	return { pkg };
}) satisfies PageLoad;
