# Step 7 — Deploy Checklist (prepared, not published)

**Role:** Release engineer · **Date:** Thu, Dec 3, 2026
**Repo:** `TEK-1/CPRE3290-BestCommunityService` (public, default branch `main`)
**Commit:** `0c50e83` — local `main` is **1 commit ahead of `origin/main`**
**Status:** Prepared and verified. Nothing published, pushed, or purchased.

## Build facts

| Item | Value | Evidence |
|---|---|---|
| Build command | **None** — there is no build step | No `package.json`, no bundler, no transpile/minify |
| Output folder | **`.` (repo root)** — `index.html` + `assets/` | 204 KB total (`index.html` 4 KB, `assets/` 200 KB) |
| Runtime version | **None required.** Static files served as-is. Local preview verified on Python 3.13.14; QA harness runs on Node 24.21.0 (not needed to deploy) | `python -m http.server` / Chrome |
| Environment variables | **None.** No `.env`, no `process.env`, no `import.meta.env`, no outbound HTTP calls | repo-wide grep: 0 matches |
| Secrets | **None found.** No keys, tokens, passwords, or credentials in the deployable files | repo-wide scan |
| Asset paths | Relative (`assets/…`), all lowercase — works at a domain root **and** under a project subpath | subpath simulation below |
| MIME types | `.css → text/css`, `.js → text/javascript`, `.html → text/html` | local server headers |

## Verified before deploy

| Check | Result | Evidence |
|---|---|---|
| Cold load + hard reload on 7 routes + 1 storage-cleared route | **8/8 identical** after reload (same hash, same H1, same body length, `#main` present) | `docs/tests/step7-refresh-results.json` |
| Deep link under a project subpath (`/CPRE3290-BestCommunityService/#/classes/calendar`) | **Pass** — CSS applied (250 rules), 7 nav links, palette token `rgb(237,245,232)` | subpath simulation on port 8081 |
| Asset URLs resolve under the subpath | **200** for `index.html`, `styles.css`, all 5 JS files | `curl` |
| Non-hash path (`/does/not/exist`) | **404**, as expected — hash routes never reach the server, so no SPA rewrite rule is needed | `curl` |
| Repository already public | **Yes** — `private: false`, `has_pages: false` | GitHub API |
| Pages already enabled | **No** — clean first deploy | GitHub API |

## Does the platform need a Git repository?

Two approved routes, both $0:

- **GitHub Pages — needs the Git repo.** The repo already exists and is public, so this is the lowest-effort path. It serves the **pushed** branch; the current unpushed commit would not go live until `main` is pushed.
- **Netlify Drop — deploys straight from this folder**, no Git, no repo. Drag a clean copy of `index.html` + `assets/` onto the drop page. A free account is needed only to claim/keep the site.

## Option A — GitHub Pages (recommended)

**Account:** the existing GitHub account that owns `TEK-1/CPRE3290-BestCommunityService`
**Visibility:** public — the repo is already public, and the site is public at `https://tek-1.github.io/CPRE3290-BestCommunityService/`
**Cost:** $0, no card, no custom domain

Steps:

- [ ] 1. Decide whether to commit this checklist and the Step 7 evidence files (currently uncommitted).
- [ ] 2. **You** push `main` to `origin` — `git push origin main`. Required: Pages serves the pushed branch; without it the live site is the pre-fix build. *I will not push.*
- [ ] 3. Repo → **Settings → Pages → Build and deployment**.
- [ ] 4. **Source:** Deploy from a branch.
- [ ] 5. **Branch:** `main` · **Folder:** `/ (root)` → **Save**.
- [ ] 6. Wait for the Pages build to finish (Actions tab / Pages banner, usually under a minute).
- [ ] 7. Open `https://tek-1.github.io/CPRE3290-BestCommunityService/` and smoke-test: home renders, `#/classes/calendar` opens cold, hard reload on `#/shuttle/ride` keeps the page, CSS/JS load with no console errors.
- [ ] 8. Record the live URL and date in `docs/Build-Log.md`.
- [ ] 9. Optional: add an empty `.nojekyll` at the root **only if** the Pages build errors. Not needed today — there are no underscore-prefixed paths.

**How to undo:** Settings → Pages → **Source: None** → Save. The site 404s within about a minute. Repo, commits, and the local folder are untouched. Re-enabling restores the site.

## Option B — Netlify Drop (no Git, backup)

**Account:** free Netlify account (only to claim/keep the site)
**Visibility:** public URL on a `*.netlify.app` subdomain
**Cost:** $0, no card for static hosting

Steps:

- [ ] 1. Copy **only** `index.html` and `assets/` into a clean folder (excludes `docs/`, `.opencode/`, `.git/`).
- [ ] 2. Drag that folder onto `app.netlify.com/drop`.
- [ ] 3. Claim the site with a free account to keep it past the temporary window (check the on-screen expiry).
- [ ] 4. Smoke-test the URL exactly as in A7.

**How to undo:** Site configuration → **Delete site**. Nothing else changes.

## Open decisions before approval

1. **Push or not.** GitHub Pages cannot serve the fix/report until `main` is pushed. Netlify Drop avoids Git entirely.
2. **Internal docs become public.** A root deploy publishes `docs/` (planning, QA, screenshots) at `/docs/`. No secrets were found, but it is internal material. Choose: accept it, or deploy only `index.html` + `assets/`.
3. **Known visual gaps at go-live** (from Step 6): Lora/Lato are not shipped (visitors get Georgia / Segoe UI), and there are no image assets (hero/card photos render as gradient panels). Accept or fix before publishing.
4. **Platform choice:** GitHub Pages (recommended, repo exists) or Netlify Drop (folder only).

## Not done, by instruction

No publish, no push, no account creation, no repository creation, no spend, no passwords or keys requested or handled.
