const { GoogleGenerativeAI } = require("@google/generative-ai");
const Assignment = require("../models/Assignment");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateHint = async (req, res) => {
  try {
    const { assignmentId, userQuery } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ error: "Assignment not found" });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview"
    });

    const prompt = `
You are a SQL tutor.
Do NOT provide full solution.
Give only conceptual guidance in 2-3 lines.

Question:
${assignment.description}

Student Query:
${userQuery}
`;

    const result = await model.generateContent(prompt);
    const hint = result.response.text();

    res.json({ hint });

  } catch (error) {
    console.error("Gemini Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};