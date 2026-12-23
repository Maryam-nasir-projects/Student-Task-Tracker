
// Validate Student Task Tracker data

function checkTask(body, forUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Send a valid JSON body";
  }

  const fields = ["title", "priority", "dueDate"];

  for (const field of fields) {
    if (!forUpdate || body[field] !== undefined) {
      if (
        typeof body[field] !== "string" ||
        body[field].trim() === ""
      ) {
        return field + " is required and cannot be empty";
      }
    }
  }

  if (body.description !== undefined &&
      typeof body.description !== "string") {
    return "Description must be text";
  }

  if (body.priority !== undefined &&
      !["Low", "Medium", "High"].includes(body.priority)) {
    return "Priority must be Low, Medium or High";
  }

  if (body.status !== undefined &&
      !["Pending", "Done"].includes(body.status)) {
    return "Status must be Pending or Done";
  }

  if (body.dueDate !== undefined) {
    const date = body.dueDate;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        Number.isNaN(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date) {
      return "Due date must be a valid date (YYYY-MM-DD)";
    }
  }

  return null;
}

module.exports = { checkTask };