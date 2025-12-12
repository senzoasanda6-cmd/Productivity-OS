// components/apps/TasksApp.jsx
import { useState } from "react";
import { useTasksStore } from "../../stores/useTasksStore";

const TasksApp = () => {
  const [newTask, setNewTask] = useState("");
  const { tasks, addTask, toggleTask, deleteTask } = useTasksStore();

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      addTask(newTask);
      setNewTask("");
    }
  };

  return (
    <div className="tasks-app">
      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          autoFocus
        />
        <button type="submit">Add</button>
      </form>

      <div className="tasks-list">
        {tasks.map((task) => (
          <div key={task.id} className={`task-item ${task.done ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span className="task-text">{task.text}</span>
            <button className="delete-task" onClick={() => deleteTask(task.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
