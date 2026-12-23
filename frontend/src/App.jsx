
import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
  status: "Pending"
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadTasks() {
    try {
      setLoading(true);
      setError("");
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : data.tasks || []);
    } catch (err) {
      setError("Could not load tasks: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function changeField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!form.title.trim() || !form.dueDate) {
      setError("Please enter a task title and due date.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await updateTask(editingId, form);
        setMessage("Task updated successfully.");
      } else {
        await createTask(form);
        setMessage("Task added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(task) {
    setEditingId(task.id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      dueDate: String(task.dueDate || "").slice(0, 10),
      status: task.status || "Pending"
    });
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggleStatus(task) {
    try {
      setError("");
      await updateTask(task.id, {
        status: task.status === "Done" ? "Pending" : "Done"
      });
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    try {
      setError("");
      await deleteTask(task.id);
      setMessage("Task deleted successfully.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  const pending = tasks.filter(t => t.status === "Pending").length;
  const completed = tasks.filter(t => t.status === "Done").length;

  const visibleTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page">
      <header className="header">
        <div>
          <p className="eyebrow">YOUR PERSONAL PRODUCTIVITY SPACE</p>
          <h1>Student Task Tracker</h1>
          <p className="note">Plan your work. Track your progress. Reach your goals.</p>
        </div>
        <span className="badge">{tasks.length} Total Tasks</span>
      </header>

      <section className="stats">
        <div className="stat-card">
          <span>Total Tasks</span>
          <strong>{tasks.length}</strong>
        </div>
        <div className="stat-card">
          <span>Pending</span>
          <strong>{pending}</strong>
        </div>
        <div className="stat-card">
          <span>Completed</span>
          <strong>{completed}</strong>
        </div>
      </section>

      <section className="form-section">
        <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Task Title *
            <input
              name="title"
              value={form.title}
              onChange={changeField}
              placeholder="e.g. Complete assignment"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={changeField}
              placeholder="Write task details..."
              rows="3"
            />
          </label>

          <div className="form-row">
            <label>
              Priority
              <select name="priority" value={form.priority} onChange={changeField}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>

            <label>
              Due Date *
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={changeField}
                required
              />
            </label>
          </div>

          <div className="form-actions">
            <button disabled={saving} type="submit">
              {saving ? "Saving..." : editingId ? "Update Task" : "Add Task"}
            </button>
            {editingId && (
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {error && <p className="error notice">{error}</p>}
      {message && <p className="success notice">{message}</p>}

      <section className="task-section">
        <div className="section-heading">
          <div>
            <h2>Your Tasks</h2>
            <p className="note">Manage your daily academic work.</p>
          </div>
        </div>

        <div className="filters">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tasks..."
          />
          {["All", "Pending", "Done"].map(option => (
            <button
              key={option}
              type="button"
              className={filter === option ? "chip on" : "chip"}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="note">Loading tasks...</p>
        ) : visibleTasks.length === 0 ? (
          <div className="empty">
            <h3>No tasks found</h3>
            <p>Try another search or add a new task.</p>
          </div>
        ) : (
          <div className="list">
            {visibleTasks.map(task => (
              <article className="card" key={task.id}>
                <div className="task-info">
                  <div className="task-title-row">
                    <h3>{task.title}</h3>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                  <p>{task.description || "No description provided."}</p>
                  <small>Due: {String(task.dueDate).slice(0, 10)}</small>
                  <span className={task.status === "Done" ? "status done" : "status pending"}>
                    {task.status}
                  </span>
                </div>

                <div className="actions">
                  <button className="ghost" onClick={() => toggleStatus(task)}>
                    Mark {task.status === "Done" ? "Pending" : "Done"}
                  </button>
                  <button className="ghost" onClick={() => startEdit(task)}>
                    Edit
                  </button>
                  <button className="danger" onClick={() => handleDelete(task)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <footer>Student Task Tracker · Stay organized, stay productive.</footer>
    </div>
  );
}
