// @ts-check

import node from '@astrojs/node';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import emdash, { local } from 'emdash/astro';
import { postgres } from 'emdash/db';

// https://astro.build/config
export default defineConfig({
	site: 'https://michaelvg.dev',
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	integrations: [
		sitemap(),
		// EmDash's admin UI is a React app.
		react(),
		emdash({
			// EmDash bakes this config into the build output, so it must not contain
			// credentials. With no connection options, `pg` reads PGHOST, PGPORT,
			// PGUSER, PGPASSWORD and PGDATABASE from the environment at runtime.
			database: postgres({}),
			storage: local({
				directory: './data/uploads',
				baseUrl: '/_emdash/api/media/file',
			}),
		}),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Basteleur',
			cssVariable: '--font-basteleur',
			fallbacks: ['serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/Basteleur-Moonlight.woff2'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/Basteleur-Bold.woff2'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
