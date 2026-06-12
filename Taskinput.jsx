import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return; // prevent empty
    addTask(input);
    setInput(""); // clear input
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSubmit} disabled={!input.trim()}>
        Add
      </button>
    </div>
  );
}

export default TaskInput;