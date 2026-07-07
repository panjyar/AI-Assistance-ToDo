const express = require("express");
const { suggestTask } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/suggest", protect, suggestTask);

module.exports = router;
