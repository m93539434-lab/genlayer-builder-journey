# MVP Test Checklist

**Status: MANUAL TESTING COMPLETE**

All results below are based on manual browser testing of the live GitHub Pages website by the project owner.

Website: https://m93539434-lab.github.io/genlayer-builder-journey/

## Manual Browser Test Results

| Test ID | Test | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| M01 | Add a task with a non-empty title | Task appears in the task list | Task appeared with Complete and Delete controls | PASS |
| M02 | Complete a pending task | Task moves to Completed | Task moved to Completed and the action changed to Undo | PASS |
| M03 | Undo a completed task | Task returns to Pending | Task returned to Pending; Complete became available again | PASS |
| M04 | Complete the restored task again | Task moves to Completed again | Task moved to Completed again | PASS |
| M05 | Delete a task | Selected task is removed | Task was removed; counters returned to zero when the list was empty | PASS |
| M06 | Submit an empty task | Empty task is rejected | Browser displayed "Please fill in the field"; no task was added | PASS |
| M07 | Submit whitespace-only input | No empty or whitespace-only task is added | Three spaces did not create a task; no validation message appeared | PASS |
| M08 | Enter more than 100 characters | Input is limited to 100 characters | Input stopped accepting characters after 100 | PASS |
| M09 | Add a 100-character task | Valid task is accepted | Task was added successfully | PASS |
| M10 | Complete and undo the 100-character task | Task state changes correctly | Complete moved it to Completed; Undo restored it to Pending | PASS |
| M11 | Clear Completed | Completed tasks are removed | Completed task(s) were cleared; a remaining Pending task was observed afterward | PASS |
| M12 | Verify task counters during state changes | Total = Pending + Completed | Observed: 2 Total / 1 Pending / 1 Completed; after Undo: 2 Total / 2 Pending / 0 Completed | PASS |

## Test Summary

- Total tests: 12
- Passed: 12
- Failed: 0
- Not run: 0

## Manual Verification Notes

- Empty input validation displayed: "Please fill in the field".
- Whitespace-only input did not create a task. No validation message was observed for this case.
- The input limit was observed at 100 characters.
- Complete and Undo worked repeatedly during manual testing.
- Delete removed the selected task.
- Clear Completed removed completed task(s).
- Task counters matched the reported task states during the observed transitions.

## Verification Method

These results represent manual browser observations performed by the project owner on the live website. They are not automated browser-test results or independent third-party verification.

## Scope and Limitations

- No backend persistence is claimed.
- No authentication is claimed.
- No cloud synchronization is claimed.
- Data retention after a browser refresh has not been verified.
- This checklist records observed website behavior only.