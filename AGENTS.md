# Agents — portfolio

## Stack

Astro 7, server-rendered met `@astrojs/node`. Projecten en blog uit [EmDash](https://docs.emdashcms.com) (collecties `projects` en `posts`) op PostgreSQL; contentmodel in `seed/seed.json`. Gedeployed via Coolify op https://michaelvg.dev.

## Dev-server

Vereist de lokale database uit `compose.dev.yaml` en een `.env` met `PG*`-variabelen (zie README).

```sh
docker compose -f compose.dev.yaml up -d
npm run dev
```

Admin op `http://localhost:4321/_emdash/admin`; de dev-server regenereert `emdash-env.d.ts`.

## Regels

- Geen credentials in `astro.config.mjs`: EmDash serialiseert zijn config in de build. Databasegegevens alleen via `PG*`-env.
- Pagina's die EmDash-content lezen zijn server-rendered; niet prerenderen.

## Documentatie

- [EmDash: querying content](https://docs.emdashcms.com/guides/querying-content/)
- [EmDash: Node.js deploy](https://docs.emdashcms.com/deployment/nodejs/)
- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro 7 upgrade notes](https://docs.astro.build/en/guides/upgrade-to/v7/)
