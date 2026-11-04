FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Public origin, baked into the build for image optimization of uploaded media.
ARG EMDASH_SITE_URL
# The EmDash build peaks around 3 GB; Node's default heap limit is lower.
RUN NODE_OPTIONS=--max-old-space-size=4096 npm run build

FROM node:24-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
# Uploaded media lives in /app/data/uploads; mount a persistent volume on /app/data.
RUN mkdir -p data
ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]
