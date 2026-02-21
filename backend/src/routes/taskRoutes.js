const express = require("express");
const router = express.Router();

const {createTask, getTasks} = require("../controllers/taskController");
const {protect} = require("../middleware/authMiddleware");
const { updateTask, deleteTask } = require("../controllers/taskController");
 
// Create 
router.post("/", protect, createTask);

// Get
router.get("/", protect, getTasks);

// Update
router.put("/:id", protect, updateTask);

// Delete
router.delete("/:id", protect, deleteTask);

module.exports = router;