// Exemplo: consumir a API Animalec com a biblioteca axios
// Uso: npm install && node api-axios.mjs   (com o back-end a correr)
import axios from "axios";

const api = axios.create({ baseURL: process.env.API_URL || "http://localhost:8080" });

// 1) Autenticação
const auth = await api.post("/auth", { username: "admin", password: "admin" });
const token = auth.headers["authorization"];
console.log(`POST /auth -> ${auth.status} | ${auth.data.body.name}`);

// O token passa a seguir em todos os pedidos (interceptor de pedidos)
api.interceptors.request.use((config) => {
  config.headers.Authorization = token;
  return config;
});

// 2) axios converte o JSON automaticamente (response.data)
const { data: animals } = await api.get("/animals");
console.log(`GET /animals -> ${animals.body.length} animais`);

// 3) Filtros com "params" (axios constrói a query string)
const { data: experts } = await api.get("/experts", { params: { especialidade: "Felidae", disponivel: true } });
console.log("GET /experts?especialidade=Felidae&disponivel=true ->", experts.body.map((e) => e.nome));

// 4) Painel do back-office
const { data: stats } = await api.get("/stats");
console.log("GET /stats ->", stats.body.counts);

// 5) Erros: axios lança exceção para códigos 4xx/5xx
try {
  await api.post("/sponsors", { nome: "Y", tipo: "ONG", nivel: "Ouro", email: "y@y.pt", animais: [animals.body[0]._id], dataInicio: "2026-06-01", dataFim: "2026-01-01" });
} catch (err) {
  console.log(`POST /sponsors com datas inválidas -> ${err.response.status} | ${err.response.data.message}`);
}

// 6) Sem token -> 401
try {
  await axios.get(`${api.defaults.baseURL}/sponsors`);
} catch (err) {
  console.log(`GET /sponsors sem token -> ${err.response.status} | ${err.response.data.code}`);
}
