// Controller da entidade Expert (especialista) — nova entidade
const mongoose = require("mongoose");
const Expert = require("../models/expert.model");
const Animal = require("../models/animal.model");
const messages = require("../messages/expert.messages");
const { send } = require("../messages/response");

const FIELDS = [
  "titulo", "nome", "instituicao", "especialidade", "animais", "email",
  "orcid", "website", "fotografia", "pais", "biografia", "disponivel",
];

function pick(body = {}) {
  const data = {};
  FIELDS.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  if (Array.isArray(data.animais)) data.animais = data.animais.map((a) => (a && a._id ? a._id : a));
  return data;
}

async function animalsExist(ids = []) {
  if (!ids.every((id) => mongoose.isValidObjectId(id))) return false;
  const count = await Animal.countDocuments({ _id: { $in: ids } });
  return count === new Set(ids.map(String)).size;
}

// GET /experts?especialidade=Felidae&disponivel=true&animal=<id>&q=texto
exports.list = async (req, res) => {
  const { especialidade, disponivel, animal, q } = req.query;
  const filter = {};
  if (especialidade) filter.especialidade = especialidade;
  if (disponivel === "true" || disponivel === "false") filter.disponivel = disponivel === "true";
  if (animal) {
    if (!mongoose.isValidObjectId(animal)) return send(res, messages.error.e1);
    filter.animais = animal;
  }
  if (q) {
    const re = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ nome: re }, { instituicao: re }, { email: re }];
  }
  const experts = await Expert.find(filter).populate("animais", "name family").sort({ nome: 1 });
  return send(res, messages.success.s0, experts);
};

// GET /experts/:id
exports.getOne = async (req, res) => {
  const expert = await Expert.findById(req.params.id).populate("animais", "name family");
  if (!expert) return send(res, messages.error.e0);
  return send(res, messages.success.s1, expert);
};

// POST /experts
exports.create = async (req, res) => {
  const data = pick(req.body);
  if (data.animais && !(await animalsExist(data.animais))) {
    return send(res, { ...messages.error.e1, message: "Há animais associados que não existem" });
  }
  const expert = await Expert.create(data);
  return send(res, messages.success.s2, await expert.populate("animais", "name family"));
};

// PUT /experts/:id
exports.update = async (req, res) => {
  const expert = await Expert.findById(req.params.id);
  if (!expert) return send(res, messages.error.e0);
  const data = pick(req.body);
  if (data.animais && !(await animalsExist(data.animais))) {
    return send(res, { ...messages.error.e1, message: "Há animais associados que não existem" });
  }
  expert.set(data);
  await expert.save();
  return send(res, messages.success.s3, await expert.populate("animais", "name family"));
};

// DELETE /experts/:id
exports.remove = async (req, res) => {
  const expert = await Expert.findByIdAndDelete(req.params.id);
  if (!expert) return send(res, messages.error.e0);
  return send(res, messages.success.s4);
};
