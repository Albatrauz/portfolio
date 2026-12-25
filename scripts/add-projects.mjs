// Zet de collectie `projects` en de projecten uit seed/seed.json op een site die al
// is ingericht. Een seed wordt daar namelijk niet meer toegepast. Bestaande onderdelen
// blijven ongemoeid en projecten komen als concept binnen.
//
// EMDASH_URL=https://michaelvg.dev EMDASH_TOKEN=ec_pat_... node scripts/add-projects.mjs

import { readFile } from 'node:fs/promises';
import { EmDashClient } from 'emdash/client';

const { EMDASH_URL, EMDASH_TOKEN } = process.env;
if (!EMDASH_URL || !EMDASH_TOKEN) {
	console.error('Stel EMDASH_URL en EMDASH_TOKEN in (admin: Settings > API Tokens).');
	process.exit(1);
}

const seed = JSON.parse(await readFile(new URL('../seed/seed.json', import.meta.url), 'utf8'));
const { fields, ...collection } = seed.collections.find(({ slug }) => slug === 'projects');
const client = new EmDashClient({ baseUrl: EMDASH_URL, token: EMDASH_TOKEN });

const collections = await client.collections();
if (!collections.some(({ slug }) => slug === collection.slug)) {
	await client.createCollection(collection);
	console.log(`Collectie ${collection.slug} aangemaakt`);
}

const existing = await client.collection(collection.slug);
for (const field of fields) {
	if (existing.fields.some(({ slug }) => slug === field.slug)) continue;
	await client.createField(collection.slug, field);
	console.log(`Veld ${field.slug} aangemaakt`);
}

const { items } = await client.list(collection.slug, { limit: 100 });
for (const { slug, data } of seed.content.projects) {
	if (items.some((item) => item.slug === slug)) {
		console.log(`${slug} bestaat al, overgeslagen`);
		continue;
	}
	await client.create(collection.slug, { slug, data, status: 'draft' });
	console.log(`${slug} toegevoegd als concept`);
}
