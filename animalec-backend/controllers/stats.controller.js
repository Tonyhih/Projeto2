// Controller do painel do back-office: contagens e animais "por cobrir"
const User = require("../models/user.model");
const Animal = require("../models/animal.model");
const Quiz = require("../models/quiz.model");
const Question = require("../models/question.model");
const Sponsor = require("../models/sponsor.model");
const Expert = require("../models/expert.model");
const { send } = require("../messages/response");

// GET /stats  (admin)
exports.get = async (req, res) => {
  const [users, animals, quizzes, questions, sponsors, experts] = await Promise.all([
    User.countDocuments(),
    Animal.find().select("name family").sort({ name: 1 }).lean(),
    Quiz.countDocuments(),
    Question.countDocuments(),
    Sponsor.find().select("ativo animais").lean(),
    Expert.find().select("disponivel animais").lean(),
  ]);

  const sponsored = new Set(sponsors.filter((s) => s.ativo).flatMap((s) => s.animais.map(String)));
  const validated = new Set(experts.filter((e) => e.disponivel).flatMap((e) => e.animais.map(String)));

  const porCobrir = animals
    .filter((a) => !sponsored.has(String(a._id)) || !validated.has(String(a._id)))
    .map((a) => ({
      _id: a._id,
      name: a.name,
      semSponsor: !sponsored.has(String(a._id)),
      semExpert: !validated.has(String(a._id)),
    }));

  return send(
    res,
    { http: 200, code: "Stats", type: "success", message: "Estatísticas do back-office" },
    {
      counts: {
        users,
        animals: animals.length,
        quizzes,
        questions,
        sponsors: sponsors.length,
        sponsorsAtivos: sponsors.filter((s) => s.ativo).length,
        experts: experts.length,
        expertsDisponiveis: experts.filter((e) => e.disponivel).length,
      },
      porCobrir,
    }
  );
};
