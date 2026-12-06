// Mensagens da autenticação
module.exports = {
  success: {
    s0: { http: 200, code: "Authenticated", type: "success", message: "Autenticado com sucesso" },
  },
  error: {
    e0: { http: 401, code: "InvalidCredentials", type: "error", message: "Username ou password inválidos" },
    e1: { http: 400, code: "MissingCredentials", type: "error", message: "Indica o username e a password" },
    e2: { http: 401, code: "NoToken", type: "error", message: "É necessário estar autenticado (token em falta)" },
    e3: { http: 401, code: "InvalidToken", type: "error", message: "Token inválido ou expirado" },
    e4: { http: 403, code: "AdminOnly", type: "error", message: "Operação reservada a administradores" },
    e5: { http: 403, code: "InactiveUser", type: "error", message: "Conta desativada" },
  },
};
