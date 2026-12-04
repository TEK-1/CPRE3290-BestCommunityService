# Step 8 — Deploy Report

## Figma-fidelity remediation addendum — 4 Dec 2026

The original Figma screens were inspected with `get_design_context` and `get_screenshot`. The public shell, homepage, and Event Services, Classes, Shuttle, Help at Home, and Donations hubs were updated in the website implementation (not just in this report). The work includes locally bundled Lora 400/600 and Lato 400/700 font files, Figma logo and original photographs/icons, the browser strip/navigation/footer, home and service-hub layouts, and responsive styles. The existing hash router, forms, demo behavior, and service links remain in place.

Local verification after the changes:

- JavaScript syntax checks: pass (`ui.js`, `views.js`, `app.js`).
- Step 7 refresh check: **9/9 routes pass**, including hard refresh and storage-cleared donation form.
- Step 8 local smoke: **21 pass, 0 fail, 0 known gaps, 1 not run** (the public-only check is inapplicable to localhost).
- Updated local screenshots: [`local-home.png`](../screenshots/step8/local-home.png), [`local-classes-calendar-after-reload.png`](../screenshots/step8/local-classes-calendar-after-reload.png), and [`local-shuttle-confirmation.png`](../screenshots/step8/local-shuttle-confirmation.png).
- Updated hub comparisons: [`local-event-hub.png`](../screenshots/step8/local-event-hub.png), [`local-classes-hub.png`](../screenshots/step8/local-classes-hub.png), [`local-shuttle-hub.png`](../screenshots/step8/local-shuttle-hub.png), [`local-help-hub.png`](../screenshots/step8/local-help-hub.png), and [`local-donations-hub.png`](../screenshots/step8/local-donations-hub.png).

Follow-up link fixes correct three CTA behaviors: “Explore all services” scrolls to the directory, “View combined options” scrolls to the packages, and each service-hub prompt scrolls to its choices rather than navigating to a missing route. The updated smoke test clicks all three actions and confirms the hash route stays put. Deployed as commit `e55d2b4dad90ea800bbc20f4acc145a0eeaa0235`; workflow [47290140164](https://github.com/TEK-1/CPRE3290-BestCommunityService/actions/runs/47290140164) succeeded. Live smoke passed **22/22 checks**; all **42/42** published files match.

**Status:** **Deployed and verified**
**Date:** Fri, Dec 4, 2026 · Figma fidelity deploy (07:22 UTC)
**Deployment URL:** <https://tek-1.github.io/CPRE3290-BestCommunityService/>
**Commit SHA:** `e55d2b4dad90ea800bbc20f4acc145a0eeaa0235` (short `e55d2b4`)
**Hosting platform:** GitHub Pages, source **GitHub Actions**, HTTPS enforced
**Repository:** <https://github.com/TEK-1/CPRE3290-BestCommunityService>
**Workflow:** `.github/workflows/deploy-pages.yml` — **Deploy public site to GitHub Pages**
**Workflow run:** [47290140164](https://github.com/TEK-1/CPRE3290-BestCommunityService/actions/runs/47290140164), conclusion **success**

## 1. What was deployed

The deployment publishes **only the website files**:

```
index.html
assets/css/styles.css
assets/fonts/ (four bundled Lora/Lato weights)
assets/img/ (original Figma photos, logo, icons and illustration)
assets/js/mock-data.js
assets/js/state.js
assets/js/ui.js
assets/js/views.js
assets/js/app.js
```

The workflow assembles a `_site` folder from those files and fails the build if `docs/`, `README.md`, or `.github/` is present. Planning documents, QA reports, screenshots, and repository metadata are therefore **not** public website content.

| Artifact file | Bytes (working tree) |
|---|---:|
| `index.html` | 1,015 |
| `assets/css/styles.css` | 37,224 |
| `assets/js/mock-data.js` | 10,873 |
| `assets/js/state.js` | 2,131 |
| `assets/js/ui.js` | 19,499 |
| `assets/js/views.js` | 97,639 |
| `assets/js/app.js` | 31,770 |
| Fonts and image assets | 1,885,701 |
| **Total public site** | **2,085,852** |

GitHub Pages serves the LF-normalized versions (the repository blobs), which are slightly smaller than the CRLF working tree.

## 2. Deployment sequence

1. Verified the Git remote `origin` and branch `main`; `origin` points at `TEK-1/CPRE3290-BestCommunityService`.
2. Added the Pages workflow and the deployment smoke test.
3. Committed and pushed `e55d2b4` to `main`.
4. The first workflow attempt failed at **Configure GitHub Pages** because the repository did not have a Pages site enabled. The build and artifact assembly had succeeded.
5. The **TEK-1 owner** enabled **Settings → Pages → Build and deployment → Source: GitHub Actions**. Current deployment permission was checked: `lindsaynnw` has write access, not repository admin; the owner action was required.
6. Workflow run `47290140164` completed successfully: build, configure Pages, upload artifact, and deploy all succeeded.
7. Ran the live smoke test against the updated deployment: **22 pass, 0 fail, 0 known gaps, 0 not run**.

## 3. Live smoke-test results

**Command:**

```bash
node docs/tests/step8-smoke.js https://tek-1.github.io/CPRE3290-BestCommunityService/ live
```

**Result: 22 pass, 0 fail, 0 known gaps, 0 not run.**

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Homepage returns HTTP 200 | Pass | `200 text/html; charset=utf-8` |
| 2 | Homepage is served as HTML | Pass | `text/html; charset=utf-8` |
| 3 | All CSS and JavaScript assets load with correct MIME types | Pass | CSS `text/css`; five JS files `application/javascript`; all 200 |
| 4 | Homepage renders title, H1, main landmark and navigation | Pass | Title, H1, `#main`, 5 service links and Sign in |
| 5 | Stylesheet is applied | Pass | 1 stylesheet; body `rgb(237, 245, 232)` |
| 6 | JavaScript booted and rendered the app | Pass | 2,282 characters of rendered content |
| 7 | Header navigation reaches all five service areas | Pass | Event Services, Classes, Shuttle, Help at Home, Donations |
| 8 | Homepage and hub CTAs scroll without changing route | Pass | services/packages/hub choice targets; hash unchanged |
| 9 | No broken image requests | Pass | 12 homepage images, 0 broken |
| 10 | Design image assets are shipped | Pass | Original Figma photo and SVG assets load; no temporary Figma URLs used at runtime |
| 11 | Inner pages survive cold load and hard refresh | Pass | `/classes/calendar`, `/shuttle/ride`, `/donations/registered`, `/admin/reports`, `/help-at-home` |
| 12 | Main journey: shuttle ride reaches confirmation | Pass | `#/shuttle/ride-confirmation` |
| 13 | Main journey: confirmation shows a request reference | Pass | `SR-2087` |
| 14 | Main journey: phone number is not persisted | Pass | localStorage / sessionStorage searched |
| 15 | Main journey: request appears in the Admin portal | Pass | `SR-2087` row |
| 16 | Donation journey: anonymous gift reaches confirmation and shows $50 | Pass | `#/donations/anonymous-confirmation` |
| 17 | Donation journey: full card number and CVC are not persisted | Pass | storage searched |
| 18 | No horizontal overflow at 375 px | Pass | 375 px content in 375 px viewport |
| 19 | Internal docs and repository files are NOT published on the site | Pass | 5 checked paths all return 404 |
| 20 | Unknown direct path returns 404 (no SPA rewrite needed) | Pass | `HTTP 404` |
| 21 | No console errors during the smoke test | Pass | 0 errors |
| 22 | No failed network requests during the smoke test | Pass | 0 failures |

### Public-visibility check detail

The following paths were requested on the live site and all returned **404**:

- `/docs/qa/Step6-Test-Report.md`
- `/docs/deploy/Step8-Deploy-Report.md`
- `/README.md`
- `/.github/workflows/deploy-pages.yml`
- `/docs/screenshots/step6/app-home.png`

This confirms that internal documentation and QA material are not exposed as website content.

### Published-file integrity

All **42 published files** (`index.html` plus the complete `assets/` tree) were downloaded and compared with the local working tree after normalizing text line endings. All **42/42 SHA-256 hashes matched**. Evidence: [`docs/qa/step8-live-file-hashes.json`](../qa/step8-live-file-hashes.json).

## 4. Checks not performed / known gaps

- **Remaining screen-by-screen sign-off:** the shared public shell, homepage and five service hubs were aligned to Figma and captured. Individual form, confirmation and admin screens still need complete human visual sign-off; this is not a claim of pixel identity across every route.
- **Screen reader, colour contrast, and WCAG testing** were not performed.
- **Browsers other than Chrome** were not exercised; Firefox, Safari, Edge, and real mobile devices remain untested.
- **Real payment, email, SMS, and production-scale load** were not tested because those services are mocked.
- **Admin Reports CSV totals** were not reconciled against a manual count.
- **Class and volunteer-class registrations** still do not create Admin records.

## 5. Rollback instructions

### Roll back site content (preferred)

Revert the bad commit on `main` and push. The Pages workflow redeploys the reverted files. Do **not** force-push `main`.

```bash
git switch main
git pull
git revert <bad-commit-sha>
git push origin main
```

Watch the **Deploy public site to GitHub Pages** workflow. When it succeeds, re-run the Step 8 smoke test.

### Re-run a known-good deployment

In **Actions → Deploy public site to GitHub Pages**, open the last successful run and choose **Re-run all jobs**. This restores that run's artifact while the revert commit is prepared. Commit the revert so the next push does not reintroduce the problem.

### Restore a single file

```bash
git checkout <good-sha> -- index.html assets/css/styles.css
git add index.html assets/css/styles.css
git commit -m "Restore site files from <good-sha>"
git push origin main
```

### Take the site offline

A repository admin can set **Settings → Pages → Source: None**. The live URL returns 404 after the change propagates. To restore, select **GitHub Actions** again and run the workflow.

### Permissions

Only a repository admin can change Pages settings or take the site offline. During this deployment, `lindsaynnw` had write access; the **TEK-1** owner enabled Pages. No personal access token or secret is stored in the repository; the workflow uses `GITHUB_TOKEN`.

## 6. Evidence files

- [Live smoke JSON](../qa/step8-live-smoke.json)
- [Public artifact smoke JSON](../qa/step8-artifact-smoke.json)
- [Local source smoke JSON](../qa/step8-local-smoke.json)
- [Live file hashes](../qa/step8-live-file-hashes.json)
- [Step 6 recheck](../qa/step8-step6-recheck.json)
- [Live homepage screenshot](../screenshots/step8/live-home.png)
- Updated local Figma hub captures: [Event Services](../screenshots/step8/local-event-hub.png), [Classes](../screenshots/step8/local-classes-hub.png), [Shuttle](../screenshots/step8/local-shuttle-hub.png), [Help at Home](../screenshots/step8/local-help-hub.png), [Donations](../screenshots/step8/local-donations-hub.png)
- [Live classes calendar after reload](../screenshots/step8/live-classes-calendar-after-reload.png)
- [Live shuttle confirmation](../screenshots/step8/live-shuttle-confirmation.png)

## 7. Conclusion

The updated website is live at **<https://tek-1.github.io/CPRE3290-BestCommunityService/>** from commit `e55d2b4`. The Pages workflow succeeded, the live smoke test passed **22/22 checks**, and all **42/42 published files** match. The homepage and service-hub scroll actions were also verified not to change routes. Bundled fonts and original Figma photography are present. Remaining limitation: human visual sign-off for every individual form, confirmation, and admin screen is still pending.
