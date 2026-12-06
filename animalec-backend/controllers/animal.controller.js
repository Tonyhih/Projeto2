// Controller da entidade Animal
const Animal = require("../models/animal.model");
const Sponsor = require("../models/sponsor.model");
const Expert = require("../models/expert.model");
const messages = require("../messages/animal.messages");
const sponsorMessages = require("../messages/sponsor.messages");
const expertMessages = require("../messages/expert.messages");
const { send } = require("../messages/response");

const isAdmin = (req) => req.user && req.user.type === "admin";

// Os comentários são devolvidos com o nome do autor
const withAuthors = (query) => query.populate("comments.user", "name");

// Os comentários podem chegar com o utilizador "populado" ({ _id, name }) ou só com o id
function normalizeComments(comments = []) {
  return comments.map((c) => ({
    _id: c._id,
    body: c.body,
    user: c.user && c.user._id ? c.user._id : c.user,
    date: c.date,
  }));
}

function normalizeEvaluation(evaluation = []) {
  return evaluation.map((e) => (e && e._id ? e._id : e));
}

// GET /animals
exports.list = async (req, res) => {
  const animals = await withAuthors(Animal.find().sort({ registration_date: 1 }));
  return send(res, messages.success.s0, animals);
};

// GET /animals/:id
exports.getOne = async (req, res) => {
  const animal = await withAuthors(Animal.findById(req.params.id));
  if (!animal) return send(res, messages.error.e0);
  return send(res, messages.success.s1, animal);
};

// POST /animals  (admin)
exports.create = async (req, res) => {
  const { name, group, family, description, level, links } = req.body || {};
  const animal = await Animal.create({ name, group, family, description, level, links });
  return send(res, messages.success.s2, animal);
};

// PUT /animals/:id
// - admin: altera todos os dados
// - utilizador normal: só pode atualizar "gostos" (evaluation) e comentários,
//   e apenas acrescentando/retirando os seus.
exports.update = async (req, res) => {
  const animal = await Animal.findById(req.params.id);
  if (!animal) return send(res, messages.error.e0);
  const data = req.body || {};

  if (isAdmin(req)) {
    ["name", "group", "family", "description", "level", "links"].forEach((f) => {
      if (data[f] !== undefined) animal[f] = data[f];
    });
    if (data.comments !== undefined) animal.comments = normalizeComments(data.comments);
    if (data.evaluation !== undefined) animal.evaluation = normalizeEvaluation(data.evaluation);
  } else {
    const me = String(req.user.id);
    if (data.evaluation !== undefined) {
      const wanted = normalizeEvaluation(data.evaluation).map(String);
      const others = animal.evaluation.map(String).filter((id) => id !== me);
      animal.evaluation = wanted.includes(me) ? [...others, me] : others;
    }
    if (data.comments !== undefined) {
      const existing = new Set(animal.comments.map((c) => String(c._id)));
      const incoming = normalizeComments(data.comments);
      // só se aceitam comentários novos do próprio utilizador
      incoming
        .filter((c) => !c._id || !existing.has(String(c._id)))
        .forEach((c) => animal.comments.push({ body: c.body, user: me, date: new Date() }));
    }
  }

  await animal.save();
  const updated = await withAuthors(Animal.findById(animal._id));
  return send(res, messages.success.s3, updated);
};

// DELETE /animals/:id  (admin)
// Regra 4: retira a referência do animal das listas de sponsors e experts
exports.remove = async (req, res) => {
  const animal = await Animal.findByIdAndDelete(req.params.id);
  if (!animal) return send(res, messages.error.e0);
  await Promise.all([
    Sponsor.updateMany({ animais: animal._id }, { $pull: { animais: animal._id } }),
    Expert.updateMany({ animais: animal._id }, { $pull: { animais: animal._id } }),
  ]);
  return send(res, messages.success.s4);
};

// GET /animals/:id/sponsors  (público) — só ativos e sem valorAnual/contactos (regra 3)
exports.publicSponsors = async (req, res) => {
  const sponsors = await Sponsor.find({ animais: req.params.id, ativo: true })
    .select(Sponsor.PUBLIC_FIELDS)
    .lean();
  // Ordena por nível (Ouro > Prata > Bronze) e depois por nome
  const order = { Ouro: 0, Prata: 1, Bronze: 2 };
  sponsors.sort((a, b) => order[a.nivel] - order[b.nivel] || a.nome.localeCompare(b.nome));
  return send(res, sponsorMessages.success.s0, sponsors);
};

// GET /animals/:id/experts  (público) — só disponíveis e sem email
exports.publicExperts = async (req, res) => {
  const experts = await Expert.find({ animais: req.params.id, disponivel: true })
    .select(Expert.PUBLIC_FIELDS)
    .sort({ nome: 1 });
  return send(res, expertMessages.success.s0, experts);
};
