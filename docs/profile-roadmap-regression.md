# C40CS-48 / C40CS-51 release verification
Status: NOT RUN. Record release SHA, CI URL, deployment URL, tester, date and browser before execution.

| Step | Expected | Actual/date |
|---|---|---|
| Fresh account, onboarding | Profile saved | Pending |
| View and edit profile | Changes persist | Pending |
| Upload resume, import skills, save | Normalized unique skills | Pending |
| Job match before/after import | Match reflects saved skills | Pending |
| Roadmap without profile | Onboarding prompt | Pending |
| Roadmap with known target and gaps | Ordered milestones | Pending |
| Mark in progress/done, sign out/in | Progress persists | Pending |
| Add skill or completed project | Milestone satisfied on reload | Pending |
| No gaps | Clear no-gap message | Pending |
| Unknown target | No job data message | Pending |
| Second account | Cannot read/change first account progress | Pending |
| Signed out / invalid input | Auth/validation error | Pending |
| Mobile width 375px | Readable, usable controls | Pending |

Run API CI and frontend CI on release SHA. Mutation check: temporarily rename `key` in resume response, run handoff tests, record failure, revert, rerun. The handoff suite starts from saved resume data, not binary upload; deployed upload is still required. Profile storage uses strings by existing contract, normalized at boundaries. Obtain closed Profile/Roadmap bug list from Jira, retest each and append ID, steps, expected, actual, date. C40CS-50 NUL validation: submit a target/skill containing NUL and expect 400. No complete bug export supplied. Attach screenshots and CI links; merge report into final testing documentation after verification.
