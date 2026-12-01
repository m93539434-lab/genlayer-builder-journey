
"use strict";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

const totalCount = document.getElementById("total-count");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");
const clearCompletedButton = document.getElementById("clear-completed");

let tasks = [];
let nextTaskId = 1;

function updateStats() {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    totalCount.textContent = tasks.length;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
}

function renderTasks() {
    taskList.replaceChildren();

    emptyMessage.hidden = tasks.length !== 0;

    tasks.forEach(task => {
        const item = document.createElement("li");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const name = document.createElement("span");
        name.textContent = task.title;

        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.className = "complete-button";
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.setAttribute(
            "aria-label",
            `${task.completed ? "Undo" : "Complete"} ${task.title}`
        );

        completeButton.addEventListener("click", () => {
            toggleTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        item.append(name, completeButton, deleteButton);
        taskList.appendChild(item);
    });

    updateStats();
}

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

function toggleTask(id) {
    const task = tasks.find(item => item.id === id);

    if (!task) {
        return false;
    }

    task.completed = !task.completed;
    renderTasks();
    return true;
}

function deleteTask(id) {
    const originalLength = tasks.length;
    tasks = tasks.filter(task => task.id !== id);

    if (tasks.length === originalLength) {
        return false;
    }

    renderTasks();
    return true;
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    if (addTask(taskInput.value)) {
        taskInput.value = "";
        taskInput.focus();
    }
});

clearCompletedButton.addEventListener("click", clearCompleted);

renderTasks();
