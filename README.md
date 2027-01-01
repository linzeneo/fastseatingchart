# FastSeatingChart

Run `npm ci` with Node 22, then `npm run dev`. For Cloudflare Pages, build with `npm run build` and serve `out` with extensionless HTML routes. No server runtime is needed.

## Verification

Run `npm run lint`, `npm test`, `npm run build`, `npm run verify:export`, then `npm run smoke`. Smoke uses installed macOS Google Chrome in headless mode and an ephemeral loopback server. Screenshots go to the ignored `screenshots/` directory unless you set `SCREENSHOT_DIR`.

## Configuration

Optional public build variables are `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_PROJECT_ID` and `NEXT_PUBLIC_ADSENSE_CLIENT`. Production builds default to GA4 `G-0GEDEK0ZKG`. Override it with `NEXT_PUBLIC_GA_MEASUREMENT_ID` or set that variable to an empty string to disable GA4. Production Clarity defaults to `1020cal91mx`. Set `NEXT_PUBLIC_CLARITY_PROJECT_ID` to override it or use an empty string to disable it. AdSense defaults to off. Analytics and advertising require consent. Session replay and advertising scripts are restricted to informational routes. Replace the placeholder ads.txt entry and confirm the support mailbox before enabling ads. Never include guest or student data in links or campaign parameters.

Chart slots are local to the browser and origin. Export JSON before clearing browser data. Group names annotate the roster. Explicit seating rules drive the solver, which makes at most 200 swap attempts and reports unresolved conflicts.
