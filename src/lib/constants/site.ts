export const SITE_URL = 'https://vezz.io';

/** Turns a root-relative path into an absolute vezz.io URL; absolute URLs pass through. */
export function absoluteUrl(path: string): string {
	return new URL(path, SITE_URL).href;
}
