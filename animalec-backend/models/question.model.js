// Modelo Questão
const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  answer: { type: String, required: true, trim: true },
  correct: { type: Boolean, default: false },
});

const questionSchema = new mongoose.Schema({
  name: { type: String, required: [true, "O título é obrigatório"], trim: true },
  type: { type: String, enum: ["multiple-choice"], default: "multiple-choice" },
  description: { type: String, default: "" }, // pode conter HTML
  level: { type: Number, min: 1, max: 5, default: 1 },
  answers: {
    type: [answerSchema],
    validate: [
      {
        validator: (answers) => answers.length >= 2,
        message: "Uma questão tem de ter pelo menos duas respostas",
      },
      {
        validator: (answers) => answers.filter((a) => a.correct).length === 1,
        message: "Uma questão tem de ter exatamente uma resposta correta",
      },
    ],
  },
  registration_date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Question", questionSchema);
