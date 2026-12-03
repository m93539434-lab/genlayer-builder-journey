
# MVP Test Checklist

Status: TESTING COMPLETE

All results below are based on manual testing of the live website.

| ID | Test | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| T01 | Open index.html | Main page loads | Live website opened successfully | PASS |
| T02 | Add a task | Task appears in list | Task appeared in the task list | PASS |
| T03 | Add empty task | Empty task is rejected | Empty submission was blocked | PASS |
| T04 | Complete a task | Task becomes completed | Task moved to Completed count | PASS |
| T05 | Undo a task | Task becomes pending | Task moved back to Pending count | PASS |
| T06 | Delete a task | Task disappears | Task disappeared and all counts became zero | PASS |
| T07 | Check task statistics | Counts are correct | Total, Pending and Completed counts updated correctly | PASS |
| T08 | Clear completed tasks | Completed tasks are removed | Completed task was cleared and all counts became zero | PASS |
| T09 | Add task with surrounding spaces | Extra spaces are trimmed | Task appeared as Test Spaces | PASS |
| T10 | Add task over 100 characters | Input limit prevents characters beyond 100 | 101-character test was limited to 100 characters | PASS |

## Test Summary

- Total tests: 10
- Passed: 10
- Failed: 0
- Not run: 0

## Notes

- T10 was verified using a 101-character test string.
- The browser input maxlength and JavaScript validation enforce the 100-character limit.
- Tests were performed manually on the live GitHub Pages website.

## Project 03 — Additional Manual Browser Verification

Website: https://m93539434-lab.github.io/genlayer-builder-journey/

Verification method: Manual browser testing by the project owner.
Results below reflect the owner's direct observations.

| Test ID | Test | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| M01 | Add a task with a non-empty title | Task appears in the task list | Task appeared with Complete and Delete controls | PASS |
| M02 | Complete a pending task | Task moves to Completed | Task moved to Completed and the action changed to Undo | PASS |
| M03 | Undo a completed task | Task returns to Pending | Task returned to Pending; Complete became available again | PASS |
| M04 | Complete the restored task again | Task moves to Completed again | Task moved to Completed again | PASS |
| M05 | Delete a task | Task is removed from the list | Task was removed; counters returned to zero when the list was empty | PASS |
| M06 | Submit an empty task | Empty task is rejected | Browser displayed "Please fill in the field"; no task was added | PASS |
| M07 | Submit whitespace-only input | No empty/whitespace task is added | Three spaces did not create a task; no message appeared | PASS |
| M08 | Enter more than 100 characters | Input is limited to 100 characters | Input stopped accepting characters after 100 | PASS |
| M09 | Add a 100-character task | Valid task is accepted | Task was added successfully | PASS |
| M10 | Complete and undo the 100-character task | Task state changes correctly | Complete moved it to Completed; Undo restored it to Pending | PASS |
| M11 | Clear Completed | Completed tasks are removed | Completed task(s) were cleared; a remaining Pending task was observed afterward | PASS |
| M12 | Verify task counters during state changes | Total = Pending + Completed | Observed: 2 Total / 1 Pending / 1 Completed; after Undo: 2 Total / 2 Pending / 0 Completed | PASS |

### Manual Verification Notes

- Empty input validation displayed: "Please fill in the field".
- Whitespace-only input did not create a task. No validation message was observed for this case.
- The input limit was observed at 100 characters.
- Complete and Undo worked repeatedly during manual testing.
- Delete removed the selected task.
- Clear Completed removed completed task(s).
- The counters matched the reported task states during the observed transitions.

### Scope and Limitations

These are manual browser observations, not automated browser-test results.
No claim is made here about backend persistence, authentication, cloud synchronization, or data retention after a browser refresh.
