import React, { useState } from "react";
import TaskCard from "./TaskCard";
import "./Column.css";

const Column = ({ id, title, color, tasks, onAddTask, onDeleteTask }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");

  // Task 7: Handle add task
  const handleAddTask = () => {
    if (newTitle.trim()) {
      onAddTask(id, newTitle, newDescription, newPriority);
      setNewTitle("");
      setNewDescription("");
      setNewPriority("Medium");
      setIsAdding(false);
    }
  };

  const handleCancel = () => {
    setNewTitle("");
    setNewDescription("");
    setNewPriority("Medium");
    setIsAdding(false);
  };

  return (
    <div className="column" style={{ borderTop: `4px solid ${color}` }}>
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        {/* Challenge: Task counter */}
        <span className="task-count" style={{ background: color }}>
          {tasks.length}
        </span>
      </div>

      <div className="tasks-list">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            id={task.id}
            title={task.title}
            description={task.description}
            priority={task.priority}
            onDelete={() => onDeleteTask(id, task.id)}
          >
            {/* Task 6: Children props */}
            <div className="task-footer">
              <span className="task-id">ID: {task.id}</span>
            </div>
          </TaskCard>
        ))}

        {tasks.length === 0 && (
          <div className="empty-column">
            <p>No tasks yet</p>
          </div>
        )}
      </div>

      {/* Task 7: Add Task button with form */}
      {isAdding ? (
        <div className="add-task-form">
          <input
            type="text"
            placeholder="Task title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="form-input"
            autoFocus
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="form-input"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            className="form-select"
          >
            <option value="High">🔴 High Priority</option>
            <option value="Medium">🟡 Medium Priority</option>
            <option value="Low">🟢 Low Priority</option>
          </select> 
          <div className="form-buttons">
            <button onClick={handleAddTask} className="btn-add">
              Add
            </button>
            <button onClick={handleCancel} className="btn-cancel">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          className="add-task-btn"
          onClick={() => setIsAdding(true)}
          style={{ background: color }}
        >
          + Add Task
        </button>
      )}
    </div>
  );
};

export default Column;
