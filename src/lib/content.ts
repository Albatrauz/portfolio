import { getEmDashCollection, type MediaValue } from 'emdash';

/**
 * Projects in the order set in the admin. A failed query is logged and yields
 * an empty list: a site set up before this collection existed doesn't have it
 * until it is added (see README), and that must not take the home page down.
 */
export async function getProjects(limit?: number) {
	const { entries, error } = await getEmDashCollection('projects', {
		orderBy: { position: 'asc' },
		limit,
	});
	if (error) console.error('Failed to load projects:', error);
	return entries;
}

export function getPosts(limit?: number) {
	return getEmDashCollection('posts', { orderBy: { pub_date: 'desc' }, limit });
}

/** Absolute URL for a CMS image, for share images. Library images have no `src`. */
export function shareImage(image: MediaValue | undefined, origin: string | URL) {
	if (!image) return undefined;
	if (image.src) return new URL(image.src, origin).href;
	if ((image.provider ?? 'local') !== 'local') return image.previewUrl;
	const key = typeof image.meta?.storageKey === 'string' ? image.meta.storageKey : image.id;
	return new URL(`/_emdash/api/media/file/${key}`, origin).href;
}

/** Only http(s) links from the CMS end up in an href. */
export function externalUrl(value: string | undefined) {
	return value && /^https?:\/\//i.test(value) ? value : undefined;
}
