import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false); // ✅ important flag

  // ✅ Load from localStorage (runs once)
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
    setIsLoaded(true); // mark as loaded
  }, []);

  // ✅ Save to localStorage (only after load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // ➕ Add Task
  function handleAdd() {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  }

  // ❌ Delete Task
  function handleDelete(indexToDelete) {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  }

  // ✅ Toggle Done / Undone
  function toggleComplete(indexToToggle) {
    const updatedTasks = tasks.map((t, index) => {
      if (index === indexToToggle) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });

    setTasks(updatedTasks);
  }

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-section">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />

        <button
          className="add-btn"
          onClick={handleAdd}
          disabled={!task.trim()}
        >
          Add
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index} className="task-item">
            <span className={t.completed ? "completed" : ""}>
              {t.text}
            </span>

            <div className="buttons">
              <button onClick={() => toggleComplete(index)}>
                {t.completed ? "Undone" : "Done"}
              </button>

              <button onClick={() => handleDelete(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;