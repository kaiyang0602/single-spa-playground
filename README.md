# Instrument Platform Playground

This repository scaffolds the Instrument architecture described in [.github/instructions/instruments.instructions.md](.github/instructions/instruments.instructions.md):

- a pnpm monorepo
- a Next.js SSR container shell
- dynamic micro-app registration through shared configuration
- single-spa + SystemJS runtime composition
- a dashboard micro-frontend with Webpack Module Federation exposures

## Workspace layout

- `apps/container`: Next.js root shell
- `apps/config-api`: Nest-based configuration backend with JSON persistence
- `packages/dashboard`: dashboard micro-frontend bundled for SystemJS and Module Federation
- `packages/config`: shared micro-app registry and navigation metadata
- `packages/webpack-config`: shared webpack dev/prod factory and per-package registry

Dependency versions are managed centrally in the root `package.json` under `pnpm.overrides`, so package manifests only declare which external packages they use while version ownership stays in one place.

## Local development

1. Install dependencies with `pnpm install`.
2. If you use `mise`, list available tasks with `mise tasks` or `pnpm run mise:tasks`.
3. Start everything together with `mise run dev` or `pnpm run mise:dev`.
4. Or run services individually with `mise run config-api`, `mise run dashboard`, `mise run container`.
5. You can also bypass `mise` and run services directly with `pnpm dev:config-api`, `pnpm dev:dashboard`, and `pnpm dev:container`.
6. Open `http://localhost:3000/dashboard`.

The container first tries to read micro-app definitions from `http://localhost:3200/api/menu-configs`, falls back to the shared config package if the backend is unavailable, and mounts matching applications at runtime through single-spa.

## Mise tasks

- `mise run dev`: starts the config API, dashboard remote, and container shell together
- `mise run config-api`: starts only the Nest config API
- `mise run dashboard`: starts only the dashboard micro-frontend
- `mise run container`: starts only the Next.js container shell
- `mise tasks`: lists all configured tasks in the current workspace

Equivalent wrapper scripts in `package.json`:

- `pnpm run mise:tasks`
- `pnpm run mise:dev`
- `pnpm run mise:config-api`
- `pnpm run mise:dashboard`
- `pnpm run mise:container`

The root [mise.toml](e:/projects/single-spa-playground/mise.toml) uses task dependencies so the three development services are launched in parallel.

Webpack dev/prod defaults are centralized in `packages/webpack-config`, and each webpack-enabled package only needs to pass its package name to the shared factory.

## Scaffolding

- `pnpm run scaffold -- widget Status`: creates `packages/dashboard/src/widgets/StatusWidget.tsx` and exposes it through Module Federation
- `pnpm run scaffold -- page Orders --route /orders`: creates `apps/container/app/orders/page.tsx`
- Add `--dry-run` to preview the generated files without writing them

## Config API

- `GET /api/menu-configs`: list saved menu and route configs
- `GET /api/menu-configs/:id`: read a single config entry
- `POST /api/menu-configs`: create a new menu/route mapping
- `PATCH /api/menu-configs/:id`: update a saved config entry
- `DELETE /api/menu-configs/:id`: delete a config entry

Example create payload:

```json
{
	"name": "@instrument/orders",
	"displayName": "Orders",
	"description": "Order management application",
	"route": "/orders",
	"moduleUrl": "http://localhost:4200/orders.js",
	"navGroup": "Operations",
	"source": "remote",
	"enabled": true
}
```
