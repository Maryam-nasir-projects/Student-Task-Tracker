
const express = require("express");
const router = express.Router();
const supabase = require("../db");
const { checkTask } = require("../validate");

// GET all tasks
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("id", { ascending: false });

    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET one task
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create task
router.post("/", async (req, res) => {
  try {
    const validationError = checkTask(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const task = {
      title: req.body.title.trim(),
      description: req.body.description || "",
      priority: req.body.priority,
      dueDate: req.body.dueDate,
      status: req.body.status || "Pending"
    };

    const { data, error } = await supabase
      .from("tasks")
      .insert([task])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update complete task
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const validationError = checkTask(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    return updateTask(id, req.body, res);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH update selected fields
router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const validationError = checkTask(req.body, true);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }

    return updateTask(id, req.body, res);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

async function updateTask(id, body, res) {
  const updates = { ...body };

  if (updates.title !== undefined) {
    updates.title = updates.title.trim();
  }

  const { data, error } = await supabase
    .from("tasks")
    .update(updates)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  if (!data) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.status(200).json(data);
}

// DELETE task
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const { data, error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;