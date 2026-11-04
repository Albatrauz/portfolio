# Portfolio

Persoonlijke portfolio- en blogsite op **Astro 7** met [EmDash](https://docs.emdashcms.com) als CMS. Server-rendered met `@astrojs/node`; content staat in PostgreSQL, geüploade media in `data/uploads`. Draait op https://michaelvg.dev via Coolify.

## Stack

- Astro 7 (`output: "server"`, Node-adapter)
- EmDash 1.x (admin op `/_emdash/admin`), PostgreSQL
- RSS, sitemap
- Node ≥ 22.23.4 (`.nvmrc`: 24)

## Structuur

```text
seed/seed.json         # Contentmodel, eenmalig toegepast bij de eerste setup
src/
  live.config.ts       # Koppelt EmDash aan Astro's content-laag
  pages/
    index.astro
    about.astro
    blog/              # Lijst + [slug] uit EmDash
    rss.xml.js
  components/
  layouts/
  styles/
emdash-env.d.ts        # Gegenereerd door de dev-server, niet handmatig aanpassen
public/
  fonts/               # o.a. Basteleur (nog niet aangesloten)
```

## Contentmodel

Collectie `posts`: `title`, `description`, `pub_date`, `updated_date`, `hero_image`, `content` (Portable Text). Na de setup leeft het model in de database en pas je het aan in de admin.

## Lokaal ontwikkelen

```sh
docker compose -f compose.dev.yaml up -d   # Postgres op 127.0.0.1:5433
nvm use
npm install
npm run dev                                # localhost:4321, admin op /_emdash/admin
```

`npm run dev` en `npm run preview` laden `.env`:

```dotenv
PGHOST=127.0.0.1
PGPORT=5433
PGUSER=portfolio
PGPASSWORD=portfolio
PGDATABASE=portfolio
EMDASH_ENCRYPTION_KEY=...   # npx emdash secrets generate --write .env
```

De databaseverbinding komt uit de `PG*`-variabelen tijdens runtime, nooit uit `astro.config.mjs`: EmDash bakt zijn config in de build-output.

## Deploy (Coolify)

- Build pack **Dockerfile**, poort `4321`, domein `https://michaelvg.dev`.
- PostgreSQL-resource in hetzelfde project, met geplande backups.
- Persistent volume op `/app/data` voor geüploade media (valt **niet** onder de Postgres-backups).
- Env: `EMDASH_SITE_URL` (ook als build-variabele), `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`, `EMDASH_ENCRYPTION_KEY`.
- De setup-wizard moet op het productiedomein gebeuren: passkeys zijn aan het domein gebonden.
- Core-migraties draaien automatisch bij het eerste request na een deploy. De build piekt rond 3 GB geheugen.
