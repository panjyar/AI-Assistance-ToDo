/**
 * Functionality: Defines Express routes for task management endpoints.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
const express = require("express");
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  reorderTasks,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// All task routes require a logged-in user
router.use(protect);

router.patch("/reorder", reorderTasks); // must be defined before "/:id" routes
router.route("/").get(getTasks).post(createTask);
router.route("/:id").get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
