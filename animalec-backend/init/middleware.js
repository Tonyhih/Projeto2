// Middleware de autenticação e autorização (JWT)
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const messages = require("../messages/auth.messages");
const { send } = require("../messages/response");

// Lê o token do cabeçalho Authorization ("<token>" ou "Bearer <token>")
function readToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : header;
}

function decode(req) {
  const token = readToken(req);
  if (!token) return null;
  try {
    return jwt.verify(token, config.auth.secret);
  } catch {
    return null;
  }
}

// Exige um token válido
function checkAuth(req, res, next) {
  const token = readToken(req);
  if (!token) return send(res, messages.error.e2);
  const payload = decode(req);
  if (!payload) return send(res, messages.error.e3);
  req.user = payload; // { id, type }
  next();
}

// Exige um token válido de administrador
function checkAdmin(req, res, next) {
  checkAuth(req, res, () => {
    if (req.user.type !== "admin") return send(res, messages.error.e4);
    next();
  });
}

// Não exige token, mas, se existir e for válido, identifica o utilizador
function optionalAuth(req, res, next) {
  const payload = decode(req);
  if (payload) req.user = payload;
  next();
}

module.exports = { checkAuth, checkAdmin, optionalAuth };
