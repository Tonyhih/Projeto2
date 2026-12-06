// Formato único das respostas da API:
// { http, code, type, message, body? }
// O código HTTP da mensagem é usado como estado da resposta.

function send(res, message, body) {
  const payload = { ...message };
  if (body !== undefined) payload.body = body;
  if (message.http === 204) return res.status(204).end();
  return res.status(message.http).send(payload);
}

// Converte erros do Mongoose/Express em respostas 400/404/409/500
function handleError(res, err) {
  if (err && err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return send(res, {
      http: 400,
      code: "ValidationError",
      type: "error",
      message: errors.map((e) => e.message).join(" "),
      errors,
    });
  }
  if (err && err.name === "CastError") {
    return send(res, {
      http: 400,
      code: "InvalidId",
      type: "error",
      message: `Valor inválido para ${err.path}: ${err.value}`,
    });
  }
  if (err && err.code === 11000) {
    return send(res, {
      http: 409,
      code: "Duplicated",
      type: "error",
      message: "Registo duplicado",
    });
  }
  if (err && err.type === "entity.parse.failed") {
    return send(res, {
      http: 400,
      code: "InvalidJSON",
      type: "error",
      message: "O corpo do pedido não é JSON válido",
    });
  }
  console.error(err);
  return send(res, {
    http: 500,
    code: "ServerError",
    type: "error",
    message: "Erro interno do servidor",
  });
}

module.exports = { send, handleError };
