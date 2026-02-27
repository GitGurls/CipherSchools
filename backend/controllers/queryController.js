const pool = require("../config/db");

exports.executeQuery = async (req, res) => {
  console.log("BODY RECEIVED:", req.body);

  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query missing" });
    }

    if (!query.toLowerCase().startsWith("select")) {
      return res.status(400).json({ error: "Only SELECT queries allowed" });
    }

    const result = await pool.query(query);

    res.json(result.rows);

  } catch (err) {
    console.error("EXECUTE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};