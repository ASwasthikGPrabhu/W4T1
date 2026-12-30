import { useReducer, useMemo, useState, useEffect } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

// Initial task data
const initialTasks = [
    {
        id: 1,
        title: "Learn React Hooks",
        completed: true
    },
    {
        id: 2,
        title: "Understand useReducer",
        completed: false
    },
    {
        id: 3,
        title: "Build a React project",
        completed: false
    }
];

// Reducer function
function taskReducer(state, action) {
    switch (action.type) {
        case "ADD_TASK":
            return [
                ...state,
                {
                    id: Date.now(),
                    title: action.payload,
                    completed: false
                }
            ];

        case "TOGGLE_TASK":
            return state.map(task =>
                task.id === action.payload
                    ? { ...task, completed: !task.completed }
                    : task
            );

        case "DELETE_TASK":
            return state.filter(
                task => task.id !== action.payload
            );

        case "CLEAR_COMPLETED":
            return state.filter(task => !task.completed);

        default:
            return state;
    }
}

function App() {
    // Custom hook for persistent tasks
    const [savedTasks, setSavedTasks] = useLocalStorage(
        "react-tasks",
        initialTasks
    );

    // useReducer for task management
    const [tasks, dispatch] = useReducer(
        taskReducer,
        savedTasks
    );

    // Synchronize reducer state with localStorage
    useEffect(() => {
        setSavedTasks(tasks);
    }, [tasks, setSavedTasks]);

    const [newTask, setNewTask] = useState("");
    const [filter, setFilter] = useState("all");

    // Add a new task
    const addTask = (e) => {
        e.preventDefault();

        if (!newTask.trim()) return;

        dispatch({
            type: "ADD_TASK",
            payload: newTask.trim()
        });

        setNewTask("");
    };

    // Filter tasks using useMemo
    const filteredTasks = useMemo(() => {
        if (filter === "completed") {
            return tasks.filter(task => task.completed);
        }

        if (filter === "pending") {
            return tasks.filter(task => !task.completed);
        }

        return tasks;
    }, [tasks, filter]);

    // Calculate statistics using useMemo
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

    return (
        <div className="app">
            <header className="header">
                <h1>Task Manager</h1>
                <p>Manage your tasks efficiently with React Hooks.</p>
            </header>

            <main className="container">

                {/* Statistics */}
                <section className="stats">
                    <div className="stat-card">
                        <h3>{statistics.total}</h3>
                        <p>Total Tasks</p>
                    </div>

                    <div className="stat-card">
                        <h3>{statistics.completed}</h3>
                        <p>Completed</p>
                    </div>

                    <div className="stat-card">
                        <h3>{statistics.pending}</h3>
                        <p>Pending</p>
                    </div>
                </section>

                {/* Add Task */}
                <form className="task-form" onSubmit={addTask}>
                    <input
                        type="text"
                        placeholder="Enter a new task..."
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                    />

                    <button type="submit">
                        Add Task
                    </button>
                </form>

                {/* Filters */}
                <section className="filters">
                    <button
                        className={filter === "all" ? "active" : ""}
                        onClick={() => setFilter("all")}
                    >
                        All
                    </button>

                    <button
                        className={filter === "pending" ? "active" : ""}
                        onClick={() => setFilter("pending")}
                    >
                        Pending
                    </button>

                    <button
                        className={filter === "completed" ? "active" : ""}
                        onClick={() => setFilter("completed")}
                    >
                        Completed
                    </button>
                </section>

                {/* Task List */}
                <section className="task-list">
                    {filteredTasks.length === 0 ? (
                        <p className="empty">
                            No tasks found.
                        </p>
                    ) : (
                        filteredTasks.map(task => (
                            <div className="task-item" key={task.id}>

                                <div className="task-info">
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() =>
                                            dispatch({
                                                type: "TOGGLE_TASK",
                                                payload: task.id
                                            })
                                        }
                                    />

                                    <span
                                        className={
                                            task.completed
                                                ? "completed"
                                                : ""
                                        }
                                    >
                                        {task.title}
                                    </span>
                                </div>

                                <button
                                    className="delete-btn"
                                    onClick={() =>
                                        dispatch({
                                            type: "DELETE_TASK",
                                            payload: task.id
                                        })
                                    }
                                >
                                    Delete
                                </button>

                            </div>
                        ))
                    )}
                </section>

                {/* Clear Completed */}
                <button
                    className="clear-btn"
                    onClick={() =>
                        dispatch({ type: "CLEAR_COMPLETED" })
                    }
                    disabled={statistics.completed === 0}
                >
                    Clear Completed Tasks
                </button>

            </main>
        </div>
    );
}

export default App;