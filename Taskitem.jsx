import React from "react";

function TaskItem({ task, index, toggleTask, deleteTask }) {
  return (
    <div className="task-item">
      <span
        onClick={() => toggleTask(index)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {task.text}
      </span>

      <button onClick={() => deleteTask(index)}>Delete</button>
    </div>
  );
}

export default TaskItem;