/**
 * Functionality: Defines Express routes for AI-related endpoints.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
const express = require("express");
const { suggestTask } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/suggest", protect, suggestTask);

module.exports = router;
