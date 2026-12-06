// Mensagens do formulário de contactos
module.exports = {
  success: {
    s0: { http: 200, code: "EmailSent", type: "success", message: "Mensagem enviada ao administrador" },
  },
  error: {
    e0: { http: 400, code: "InvalidData", type: "error", message: "Preenche o nome, o email e a mensagem" },
    e1: { http: 502, code: "EmailError", type: "error", message: "Não foi possível enviar a mensagem" },
  },
};
