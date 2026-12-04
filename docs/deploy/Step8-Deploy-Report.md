# Step 8 — Deploy Report

## Figma-fidelity remediation addendum — 4 Dec 2026

The original Figma screens were inspected with `get_design_context` and `get_screenshot`. The public shell, homepage, and Event Services, Classes, Shuttle, Help at Home, and Donations hubs were updated in the website implementation (not just in this report). The work includes locally bundled Lora 400/600 and Lato 400/700 font files, Figma logo and original photographs/icons, the browser strip/navigation/footer, home and service-hub layouts, and responsive styles. The existing hash router, forms, demo behavior, and service links remain in place.

Local verification after the changes:

- JavaScript syntax checks: pass (`ui.js`, `views.js`, `app.js`).
- Step 7 refresh check: **9/9 routes pass**, including hard refresh and storage-cleared donation form.
- Step 8 local smoke: **20 pass, 0 fail, 0 known gaps, 1 not run** (the public-only check is inapplicable to localhost).
- Updated local screenshots: [`local-home.png`](../screenshots/step8/local-home.png), [`local-classes-calendar-after-reload.png`](../screenshots/step8/local-classes-calendar-after-reload.png), and [`local-shuttle-confirmation.png`](../screenshots/step8/local-shuttle-confirmation.png).
- Updated hub comparisons: [`local-event-hub.png`](../screenshots/step8/local-event-hub.png), [`local-classes-hub.png`](../screenshots/step8/local-classes-hub.png), [`local-shuttle-hub.png`](../screenshots/step8/local-shuttle-hub.png), [`local-help-hub.png`](../screenshots/step8/local-help-hub.png), and [`local-donations-hub.png`](../screenshots/step8/local-donations-hub.png).

The revised site has not yet been deployed/verified live. Do not treat the earlier deployment evidence below as verification of these new files; replace this addendum with the actual workflow run and live smoke results after deployment.

**Status:** **Deployed and verified**
**Date:** Fri, Dec 4, 2026 · 00:01–00:29 CST (06:01–06:29 UTC)
**Deployment URL:** <https://tek-1.github.io/CPRE3290-BestCommunityService/>
**Commit SHA:** `7809fbb2d3c13e236e15e845efce8d595f90f54e` (short `7809fbb`)
**Hosting platform:** GitHub Pages, source **GitHub Actions**, HTTPS enforced
**Repository:** <https://github.com/TEK-1/CPRE3290-BestCommunityService>
**Workflow:** `.github/workflows/deploy-pages.yml` — **Deploy public site to GitHub Pages**
**Workflow run:** [47278138807](https://github.com/TEK-1/CPRE3290-BestCommunityService/actions/runs/47278138807), attempt 2, conclusion **success**

## 1. What was deployed

The deployment publishes **only the website files**:

```
index.html
assets/css/styles.css
assets/js/mock-data.js
assets/js/state.js
assets/js/ui.js
assets/js/views.js
assets/js/app.js
```

The workflow assembles a `_site` folder from those files and fails the build if `docs/`, `README.md`, or `.github/` is present. Planning documents, QA reports, screenshots, and repository metadata are therefore **not** public website content.

| Artifact file | Bytes (working tree) |
|---|---:|
| `index.html` | 820 |
| `assets/css/styles.css` | 27,114 |
| `assets/js/mock-data.js` | 10,873 |
| `assets/js/state.js` | 2,131 |
| `assets/js/ui.js` | 20,520 |
| `assets/js/views.js` | 100,226 |
| `assets/js/app.js` | 31,770 |
| **Total** | **193,454** |

GitHub Pages serves the LF-normalized versions (the repository blobs), which are slightly smaller than the CRLF working tree.

## 2. Deployment sequence

1. Verified the Git remote `origin` and branch `main`; `origin` points at `TEK-1/CPRE3290-BestCommunityService`.
2. Added the Pages workflow and the deployment smoke test.
3. Committed and pushed `7809fbb` to `main`.
4. The first workflow attempt failed at **Configure GitHub Pages** because the repository did not have a Pages site enabled. The build and artifact assembly had succeeded.
5. The **TEK-1 owner** enabled **Settings → Pages → Build and deployment → Source: GitHub Actions**. Current deployment permission was checked: `lindsaynnw` has write access, not repository admin; the owner action was required.
6. Re-ran failed jobs. Run `47278138807` attempt 2 succeeded: build ✓, configure Pages ✓, upload artifact ✓, deploy ✓.
7. Ran the live smoke test against the deployed URL and verified that the published files match the repository content.

## 3. Live smoke-test results

**Command:**

```bash
node docs/tests/step8-smoke.js https://tek-1.github.io/CPRE3290-BestCommunityService/ live
```

**Result: 20 pass, 0 fail, 1 known gap, 0 not run.**

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Homepage returns HTTP 200 | Pass | `200 text/html; charset=utf-8` |
| 2 | Homepage is served as HTML | Pass | `text/html; charset=utf-8` |
| 3 | All CSS and JavaScript assets load with correct MIME types | Pass | CSS `text/css`; five JS files `application/javascript`; all 200 |
| 4 | Homepage renders title, H1, main landmark and navigation | Pass | Title, H1, `#main`, 7 nav links |
| 5 | Stylesheet is applied | Pass | 1 stylesheet; body `rgb(237, 245, 232)` |
| 6 | JavaScript booted and rendered the app | Pass | 2,282 characters of rendered content |
| 7 | Header navigation reaches all five service areas | Pass | Event Services, Classes, Shuttle, Help at Home, Donations |
| 8 | No broken image requests | Pass | 0 `<img>` elements, 0 broken |
| 9 | Design image assets are shipped | **Known gap** | 0 image files; Step 6 limitation; gradient panels used |
| 10 | Inner pages survive cold load and hard refresh | Pass | `/classes/calendar`, `/shuttle/ride`, `/donations/registered`, `/admin/reports`, `/help-at-home` |
| 11 | Main journey: shuttle ride reaches confirmation | Pass | `#/shuttle/ride-confirmation` |
| 12 | Main journey: confirmation shows a request reference | Pass | `SR-2087` |
| 13 | Main journey: phone number is not persisted | Pass | localStorage / sessionStorage searched |
| 14 | Main journey: request appears in the Admin portal | Pass | `SR-2087` row |
| 15 | Donation journey: anonymous gift reaches confirmation and shows $50 | Pass | `#/donations/anonymous-confirmation` |
| 16 | Donation journey: full card number and CVC are not persisted | Pass | storage searched |
| 17 | No horizontal overflow at 375 px | Pass | 375 px content in 375 px viewport |
| 18 | Internal docs and repository files are NOT published on the site | Pass | 5 checked paths all return 404 |
| 19 | Unknown direct path returns 404 (no SPA rewrite needed) | Pass | `HTTP 404` |
| 20 | No console errors during the smoke test | Pass | 0 errors |
| 21 | No failed network requests during the smoke test | Pass | 0 failures |

### Public-visibility check detail

The following paths were requested on the live site and all returned **404**:

- `/docs/qa/Step6-Test-Report.md`
- `/docs/deploy/Step8-Deploy-Report.md`
- `/README.md`
- `/.github/workflows/deploy-pages.yml`
- `/docs/screenshots/step6/app-home.png`

This confirms that internal documentation and QA material are not exposed as website content.

### Published-file integrity

All seven published files were downloaded and compared with the local working tree after normalizing CRLF to LF. All **7/7 SHA-256 hashes matched**. Evidence: [`docs/qa/step8-live-file-hashes.json`](../qa/step8-live-file-hashes.json).

## 4. Checks not performed / known gaps

- **Visual sign-off against Figma** was not performed by a human. Automated pixel comparisons are informational; the donations hub had the largest divergence (32.5%) in Step 6.
- **Fonts:** Lora and Lato are declared in CSS but no font files or imports are shipped. The live site uses Georgia / Segoe UI fallbacks. This is a known Step 6 failure.
- **Images:** no image assets are shipped; hero and card photography renders as gradient panels. The smoke test records this as a known gap, not a deployment regression.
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
- [Live classes calendar after reload](../screenshots/step8/live-classes-calendar-after-reload.png)
- [Live shuttle confirmation](../screenshots/step8/live-shuttle-confirmation.png)

## 7. Conclusion

The website is live at **<https://tek-1.github.io/CPRE3290-BestCommunityService/>** from commit `7809fbb`. All deployment-critical checks passed on the live URL. The only open check is the pre-existing design gap that no image assets are shipped; it is documented in the Step 6 report and the handoff.
