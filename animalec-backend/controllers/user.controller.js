// Controller da entidade Utilizador
const bcrypt = require("bcryptjs");
const config = require("../config/config");
const User = require("../models/user.model");
const messages = require("../messages/user.messages");
const { send } = require("../messages/response");

const isAdmin = (req) => req.user && req.user.type === "admin";

async function hashPassword(password) {
  return bcrypt.hash(String(password), config.auth.saltRounds);
}

// GET /users
exports.list = async (req, res) => {
  const users = await User.find().sort({ registration_date: 1 });
  return send(res, messages.success.s0, users);
};

// GET /users/ranking  (público) — só nome e pontos
exports.ranking = async (req, res) => {
  const users = await User.find({ type: "user", active: true })
    .select("name gamification")
    .sort({ "gamification.points": -1, name: 1 });
  return send(res, messages.success.s0, users);
};

// GET /users/:id
exports.getOne = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return send(res, messages.error.e0);
  return send(res, messages.success.s1, user);
};

// POST /users  (registo público; um admin pode criar administradores)
exports.create = async (req, res) => {
  const data = req.body || {};
  const username = data.auth && data.auth.username ? String(data.auth.username).toLowerCase().trim() : "";
  const password = data.auth && data.auth.password;

  if (!password || String(password).length < 4) return send(res, messages.error.e4);
  if (await User.exists({ "auth.username": username })) return send(res, messages.error.e3);

  const user = new User({
    name: data.name,
    birth_date: data.birth_date || null,
    description: data.description,
    location: data.location,
    auth: { username, password: await hashPassword(password) },
    type: isAdmin(req) && data.type === "admin" ? "admin" : "user",
    gamification: isAdmin(req) ? data.gamification : undefined,
    active: isAdmin(req) && data.active === false ? false : true,
  });
  await user.save();

  const created = user.toObject();
  delete created.auth.password;
  return send(res, messages.success.s2, created);
};

// PUT /users/:id  (o próprio utilizador ou um admin)
exports.update = async (req, res) => {
  if (!isAdmin(req) && req.user.id !== req.params.id) return send(res, messages.error.e2);

  const user = await User.findById(req.params.id).select("+auth.password");
  if (!user) return send(res, messages.error.e0);

  const data = req.body || {};
  const fields = ["name", "birth_date", "description", "location", "gamification"];
  if (isAdmin(req)) fields.push("type", "active");
  fields.forEach((f) => {
    if (data[f] !== undefined) user[f] = data[f];
  });

  if (data.auth && data.auth.username) {
    const username = String(data.auth.username).toLowerCase().trim();
    if (username !== user.auth.username) {
      if (await User.exists({ "auth.username": username })) return send(res, messages.error.e3);
      user.auth.username = username;
    }
  }
  if (data.auth && data.auth.password) {
    if (String(data.auth.password).length < 4) return send(res, messages.error.e4);
    user.auth.password = await hashPassword(data.auth.password);
  }

  await user.save();
  const updated = user.toObject();
  delete updated.auth.password;
  return send(res, messages.success.s3, updated);
};

// DELETE /users/:id  (admin)
exports.remove = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return send(res, messages.error.e0);
  return send(res, messages.success.s4);
};
