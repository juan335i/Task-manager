import React, { useState } from "react";
import Header from "./Header";
import TaskInput from "./Taskinput";
import TaskList from "./Tasklist";
import Stats from "./Stats";

function App() {
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = (text) => {
    const newTask = {
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]); // no mutation
  };

  // Toggle Completion
  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app">
      <Header />
      <TaskInput addTask={addTask} />
      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />
      <Stats tasks={tasks} />
    </div>
  );
}

export default App;