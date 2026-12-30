# Royal Indian Single-Page Wedding Invitation Platform

Isolated multi-client, multi-occasion React + Vite invitation monorepo with Marathi-first (`mr`) trilingual support (`mr`, `hi`, `en`), zero-trust frontend security hardening, and non-root containerized Nginx hosting.

## Quick Start

```bash
npm install
npm run dev
```

## Scaffold a New Client / Occasion

```bash
npm run new:invitation -- --client <client-slug> --occasion <occasion-slug>
```

## Verification Gates

```bash
npm run check:lines
npm run check:security
npm run typecheck
npm run lint
npm test
npm run build
```
