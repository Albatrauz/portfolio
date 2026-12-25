import rss from '@astrojs/rss';
import { getEmDashCollection } from 'emdash';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const { entries: posts, error } = await getEmDashCollection('posts', {
		orderBy: { pub_date: 'desc' },
	});
	if (error) {
		console.error('Failed to load posts for RSS:', error);
		return new Response('Feed kan niet geladen worden', { status: 500 });
	}
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		trailingSlash: false,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: new Date(post.data.pub_date),
			link: `/blog/${post.id}`,
		})),
	});
}
