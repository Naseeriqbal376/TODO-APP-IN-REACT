
import React, { useState } from "react";

function App() {

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Add and Update Task
  const handleSubmit = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      setTasks(tasks.map(task =>
        task.id === editId
          ? { ...task, text: input }
          : task
      ));
      setEditId(null);
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          text: input,
          completed: false
        }
      ]);
    }

    setInput("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Edit Task
  const editTask = (task) => {
    setInput(task.text);
    setEditId(task.id);
  };

  // Complete Task
  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  return (
    <div style={styles.container}>
      <h1>My To-Do App</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {editId !== null ? "Update" : "Add Task"}
      </button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              onClick={() => toggleComplete(task.id)}
              style={{
                textDecoration: task.completed
                  ? "line-through"
                  : "none",
                cursor: "pointer"
              }}
            >
              {task.text}
            </span>

            <button onClick={() => editTask(task)}>
              Edit
            </button>

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial"
  }
};

export default App;
