import React, { useState } from "react";
import Header from "./components/Header";
import Board from "./components/Board";
import "./App.css";

const App = () => {
  // Task 8: Store tasks in array
  const [tasks, setTasks] = useState({
    todo: [
      {
        id: 1,
        title: "Design Login Page",
        description: "Create responsive login UI with validation",
        priority: "High",
      },
      {
        id: 2,
        title: "Setup API Integration",
        description: "Connect frontend with backend APIs",
        priority: "Medium",
      },
      {
        id: 3,
        title: "Write Documentation",
        description: "Document all API endpoints",
        priority: "Low",
      },
    ],
    inprogress: [
      {
        id: 4,
        title: "Build Dashboard",
        description: "Create admin dashboard with charts",
        priority: "High",
      },
      {
        id: 5,
        title: "Fix Navigation Bug",
        description: "Resolve mobile menu issue",
        priority: "Medium",
      },
    ],
    done: [
      {
        id: 6,
        title: "Project Setup",
        description: "Initialize React app",
        priority: "Low",
      },
      {
        id: 7,
        title: "Design System",
        description: "Create color palette",
        priority: "Medium",
      },
    ],
  });

  // Task 7: Add new task to a column
  const addTask = (columnId, taskTitle, taskDescription, taskPriority) => {
    if (!taskTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      description: taskDescription || "No description",
      priority: taskPriority || "Medium",
    };

    setTasks((prev) => ({
      ...prev,
      [columnId]: [...prev[columnId], newTask],
    }));
  };

  // Challenge: Delete task
  const deleteTask = (columnId, taskId) => {
    setTasks((prev) => ({
      ...prev,
      [columnId]: prev[columnId].filter((task) => task.id !== taskId),
    }));
  };

  return (
    <div className="app">
      <Header />
      <Board tasks={tasks} onAddTask={addTask} onDeleteTask={deleteTask} />
    </div>
  );
};

export default App;
