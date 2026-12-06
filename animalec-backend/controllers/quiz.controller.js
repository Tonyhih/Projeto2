// Controller da entidade Quiz
const Quiz = require("../models/quiz.model");
const Question = require("../models/question.model");
const messages = require("../messages/quiz.messages");
const { send } = require("../messages/response");

const FIELDS = ["name", "level", "points", "questions"];

// As questões associadas têm de ser do mesmo nível do quiz
async function checkQuestions(level, questions = []) {
  const ids = questions.map((q) => (q && q._id ? q._id : q));
  if (!ids.length) return { ok: true, ids };
  const found = await Question.find({ _id: { $in: ids } }).select("level");
  if (found.length !== ids.length) return { ok: false, message: "Há questões que não existem" };
  if (found.some((q) => q.level !== Number(level))) {
    return { ok: false, message: "As questões têm de ser do mesmo nível do quiz" };
  }
  return { ok: true, ids };
}

// GET /quizzes
exports.list = async (req, res) => {
  const quizzes = await Quiz.find().populate("questions").sort({ level: 1 });
  return send(res, messages.success.s0, quizzes);
};

// GET /quizzes/:id
exports.getOne = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).populate("questions");
  if (!quiz) return send(res, messages.error.e0);
  return send(res, messages.success.s1, quiz);
};

// POST /quizzes  (admin)
exports.create = async (req, res) => {
  const data = {};
  FIELDS.forEach((f) => (data[f] = (req.body || {})[f]));
  const check = await checkQuestions(data.level, data.questions);
  if (!check.ok) return send(res, { ...messages.error.e1, message: check.message });
  data.questions = check.ids;
  const quiz = await Quiz.create(data);
  return send(res, messages.success.s2, await quiz.populate("questions"));
};

// PUT /quizzes/:id  (admin)
exports.update = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) return send(res, messages.error.e0);
  FIELDS.forEach((f) => {
    if ((req.body || {})[f] !== undefined) quiz[f] = req.body[f];
  });
  const check = await checkQuestions(quiz.level, quiz.questions);
  if (!check.ok) return send(res, { ...messages.error.e1, message: check.message });
  await quiz.save();
  return send(res, messages.success.s3, await quiz.populate("questions"));
};

// DELETE /quizzes/:id  (admin)
exports.remove = async (req, res) => {
  const quiz = await Quiz.findByIdAndDelete(req.params.id);
  if (!quiz) return send(res, messages.error.e0);
  return send(res, messages.success.s4);
};
