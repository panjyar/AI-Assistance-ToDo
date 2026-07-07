/**
 * Functionality: Handles AI-related requests, integrating with Google Gemini API for task suggestions.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
const asyncHandler = require("express-async-handler");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc    Suggest a description + priority for a rough task title
// @route   POST /api/ai/suggest
// @access  Private
// @body    { title: "fix login bug" }
const suggestTask = asyncHandler(async (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    res.status(400);
    throw new Error("A task title is required to generate a suggestion");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `You are helping a user flesh out a task in a task-management app.
Given a rough, short task title, respond with ONLY a valid JSON object (no markdown, no code fences, no extra text) in this exact shape:
{"description": "a clear, actionable 1-3 sentence description of the task", "priority": "Low" | "Medium" | "High"}

Rules:
- Infer urgency/impact from the title to choose priority. Bugs affecting login/auth/payment/security/production => High. Routine improvements, minor UI, docs => Low or Medium as appropriate.
- Keep the description practical and specific to the title, not generic.

Task title: "${title.trim()}"`;

  let parsed;
  try {
    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();

    // Gemini sometimes wraps JSON in code fences despite instructions - strip them defensively
    const cleaned = rawText.replace(/^```json\s*|^```\s*|```$/g, "").trim();
    parsed = JSON.parse(cleaned);

    if (!parsed.description || !["Low", "Medium", "High"].includes(parsed.priority)) {
      throw new Error("Unexpected AI response shape");
    }
  } catch (error) {
    console.error("Gemini suggestion error:", error.message);
    res.status(502);
    throw new Error("AI suggestion failed. Please try again or enter details manually.");
  }

  res.status(200).json({
    success: true,
    data: {
      description: parsed.description,
      priority: parsed.priority,
    },
  });
});

module.exports = { suggestTask };
