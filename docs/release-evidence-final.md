# Final Release Evidence (C40CS-57, C40CS-59, C40CS-63)

Engineering evidence for the final release. Fill in every `TBD` from the
release run; link each item to its Jira ticket. Modeled on
`docs/e2e-validation-sprint3.md`.

## Release identity

|                       |                                                   |
| --------------------- | ------------------------------------------------- |
| Date                  | 2026-12-10 (Pacific time) |
| Jobs fixes merge      | `56bd1d8084ec89e1ad42acbfeb7a195ad697d3a1` ([PR #8](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/pull/8)) |
| Live frontend SHA     | `aa8f94cb4d5fcc202d89fc8b6011e596a5d947c8` |
| Last successful Edge Functions SHA | `dd21420c7288b669464fe14d2643245e400a8c99` |
| Deployed frontend     | `https://career-buddy-site.careerlm.workers.dev` |
| Supabase project ref  | `kxttihnzpehrykkewdod` |
| Allowed CORS origin   | `https://career-buddy-site.careerlm.workers.dev` |
| Verification status   | Production smoke passed 16/16, and all 10 regression checks passed. Sign-off is pending a successful backend rollout for the latest `main`, merge-control evidence, and residual risk review. |

## Jobs fixes CI and production deployments

| Workflow              | Run link | Result |
| --------------------- | -------- | ------ |
| `frontend-ci`         | [PR #8 run](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48651401784) | Passed, including 7/7 Playwright tests |
| `api-ci`              | [PR #8 run](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48651401508) | Passed |
| `migrations-check`    | [PR #8 run](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48651401874) | Passed, including the demo jobs migration |
| `dependency-security` | [PR #8 run](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48651401866) | Passed |
| `deploy-functions`    | [Jobs fixes deploy](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48692868994), [latest successful deploy](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48693006790) | Passed |
| `deploy-functions`    | [Latest `main` attempt](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48695633293) | Failed at migration preview. The pending roadmap migration `20261012000005` sorts before the latest applied migration. |
| `frontend-cd`         | [Jobs fixes deploy](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48692869097), [latest deploy](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48695633413) | Passed |

PR #8 passed all eight checks at head SHA `6c167540e87a0eabf2610bde7012c2e22113d3d4`. Both production workflows deployed its merge SHA successfully. The smoke rerun below exercised the live frontend and the last successfully deployed backend listed above.

## Branch protection and merge-block proof (C40CS-72, C40CS-73)

| Item                                               | Evidence (link / screenshot) | Result |
| -------------------------------------------------- | ---------------------------- | ------ |
| `main` protection rules (required checks, reviews) | [Main Branch Protection](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/rules/29253938), [active rules on `main`](https://api.github.com/repos/P4TOO/CPSC-491-AI-Career-Buddy/rules/branches/main) | GitHub reports an active branch ruleset on the default branch, `main`. It requires one approving review and six GitHub Actions checks, and blocks branch deletion and force pushes. |
| Deliberately failing PR (which check failed)       | [Temporary PR #16](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/pull/16), [Frontend CI failure](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48709905706/job/149730302441) | The intentional assertion failed and GitHub reported `frontend` as a failed required check. |
| Merge blocked on that PR                           | [PR #16 checks](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/pull/16/checks) | While the non-draft PR was open and had no merge conflicts, GitHub reported `mergeStateStatus: BLOCKED`. Approval was also pending, and the Career Profiles RLS check independently failed because the runner could not bind Supabase port 54322. |
| Failing PR closed without merging                  | [Closed PR #16](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/pull/16) | GitHub reported `state: closed` and `merged: false`. The `required-check-proof` branch was deleted. |

## Playwright E2E (C40CS-42)

| Item                     | Link | Result |
| ------------------------ | ---- | ------ |
| Playwright run           | [PR #3 Frontend CI](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48243028548) | Passed. The E2E and artifact upload steps both succeeded. |
| Trace / report artifact  | [playwright-traces](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48243028548/artifacts/16255936904) | Downloaded and verified the HTML report and six `trace.zip` files. |
| Tests passed / total     | [Frontend job](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48243028548/job/148094538968) | 6/6 Playwright tests passed. |

## Deployed Edge Function CORS (C40CS-78)

Verified `OPTIONS` preflights on 2026-12-10 with the release smoke script. The allowed origin was `https://career-buddy-site.careerlm.workers.dev`. The unlisted origin was `https://evil.example`.

| Edge Function | Allowed origin | Unlisted origin |
| ------------- | -------------- | --------------- |
| `resume` | HTTP 200, `Access-Control-Allow-Origin` matched, `Vary` included `Origin` | HTTP 403, no `Access-Control-Allow-Origin` |
| `jobs` | HTTP 200, `Access-Control-Allow-Origin` matched, `Vary` included `Origin` | HTTP 403, no `Access-Control-Allow-Origin` |
| `profile` | HTTP 200, `Access-Control-Allow-Origin` matched, `Vary` included `Origin` | HTTP 403, no `Access-Control-Allow-Origin` |
| `projects` | HTTP 200, `Access-Control-Allow-Origin` matched, `Vary` included `Origin` | HTTP 403, no `Access-Control-Allow-Origin` |

## Smoke verification (C40CS-57, C40CS-63)

Command:

```bash
FRONTEND_URL=https://career-buddy-site.careerlm.workers.dev \
  SUPABASE_PROJECT_REF=kxttihnzpehrykkewdod bash scripts/verify-release.sh
```

Covers frontend `/`, `/signin`, `/signup`; `/health` on `resume`, `jobs`,
`profile`, `projects`; CORS preflight for the allowed origin (200, matching
`Access-Control-Allow-Origin`, `Vary: Origin`) and for `https://evil.example`
(403, no `Access-Control-Allow-Origin`); and an invalid job id returning 4xx.

Output (exit code 0):

```text
Release smoke: frontend=https://career-buddy-site.careerlm.workers.dev project=kxttihnzpehrykkewdod origin=https://career-buddy-site.careerlm.workers.dev
RESULT  CHECK                     DETAIL
------  ------------------------  ------
PASS    frontend /                200
PASS    frontend /signin          200
PASS    frontend /signup          200
PASS    resume /health            200 status=ok service=resume
PASS    jobs /health              200 status=ok service=jobs
PASS    profile /health           200 status=ok service=profile
PASS    projects /health          200 status=ok service=projects
PASS    resume CORS allowed       200 ACAO=https://career-buddy-site.careerlm.workers.dev Vary=Accept-Encoding, Origin
PASS    resume CORS untrusted     403, no ACAO
PASS    jobs CORS allowed         200 ACAO=https://career-buddy-site.careerlm.workers.dev Vary=Accept-Encoding, Origin
PASS    jobs CORS untrusted       403, no ACAO
PASS    profile CORS allowed      200 ACAO=https://career-buddy-site.careerlm.workers.dev Vary=Accept-Encoding, Origin
PASS    profile CORS untrusted    403, no ACAO
PASS    projects CORS allowed     200 ACAO=https://career-buddy-site.careerlm.workers.dev Vary=Accept-Encoding, Origin
PASS    projects CORS untrusted   403, no ACAO
PASS    jobs invalid id           400

16 checks, 0 failed.
```

The Chromium suite passed 7/7 against the deployed frontend with `PLAYWRIGHT_BASE_URL` set to the Workers URL. The suite stubs the jobs endpoint. A separate Chromium check against the live backend verified that `/jobs` returned HTTP 200 and displayed all nine demo roles.

## Jobs and Auth regression checklist (C40CS-59)

| #   | Check                                                         | Result | Notes |
| --- | ------------------------------------------------------------- | ------ | ----- |
| 1   | Sign up with a fresh account                                  | Pass | Tester reported successful signup, receipt of the verification email, and account confirmation. |
| 2   | Sign in / sign out                                            | Pass | Tester reported successful sign-in with the confirmed account and verified that `/dashboard` redirected to sign in after sign-out. |
| 3   | Signed-out users redirected from protected pages (C40CS-67)   | Pass | Chromium verified redirects from `/dashboard`, `/profile`, `/projects`, and `/onboarding`, plus the `/resume` sign-in guard. |
| 4   | Signed-out API calls return 401 (profile, projects, resume)   | Pass | Deployed endpoints returned HTTP 401 for `GET /profile`, `GET /projects`, and `POST /resume`. |
| 5   | `/jobs` lists seeded jobs (C40CS-65)                          | Pass | The deployed `/jobs` page returned HTTP 200 and displayed nine demo roles. The live API also returned nine jobs. |
| 6   | Job detail shows matched and missing skills when signed in    | Pass | After completing onboarding with React, TypeScript, CSS, and Git, the tester observed an 80% match on Junior Frontend Developer [Demo], with Accessibility listed as missing. |
| 7   | Jobs list signed out shows `matching.status: signed_out`      | Pass | Live API returned `meta.matching.status: signed_out`. |
| 8   | Unknown / non-UUID job id returns 4xx, not 500 (C40CS-66)     | Pass | An unknown valid UUID returned HTTP 404. `does-not-exist` returned HTTP 400. |
| 9   | Job with no profile shows a prompt instead of an error        | Pass | Tester reported seeing the prompt to complete onboarding before creating a career profile. |
| 10  | Résumé upload extracts the expected skills                   | Pass | Tester uploaded the fictional frontend résumé and reported that the app detected React, TypeScript, CSS, and Git. |

## Known defects and residual risks

| Item                                     | Impact | Status / mitigation | Ticket |
| ---------------------------------------- | ------ | ------------------- | ------ |
| Edge Function rate limiting | Potential service abuse | Existing risk listed in the release template. Deployment behavior unverified in this run. | Pending review |
| Fallback / rollback rehearsal | Recovery procedure unverified | Rehearsal status unverified in this run. | Pending review |
| Latest backend rollout blocked | Production Edge Functions are on an earlier successful deployment | The roadmap migration is pending and needs deployment follow-up. The live jobs smoke checks passed. | [Failed deployment run](https://github.com/P4TOO/CPSC-491-AI-Career-Buddy/actions/runs/48695633293) |

## Sign-off

- [x] All PR #8 CI checks and both deployments of the jobs fixes passed
- [ ] Latest `main` backend deployment succeeds
- [x] Smoke script exits 0 against production (16/16)
- [x] All 10 regression checks passed
- [ ] Residual risks reviewed
