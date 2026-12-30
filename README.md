# React Hooks Deep Dive – Task Manager

## Overview

A responsive Task Manager application built using React to demonstrate advanced React Hooks concepts.

The application allows users to add, complete, delete, filter and manage tasks. Task data is persisted using browser Local Storage.

## Features

- Add new tasks.
- Mark tasks as completed or pending.
- Delete individual tasks.
- Filter tasks by All, Pending and Completed.
- View total, completed and pending task statistics.
- Clear all completed tasks.
- Persist tasks using Local Storage.
- Responsive design for mobile and desktop screens.

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Browser Local Storage

## React Hooks Implemented

### 1. useReducer

`useReducer` manages the application's task state through a reducer function.

Instead of maintaining multiple state variables for task operations, a single reducer handles different actions.

**Actions implemented:**

- `ADD_TASK` – Adds a new task.
- `TOGGLE_TASK` – Changes the completion status.
- `DELETE_TASK` – Removes a task.
- `CLEAR_COMPLETED` – Removes completed tasks.

**Syntax:**

```jsx
const [tasks, dispatch] = useReducer(
    taskReducer,
    savedTasks
);
```

The `dispatch` function sends actions to the reducer, which returns the updated state.

### 2. useMemo

`useMemo` memoizes calculated values and avoids unnecessary recalculations when dependencies have not changed.

It is used in two places:

**Filtered Tasks**

Filters the task list based on the selected category.

```jsx
const filteredTasks = useMemo(() => {
    if (filter === "completed") {
        return tasks.filter(task => task.completed);
    }

    if (filter === "pending") {
        return tasks.filter(task => !task.completed);
    }

    return tasks;
}, [tasks, filter]);
```

**Task Statistics**

Calculates total, completed and pending tasks.

```jsx
const statistics = useMemo(() => {
    const completed = tasks.filter(
        task => task.completed
    ).length;

    return {
        total: tasks.length,
        completed,
        pending: tasks.length - completed
    };
}, [tasks]);
```

The calculations are recomputed only when their respective dependencies change.

### 3. Custom Hook – useLocalStorage

A custom hook named `useLocalStorage` is created to reuse logic for storing and retrieving values from browser Local Storage.

It uses:

- `useState` to maintain the stored value.
- `useEffect` to synchronize changes with Local Storage.
- `JSON.parse()` to retrieve stored data.
- `JSON.stringify()` to save data.

**Usage:**

```jsx
const [savedTasks, setSavedTasks] = useLocalStorage(
    "react-tasks",
    initialTasks
);
```

This ensures that tasks remain available even after refreshing or reopening the application.

## Project Structure

```text
hooks-deep-dive/
│
├── src/
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project directory.

```bash
cd hooks-deep-dive
```

3. Install dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## Testing

The following functionality can be tested:

1. Add a new task and verify that it appears in the list.
2. Mark a task as completed and verify its visual status.
3. Switch between All, Pending and Completed filters.
4. Delete an individual task.
5. Clear all completed tasks.
6. Refresh the browser and verify that tasks are retained.
7. Verify that task statistics update after every operation.
8. Test the application at different screen widths.

## Learning Outcomes

- Understanding state management with `useReducer`.
- Understanding memoization with `useMemo`.
- Creating and reusing custom React Hooks.
- Managing complex state updates through reducer actions.
- Working with browser Local Storage.
- Using `useEffect` for side effects.
- Building responsive React components.