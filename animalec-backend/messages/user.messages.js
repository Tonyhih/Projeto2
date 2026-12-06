// Mensagens da entidade Utilizador
const base = require("./crud.messages")("Utilizador", "Utilizadores");

module.exports = {
  success: { ...base.success },
  error: {
    ...base.error,
    e3: { http: 406, code: "Duplicated", type: "error", message: "Dados do utilizador existentes" },
    e4: { http: 400, code: "PasswordTooShort", type: "error", message: "A password tem de ter pelo menos 4 carateres" },
  },
};
