

# CarbonSight

CarbonSight — See. Scan. Get Healthy. — is a carbon tracker for scanning products,
logging everyday choices, and following progress and sustainability goals. User data
is stored locally on the device by default. On laptop screens, the dashboard widens
into multiple columns and navigation moves above the content.

## Run locally

Requires Node.js 22 or later and pnpm 9.15.0. Enable Corepack, install the locked
dependencies, and start the Vite app:

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm --filter @vibe/app-vite dev
```

## Publish to GitHub Pages

The site is hosted from the repository root on GitHub Pages, with `carbonsight.xyz`
configured as its custom domain. Build the client and copy its static output into the
site root:

```sh
pnpm deploy:pages
```

Commit the generated root files and push to `main` to publish them. The original app
source is in `apps/vite/client/`; shared UI components are in `packages/ui/`.

Sign-in and cloud sync are currently paused; app data stays on the user's device.

