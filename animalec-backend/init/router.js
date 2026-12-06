// Criação da aplicação Express e registo das rotas
const path = require("path");
const express = require("express");
const cors = require("cors");
const config = require("../config/config");
const { send, handleError } = require("../messages/response");

const app = express();

// O token é devolvido no cabeçalho Authorization: tem de ficar visível para o browser
app.use(cors({ origin: config.cors.origin, exposedHeaders: ["Authorization"] }));
app.use(express.json({ limit: "1mb" }));

// Imagens dos animais usadas nos dados de teste
app.use("/img", express.static(path.join(__dirname, "..", "public", "img")));

app.get("/", (req, res) => {
  res.send({
    name: "Animalec API",
    version: "1.0.0",
    docs: "Ver docs/API.md no repositório",
  });
});

app.use("/auth", require("../routes/auth.routes"));
app.use("/users", require("../routes/user.routes"));
app.use("/animals", require("../routes/animal.routes"));
app.use("/animais", require("../routes/animal.routes")); // alias em português (planeamento da tarefa 3.1)
app.use("/quizzes", require("../routes/quiz.routes"));
app.use("/questions", require("../routes/question.routes"));
app.use("/contacts", require("../routes/contact.routes"));
app.use("/sponsors", require("../routes/sponsor.routes"));
app.use("/experts", require("../routes/expert.routes"));
app.use("/stats", require("../routes/stats.routes"));

// Rota inexistente
app.use((req, res) => {
  send(res, {
    http: 404,
    code: "RouteNotFound",
    type: "error",
    message: `Rota ${req.method} ${req.originalUrl} não existe`,
  });
});

// Erros não tratados (JSON inválido, erros da base de dados, ...)
app.use((err, req, res, next) => handleError(res, err));

module.exports = app;
