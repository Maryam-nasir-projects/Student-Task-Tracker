const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.message || "Something went wrong");

  return data;
}

export const getTasks = () => request("/api/tasks");

export const createTask = (task) =>
  request("/api/tasks", {
    method: "POST",
    body: JSON.stringify(task)
  });

export const updateTask = (id, changes) =>
  request("/api/tasks/" + id, {
    method: "PATCH",
    body: JSON.stringify(changes)
  });

export const deleteTask = (id) =>
  request("/api/tasks/" + id, { method: "DELETE" });
