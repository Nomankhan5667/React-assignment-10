import React from "react";
import Column from "./Column";
import "./Board.css";

const Board = ({ tasks, onAddTask, onDeleteTask }) => {
  const columns = [
    { id: "todo", title: "📝 To Do", color: "#f59e0b" },
    { id: "inprogress", title: "⚡ In Progress", color: "#3b82f6" },
    { id: "done", title: "✅ Done", color: "#10b981" },
  ];

  return (
    <div className="board">
      <div className="board-grid">
        {columns.map((column) => (
          <Column
            key={column.id}
            id={column.id}
            title={column.title}
            color={column.color}
            tasks={tasks[column.id]}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default Board;
