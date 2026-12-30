# Multi-stage isolated build for a single client + occasion invitation
ARG CLIENT_SLUG=royal-mewar
ARG OCCASION_SLUG=udaipur-wedding

FROM node:22-alpine AS builder
ARG CLIENT_SLUG
ARG OCCASION_SLUG

WORKDIR /workspace

COPY package.json tsconfig.base.json ./
COPY packages/core-security/package.json packages/core-security/package.json
COPY packages/build-tooling/package.json packages/build-tooling/package.json
COPY apps/invitations/${CLIENT_SLUG}/${OCCASION_SLUG}/package.json apps/invitations/${CLIENT_SLUG}/${OCCASION_SLUG}/package.json

RUN npm ci --ignore-scripts

COPY packages/ packages/
COPY apps/invitations/${CLIENT_SLUG}/${OCCASION_SLUG}/ apps/invitations/${CLIENT_SLUG}/${OCCASION_SLUG}/

RUN npm run check:lines \
  && npm run check:security \
  && npm --workspace=@invitation/${CLIENT_SLUG}-${OCCASION_SLUG} run build

FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
ARG CLIENT_SLUG
ARG OCCASION_SLUG

COPY --chown=101:101 infra/nginx/nginx.conf /etc/nginx/nginx.conf
COPY --chown=101:101 infra/nginx/security-headers.conf /etc/nginx/conf.d/security-headers.conf
COPY --from=builder --chown=101:101 /workspace/apps/invitations/${CLIENT_SLUG}/${OCCASION_SLUG}/dist /usr/share/nginx/html

USER 101
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
