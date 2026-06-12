import React from "react";

function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <h3>Stats</h3>
      <p>Total Tasks: {total}</p>
      <p>Completed Tasks: {completed}</p>
    </div>
  );
}

export default Stats;