const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  title: String,
  difficulty: String,
  description: String,
  tablesUsed: [String]
});

module.exports = mongoose.model("Assignment", assignmentSchema);