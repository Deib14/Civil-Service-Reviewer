# Civil Desk

An independent Philippine Civil Service Exam practice app. The public edition offers 670 scored questions across 65 sets, 65 lessons, formula sheets, flashcards, daily review and separate 30-question diagnostics. Timed practice includes 20-item mini-mocks and 150/145-item full mocks. The public diagnostic, flashcards, lessons and exams reuse the same questions. Some numerical and reasoning items are variations on a shared pattern. The public content is authored separately from imported packs. The civics items use [RA 6713](https://lawphil.net/statutes/repacts/ra1989/ra_6713_1989.html), [RA 9003](https://lawphil.net/statutes/repacts/ra2001/ra_9003_2001.html) and the [1987 Philippine Constitution](https://lawphil.net/consti/cons1987.html). Study results are unofficial.

## Deploy on Vercel

1. Import this GitHub repository. Keep the root directory at the repository root and use **Other** for the framework.
2. The included `vercel.json` runs `node build.mjs` and serves `dist`. Leave environment variables empty for the guest-only launch.
3. Open the HTTPS deployment, try a diagnostic and reload. Install from the browser menu or use Share → Add to Home Screen on iOS. Reopen after the first online visit to test offline access.

The shell is cached with a build-specific version. Close existing app windows and reopen online after an update. Service workers are available on HTTPS and localhost. The cache excludes API calls. No third-party fonts or analytics are loaded.

## Optional Supabase accounts

The project URL is configured. Cloud access remains disabled until the public build receives a publishable key.

1. In the dedicated Supabase project, apply [001_progress.sql](supabase/migrations/001_progress.sql) once in SQL Editor. It creates a new table with per-user row-level security and explicit permissions. Ensure the Data API and email/password provider are enabled.
2. Set Authentication → URL Configuration → Site URL to the Vercel production URL. Configure email confirmation, production SMTP, signup limits and abuse protection before inviting the public.
3. In Vercel, add `SUPABASE_PUBLISHABLE_KEY` with the project's `sb_publishable_…` key and redeploy. Only a browser-safe publishable key belongs here. Never put a database password or privileged key in the app or repository.
4. Under **Settings & sync**, create an account, confirm by email if required, then sign in. Sign-in lasts for the current tab session and ends on reload. If the token expires, sign out and sign back in.
5. Test with two accounts on separate browser profiles. Save on one and confirm the other cannot load it. Test revision conflicts by attempting to update the same checkpoint from two tabs.

Cloud sync is manual. Save writes a checkpoint of regular progress, diagnostic answers, item outcomes, flashcard scheduling and attempt history. Load replaces those results after confirmation. A newer cloud revision blocks a stale write. Export a local backup before resolving conflicts. Live sessions, raw questions, scans and Drive links stay out of the checkpoint. The public and full editions keep separate progress. Guest and signed-in records also stay separate. To transfer guest work, export before signing in and restore after signing in.

## Personal collection

Guests do not need any external materials. To use a personal Version 8 collection, select the original unmodified ZIP in Settings. A pinned file digest limits imports to the supported release. The app reads the data and pages locally without executing the embedded app. Use a modern browser with IndexedDB, Web Crypto and raw deflate support. Restore your old progress JSON after importing. Removing the pack returns to public practice.

Avoid shared browser profiles for private material. The pack is device-local and visible to other people using the same browser profile regardless of sign-in. Sign-out does not erase device data. Use Settings to remove the pack and browser site settings to clear all local records. Export a backup before clearing data. Personal collections are excluded from Git and Vercel.

## Development

Use Node 22 or newer. No package installation is required.

```sh
npm test
npm run build
python3 -m http.server 4173 --directory dist --bind 127.0.0.1
```

Open http://127.0.0.1:4173. To test a supported private ZIP locally, set `REVIEWER_ZIP` to its path outside the repository before running tests. The tests exercise the practice logic with a simulated DOM, check cache assets, and simulate the account API. Test installation, offline behavior and real authentication on the deployment before announcing it publicly.

## Account launch check

Open `/#login` and `/#register` after deployment. Device storage means the build lacks cloud configuration. With Supabase enabled, register a test account, confirm the email if prompted, then sign in. Complete a drill and choose Account → Save to cloud. In a second browser sign in and choose Load cloud progress. Check the drill result and sign out. Refresh ends the in-memory session. Guest progress is separate and reviewer files stay local.
