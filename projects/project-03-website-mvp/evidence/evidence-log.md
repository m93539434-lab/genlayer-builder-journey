# Project 03 MVP Evidence Log

## Project

Simple Task Tracker MVP

## Evidence Status

WEBSITE LIVE — MANUAL TESTING COMPLETE

## Public Website

https://m93539434-lab.github.io/genlayer-builder-journey/

## GitHub Repository

https://github.com/m93539434-lab/genlayer-builder-journey

## Source Code Evidence

### 1. Task Creation

Source function: `addTask(title)`

```javascript
function addTask(title) {
    const cleanTitle = title.trim();

    if (!cleanTitle || cleanTitle.length > 100) {
        return false;
    }

    tasks.push({
        id: nextTaskId++,
        title: cleanTitle,
        completed: false
    });

    renderTasks();
    return true;
}
```

This function trims the task title, rejects empty titles, rejects titles longer than 100 characters, and adds valid tasks.

### 2. Task Completion and Undo

Source function: `toggleTask(id)`

```javascript
function toggleTask(id) {
    const task = tasks.find(item => item.id === id);

    if (!task) {
        return false;
    }

    task.completed = !task.completed;
    renderTasks();
    return true;
}
```

This function toggles a task between completed and pending states.

### 3. Task Deletion

Source function: `deleteTask(id)`

```javascript
function deleteTask(id) {
    const originalLength = tasks.length;
    tasks = tasks.filter(task => task.id !== id);

    if (tasks.length === originalLength) {
        return false;
    }

    renderTasks();
    return true;
}
```

This function removes the selected task.

### 4. Statistics

Source function: `updateStats()`

```javascript
function updateStats() {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    totalCount.textContent = tasks.length;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
}
```

This function calculates and displays total, pending, and completed task counts.

### 5. Clear Completed Tasks

Source function: `clearCompleted()`

```javascript
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
}
```

This function removes completed tasks and keeps pending tasks.

## Manual Test Results

All ten tests were manually performed on the deployed website.

| Test ID | Test | Expected and observed result | Status |
|---|---|---|---|
| T01 | Open website | Website loaded successfully in the browser | PASS |
| T02 | Add task | A valid task appeared in the task list | PASS |
| T03 | Empty task rejection | Empty task was not added | PASS |
| T04 | Complete task | Task changed to completed state | PASS |
| T05 | Undo completion | Completed task returned to pending state | PASS |
| T06 | Delete task | Selected task was removed | PASS |
| T07 | Statistics | Total, pending, and completed counters updated correctly | PASS |
| T08 | Clear completed | Completed tasks were removed | PASS |
| T09 | Whitespace handling | Leading and trailing spaces were trimmed from the task title | PASS |
| T10 | 100-character limit | Input was limited to 100 characters; the 101st character was not accepted | PASS |

## Test Summary

- Total tests: 10
- Passed: 10
- Failed: 0
- Not run: 0

Detailed checklist:

`projects/project-03-website-mvp/tests/test-checklist.md`

## GitHub Evidence Commit

Commit message:

`Record Project 03 MVP manual test results`

Commit SHA:

`f194472a05caf3fa1afd17d587fd0e676ee59bbc`

Commit URL:

https://github.com/m93539434-lab/genlayer-builder-journey/commit/f194472a05caf3fa1afd17d587fd0e676ee59bbc

## Evidence References

- Website: https://m93539434-lab.github.io/genlayer-builder-journey/
- Repository: https://github.com/m93539434-lab/genlayer-builder-journey
- HTML source: https://github.com/m93539434-lab/genlayer-builder-journey/blob/main/projects/project-03-website-mvp/index.html
- JavaScript source: https://github.com/m93539434-lab/genlayer-builder-journey/blob/main/projects/project-03-website-mvp/script.js
- Test checklist: https://github.com/m93539434-lab/genlayer-builder-journey/blob/main/projects/project-03-website-mvp/tests/test-checklist.md
- Previous evidence commit: https://github.com/m93539434-lab/genlayer-builder-journey/commit/f194472a05caf3fa1afd17d587fd0e676ee59bbc

## Important Limitations

- Tasks are stored in browser memory only.
- Tasks reset when the page is refreshed.
- No backend database or user authentication is implemented.
- The manual test results are user-performed observations, not independent third-party verification.
- These website tests do not prove full GenLayer network consensus.
- No payment release or external financial action is authorized by this evidence.

## Next Stage

Use the website URL, source-code excerpts, test observations, and GitHub commit as evidence for the Project 03 Milestone Adjudicator simulation.

Do not execute a real write transaction until the simulation result, consensus status, and transaction fee have been reviewed and explicitly approved.