FROM node:26.15.1-alpine AS base
ENV CI=true NEXT_TELEMETRY_DISABLED=1 PRISMA_DISABLE_TELEMETRY=1
RUN npm install --global pnpm@12.31.0 --allow-scripts=pnpm
WORKDIR /repo

# The manifests alone first, so that a code change doesn't reinstall every package
FROM base AS dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/contract/package.json packages/contract/
RUN pnpm install --frozen-lockfile

FROM dependencies AS source
COPY . .
RUN pnpm build:contract

# Updates the database, then stops
FROM source AS migrate
WORKDIR /repo/apps/api
USER node
CMD ["node_modules/.bin/prisma", "db", "migrate"]

FROM source AS api-build
RUN pnpm --filter @watchdog/api run build \
  && pnpm --filter @watchdog/api deploy --legacy --prod /out

# The API and the worker are the same image with another command
FROM node:26.15.1-alpine AS api
ENV NODE_ENV=production API_HOST=0.0.0.0
WORKDIR /app
COPY --from=api-build /out ./
USER node
CMD ["node", "--disable-warning=DEP0205", "--import", "./dist/instrumentation.js", "dist/main.js"]

FROM source AS web-build
RUN NEXT_STANDALONE=1 pnpm --filter @watchdog/web run build

FROM node:26.15.1-alpine AS web
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
COPY --from=web-build /repo/apps/web/.next/standalone ./
COPY --from=web-build /repo/apps/web/.next/static ./apps/web/.next/static
USER node
CMD ["node", "apps/web/server.js"]
