// Modelo Quiz
const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  name: { type: String, required: [true, "O nome é obrigatório"], trim: true },
  level: { type: Number, min: 1, max: 5, required: [true, "O nível é obrigatório"] },
  points: { type: Number, min: 0, default: 50 },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  registration_date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Quiz", quizSchema);
