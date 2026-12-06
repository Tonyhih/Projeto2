// Exemplo: consumir a API Animalec com o fetch nativo (Node 18+ ou browser)
// Uso: node api-fetch.mjs   (com o back-end a correr em http://localhost:8080)
const API_URL = process.env.API_URL || "http://localhost:8080";

// 1) Autenticação: o token vem no cabeçalho Authorization
const auth = await fetch(`${API_URL}/auth`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: "admin", password: "admin" }),
});
const token = auth.headers.get("Authorization");
const { body: profile } = await auth.json();
console.log(`POST /auth -> ${auth.status} | ${profile.name} (${profile.type})`);

const headers = { Authorization: token, "Content-Type": "application/json" };

// 2) Lista de animais (rota protegida)
const animals = await (await fetch(`${API_URL}/animals`, { headers })).json();
console.log(`GET /animals -> ${animals.body.length} animais:`, animals.body.map((a) => a.name).join(", "));

// 3) Patrocinadores Ouro ativos (filtros na query string)
const ouro = await (await fetch(`${API_URL}/sponsors?nivel=Ouro&ativo=true`, { headers })).json();
console.log("GET /sponsors?nivel=Ouro&ativo=true ->", ouro.body.map((s) => s.nome));

// 4) Criar, atualizar e remover um especialista
const lince = animals.body.find((a) => a.name === "Lince-ibérico");
let res = await fetch(`${API_URL}/experts`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    titulo: "Mestre",
    nome: "Exemplo Fetch",
    instituicao: "Escola de Exemplo",
    especialidade: "Felidae",
    animais: [lince._id],
    email: "fetch@exemplo.pt",
  }),
});
const created = (await res.json()).body;
console.log(`POST /experts -> ${res.status} | id ${created._id}`);

res = await fetch(`${API_URL}/experts/${created._id}`, {
  method: "PUT",
  headers,
  body: JSON.stringify({ disponivel: false }),
});
console.log(`PUT /experts/:id -> ${res.status} | disponivel = ${(await res.json()).body.disponivel}`);

res = await fetch(`${API_URL}/experts/${created._id}`, { method: "DELETE", headers });
console.log(`DELETE /experts/:id -> ${res.status}`);

// 5) Erro de validação (regra 1: pelo menos um animal)
res = await fetch(`${API_URL}/sponsors`, {
  method: "POST",
  headers,
  body: JSON.stringify({ nome: "X", tipo: "ONG", nivel: "Ouro", email: "x@x.pt", dataInicio: "2026-01-01", animais: [] }),
});
console.log(`POST /sponsors sem animais -> ${res.status} | ${(await res.json()).message}`);

// 6) Rota pública: patrocinadores ativos do lince (sem valorAnual)
const pub = await (await fetch(`${API_URL}/animals/${lince._id}/sponsors`)).json();
console.log("GET /animals/:id/sponsors (público) ->", pub.body.map((s) => `${s.nome} [${Object.keys(s).join(",")}]`));
