// Mensagens comuns às operações CRUD de uma entidade.
// "singular" é o nome da entidade (p. ex. "Animal"), usado nos textos;
// "feminino" ajusta a concordância (p. ex. "Questão criada").

module.exports = function crudMessages(singular, plural, feminino = false) {
  const o = feminino ? "a" : "o";
  return {
    success: {
      s0: { http: 200, code: "Found", type: "success", message: `${plural} obtid${o}s com sucesso` },
      s1: { http: 200, code: "FoundOne", type: "success", message: `${singular} obtid${o} com sucesso` },
      s2: { http: 201, code: "Created", type: "success", message: `${singular} criad${o} com sucesso` },
      s3: { http: 200, code: "Updated", type: "success", message: `${singular} atualizad${o} com sucesso` },
      s4: { http: 204, code: "Deleted", type: "success", message: `${singular} removid${o} com sucesso` },
    },
    error: {
      e0: { http: 404, code: "NotFound", type: "error", message: `${singular} não encontrad${o}` },
      e1: { http: 400, code: "InvalidData", type: "error", message: "Dados inválidos" },
      e2: { http: 403, code: "Forbidden", type: "error", message: "Sem permissão para esta operação" },
    },
  };
};
