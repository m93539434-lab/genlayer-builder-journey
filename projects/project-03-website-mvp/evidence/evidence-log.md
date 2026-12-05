# Project 03 — Evidence-Based Milestone Adjudication Engine

## Project
Verified Task Tracker MVP

## Evidence Status
MANUAL BROWSER VERIFICATION COMPLETE — 12/12 REPORTED PASS

## Public Website
https://m93539434-lab.github.io/genlayer-builder-journey/

## GitHub Repository
https://github.com/m93539434-lab/genlayer-builder-journey

## Source Code Evidence

### 1. Task Creation and Validation
Source function: `addTask(title)`

The implementation trims surrounding whitespace, rejects empty titles, rejects titles exceeding 100 characters, and adds valid tasks.

### 2. Completion and Undo
Source function: `toggleTask(id)`

The function toggles a task between Pending and Completed states and updates the rendered list.

### 3. Individual Deletion
Source function: `deleteTask(id)`

The function removes the selected task and updates the task list and counters.

### 4. Task Statistics
Source function: `updateStats()`

The function calculates Total, Pending, and Completed counts from the current task array.

### 5. Clear Completed
Source function: `clearCompleted()`

The function removes completed tasks while retaining pending tasks.

Source files:
- `projects/project-03-website-mvp/index.html`
- `projects/project-03-website-mvp/script.js`
- `projects/project-03-website-mvp/style.css`

## Manual Browser Test Results

The following results were reported by the project owner after manually interacting with the deployed website.

| Test ID | Test | Observed Result | Status |
|---|---|---|---|
| M01 | Add non-empty task | Task appeared with Complete and Delete controls | PASS |
| M02 | Complete task | Task moved to Completed; action changed to Undo | PASS |
| M03 | Undo task | Task returned to Pending | PASS |
| M04 | Complete restored task again | Task moved to Completed again | PASS |
| M05 | Delete task | Selected task was removed | PASS |
| M06 | Empty input | Browser displayed "Please fill in the field"; no task created | PASS |
| M07 | Whitespace-only input | Three spaces did not create a task | PASS |
| M08 | Character limit | Input stopped accepting characters after 100 | PASS |
| M09 | Add 100-character task | Task was added successfully | PASS |
| M10 | Complete and undo 100-character task | Both state changes worked | PASS |
| M11 | Clear Completed | Completed tasks were removed; pending task remained | PASS |
| M12 | Counter consistency | 2 Total / 1 Pending / 1 Completed; after Undo: 2 / 2 / 0 | PASS |

## Test Summary

- Total manual checks: 12
- Reported PASS: 12
- Reported FAIL: 0
- Not run: 0

These are owner-reported manual browser observations, not automated test results or independent third-party verification.

## Evidence References

- Website: https://m93539434-lab.github.io/genlayer-builder-journey/
- Repository: https://github.com/m93539434-lab/genlayer-builder-journey
- HTML source: https://github.com/m93539434-lab/genlayer-builder-journey/blob/main/projects/project-03-website-mvp/index.html
- JavaScript source: https://github.com/m93539434-lab/genlayer-builder-journey/blob/main/projects/project-03-website-mvp/script.js
- Test checklist: https://github.com/m93539434-lab/genlayer-builder-journey/blob/main/projects/project-03-website-mvp/tests/test-checklist.md

## Evidence Version

Previous evidence commit:
`108f4ec71b15697c5811fc6bc131473dd41a4c73`

Evidence update commit:
`8eca705c1407bd34e42d944cf66ab08c6c49ce62`

This document is a cleanup of the evidence record. Its new Git commit must be recorded after it is committed. Do not claim that this document itself is already included in a future commit.

## Important Limitations

- Tasks are stored in browser memory only.
- Tasks reset after page refresh.
- No backend database, authentication, or cloud synchronization is implemented.
- Manual test observations were reported by the project owner.
- No independent third-party verification is claimed.
- No payment release or external financial action is implemented or authorized.

## GenLayer Submission Safety

The previous finalized assessment returned `INSUFFICIENT EVIDENCE` with score 40.

This updated evidence document is intended for a fresh Studio Simulation.

A Simulation result is not automatically a persisted contract record.

Do not execute a real Write Transaction until the updated evidence, Simulation assessment, consensus information, and fee estimate have been reviewed and explicitly approved.
### E01 — Dashboard Screenshot

- Evidence file: `evidence/screenshots/E01-task-tracker-dashboard.png`
- Commit: `231bef661ec76a2c25bdfdbe99329b61d446e49b`
- Description: Screenshot showing the deployed Task Tracker dashboard, task status controls, and task counters.
- Scope: Visual evidence of the displayed dashboard state only.
### E02 — 100-Character Task Screenshot

- Evidence file: `evidence/screenshots/E02-100-character-task.png`
- Commit: `1da066dc96d6dd3f42c1de62bd056ca1bd3350c9`
- Description: Screenshot showing a 100-character task successfully added to the deployed Task Tracker.
- Scope: Visual evidence of successful task creation at 100 characters only.
### Evidence Log Update

- Commit: `5df0fffabffe359020c576a9cf435a6cfaee76e1`
- Description: Updated evidence record with E01 and E02 references.