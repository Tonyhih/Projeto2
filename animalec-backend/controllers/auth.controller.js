// Controller da autenticação
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const User = require("../models/user.model");
const messages = require("../messages/auth.messages");
const { send } = require("../messages/response");

// POST /auth  { username, password }
// Sucesso: token no cabeçalho Authorization e perfil em body
exports.login = async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return send(res, messages.error.e1);

  const user = await User.findOne({ "auth.username": String(username).toLowerCase().trim() }).select(
    "+auth.password"
  );
  if (!user) return send(res, messages.error.e0);

  const valid = await bcrypt.compare(String(password), user.auth.password);
  if (!valid) return send(res, messages.error.e0);
  if (!user.active) return send(res, messages.error.e5);

  const token = jwt.sign({ id: user._id, type: user.type }, config.auth.secret, {
    expiresIn: config.auth.expiration,
  });

  const profile = user.toObject();
  delete profile.auth.password;

  res.header("Authorization", token);
  return send(res, messages.success.s0, profile);
};

// GET /auth  (token) -> perfil atual
exports.me = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return send(res, messages.error.e3);
  return send(res, messages.success.s0, user);
};
