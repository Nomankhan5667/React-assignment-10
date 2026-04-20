import React from "react";
import "./TaskCard.css";

const TaskCard = ({ id, title, description, priority, onDelete, children }) => {
  // Challenge: Color badge for priority
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "#ef4444";
      case "Medium":
        return "#f59e0b";
      case "Low":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "High":
        return "🔴";
      case "Medium":
        return "🟡";
      case "Low":
        return "🟢";
      default:
        return "⚪";
    }
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3 className="task-title">{title}</h3>
        {/* Challenge: Task delete button */}
        <button onClick={onDelete} className="delete-btn" title="Delete task">
          ✕
        </button>
      </div>

      <p className="task-description">{description}</p>

      {/* Challenge: Color badge for priority */}
      <div className="task-priority">
        <span
          className="priority-badge"
          style={{ backgroundColor: getPriorityColor(priority) }}
        >
          {getPriorityIcon(priority)} {priority} Priority
        </span>
      </div>

      {/* Task 6: Children props */}
      {children && <div className="task-children">{children}</div>}
    </div>
  );
};

export default TaskCard;
