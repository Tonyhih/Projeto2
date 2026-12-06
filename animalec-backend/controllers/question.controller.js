// Controller da entidade Questão
const Question = require("../models/question.model");
const Quiz = require("../models/quiz.model");
const messages = require("../messages/question.messages");
const { send } = require("../messages/response");

const FIELDS = ["name", "type", "description", "level", "answers"];

// GET /questions  (filtro opcional: ?level=2)
exports.list = async (req, res) => {
  const filter = {};
  if (req.query.level) filter.level = Number(req.query.level);
  const questions = await Question.find(filter).sort({ level: 1, registration_date: 1 });
  return send(res, messages.success.s0, questions);
};

// GET /questions/:id
exports.getOne = async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) return send(res, messages.error.e0);
  return send(res, messages.success.s1, question);
};

// POST /questions  (admin)
exports.create = async (req, res) => {
  const data = {};
  FIELDS.forEach((f) => (data[f] = (req.body || {})[f]));
  const question = await Question.create(data);
  return send(res, messages.success.s2, question);
};

// PUT /questions/:id  (admin)
exports.update = async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) return send(res, messages.error.e0);
  FIELDS.forEach((f) => {
    if ((req.body || {})[f] !== undefined) question[f] = req.body[f];
  });
  await question.save();
  return send(res, messages.success.s3, question);
};

// DELETE /questions/:id  (admin) — também é retirada dos quizzes
exports.remove = async (req, res) => {
  const question = await Question.findByIdAndDelete(req.params.id);
  if (!question) return send(res, messages.error.e0);
  await Quiz.updateMany({ questions: question._id }, { $pull: { questions: question._id } });
  return send(res, messages.success.s4);
};
