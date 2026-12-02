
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
