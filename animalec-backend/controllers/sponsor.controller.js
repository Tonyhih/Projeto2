// Controller da entidade Sponsor (patrocinador) — nova entidade
const mongoose = require("mongoose");
const Sponsor = require("../models/sponsor.model");
const Animal = require("../models/animal.model");
const messages = require("../messages/sponsor.messages");
const { send } = require("../messages/response");

const FIELDS = [
  "nome", "tipo", "nivel", "email", "telefone", "website", "logotipo",
  "animais", "dataInicio", "dataFim", "valorAnual", "ativo", "mensagem",
];

// Copia os campos permitidos do corpo do pedido (ignora _id, createdAt, ...)
function pick(body = {}) {
  const data = {};
  FIELDS.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  if (Array.isArray(data.animais)) data.animais = data.animais.map((a) => (a && a._id ? a._id : a));
  if (data.dataFim === "") data.dataFim = null;
  if (data.valorAnual === "") data.valorAnual = null;
  return data;
}

// Confirma que os animais indicados existem
async function animalsExist(ids = []) {
  if (!ids.every((id) => mongoose.isValidObjectId(id))) return false;
  const count = await Animal.countDocuments({ _id: { $in: ids } });
  return count === new Set(ids.map(String)).size;
}

// GET /sponsors?nivel=Ouro&ativo=true&animal=<id>&q=texto
exports.list = async (req, res) => {
  const { nivel, ativo, animal, q } = req.query;
  const filter = {};
  if (nivel) filter.nivel = nivel;
  if (ativo === "true" || ativo === "false") filter.ativo = ativo === "true";
  if (animal) {
    if (!mongoose.isValidObjectId(animal)) return send(res, messages.error.e1);
    filter.animais = animal;
  }
  if (q) {
    const re = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ nome: re }, { email: re }];
  }
  const sponsors = await Sponsor.find(filter).populate("animais", "name family").sort({ nome: 1 });
  return send(res, messages.success.s0, sponsors);
};

// GET /sponsors/:id
exports.getOne = async (req, res) => {
  const sponsor = await Sponsor.findById(req.params.id).populate("animais", "name family");
  if (!sponsor) return send(res, messages.error.e0);
  return send(res, messages.success.s1, sponsor);
};

// POST /sponsors
exports.create = async (req, res) => {
  const data = pick(req.body);
  if (data.animais && !(await animalsExist(data.animais))) {
    return send(res, { ...messages.error.e1, message: "Há animais associados que não existem" });
  }
  const sponsor = await Sponsor.create(data); // validação no modelo (regras 1 e 2)
  return send(res, messages.success.s2, await sponsor.populate("animais", "name family"));
};

// PUT /sponsors/:id
exports.update = async (req, res) => {
  const sponsor = await Sponsor.findById(req.params.id);
  if (!sponsor) return send(res, messages.error.e0);
  const data = pick(req.body);
  if (data.animais && !(await animalsExist(data.animais))) {
    return send(res, { ...messages.error.e1, message: "Há animais associados que não existem" });
  }
  sponsor.set(data);
  await sponsor.save();
  return send(res, messages.success.s3, await sponsor.populate("animais", "name family"));
};

// DELETE /sponsors/:id  (a confirmação é pedida no front-end — regra 5)
exports.remove = async (req, res) => {
  const sponsor = await Sponsor.findByIdAndDelete(req.params.id);
  if (!sponsor) return send(res, messages.error.e0);
  return send(res, messages.success.s4);
};
