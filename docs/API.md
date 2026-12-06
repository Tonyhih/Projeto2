# API Animalec — documentação

API REST do Animalec (Express 5 + MongoDB/Mongoose), reconstruída a partir do livro
*Desenvolvimento Avançado para a Web* (FCA) e alargada com as entidades **Sponsor** e **Expert**
(tarefa 3.1).

- **URL base (local):** `http://localhost:8080`
- **Formato:** JSON (`Content-Type: application/json`)
- **Autenticação:** JSON Web Token. Obtém-se com `POST /auth` e vem no **cabeçalho**
  `Authorization` da resposta. Nos pedidos seguintes envia-se `Authorization: <token>`
  (também se aceita `Authorization: Bearer <token>`).

## Formato das respostas

Todas as respostas seguem o mesmo envelope (padrão da pasta `messages/` do livro):

```json
{
  "http": 200,
  "code": "Found",
  "type": "success",
  "message": "Patrocinadores obtidos com sucesso",
  "body": [ ... ]
}
```

| Campo | Significado |
| --- | --- |
| `http` | Código HTTP (igual ao estado da resposta) |
| `code` | Código interno (p. ex. `Created`, `NotFound`, `ValidationError`) |
| `type` | `success` ou `error` |
| `message` | Mensagem em português, pronta a mostrar ao utilizador |
| `body` | Dados (objeto ou lista); não existe nos erros |
| `errors` | Só nos erros de validação: `[{ field, message }]` |

As remoções devolvem **204 No Content** (sem corpo), como na Tabela 4.3 do livro.

### Códigos de estado usados

| Código | Quando |
| --- | --- |
| 200 | Leitura ou atualização com sucesso |
| 201 | Registo criado |
| 204 | Registo removido |
| 400 | Dados inválidos (validação do modelo, id mal formado, JSON inválido) |
| 401 | Sem token, token inválido/expirado, ou credenciais erradas |
| 403 | Autenticado, mas sem permissão (p. ex. utilizador normal em `/sponsors`) |
| 404 | Registo ou rota inexistente |
| 406 | Username já registado (como no livro) |
| 500 | Erro interno |

## Endpoints

Legenda do acesso: **público** (sem token), **auth** (qualquer utilizador autenticado),
**admin** (só administradores).

### Autenticação

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| POST | `/auth` | público | Login `{ username, password }` → token no cabeçalho `Authorization` e perfil em `body` |
| GET | `/auth` | auth | Perfil do utilizador do token |

### Utilizadores

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `/users` | auth | Lista de utilizadores |
| GET | `/users/ranking` | público | Ranking (nome e pontos, decrescente) |
| GET | `/users/:id` | auth | Detalhe |
| POST | `/users` | público | Registo. Um admin autenticado pode criar administradores |
| PUT | `/users/:id` | auth | O próprio utilizador ou um admin (só o admin altera `type`/`active`) |
| DELETE | `/users/:id` | admin | Remover |

### Animais

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `/animals` | auth | Lista (comentários com o nome do autor) |
| GET | `/animals/:id` | auth | Detalhe |
| POST | `/animals` | admin | Criar |
| PUT | `/animals/:id` | auth | Admin: tudo. Utilizador normal: só o seu "gosto" (`evaluation`) e novos comentários |
| DELETE | `/animals/:id` | admin | Remover + **retira o animal das listas de sponsors e experts** (regra 4) |
| GET | `/animals/:id/sponsors` | público | Patrocinadores **ativos** do animal, sem `valorAnual`, email e telefone (regra 3) |
| GET | `/animals/:id/experts` | público | Especialistas **disponíveis** do animal, sem email |

`/animais/...` é um alias de `/animals/...`, para coincidir com o planeamento da tarefa 3.1.

### Quizzes e questões

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `/quizzes` · `/quizzes/:id` | auth | Lista / detalhe (com as questões) |
| POST · PUT · DELETE | `/quizzes` · `/quizzes/:id` | admin | As questões têm de ser do mesmo nível do quiz |
| GET | `/questions?level=2` · `/questions/:id` | auth | Lista (filtro por nível) / detalhe |
| POST · PUT · DELETE | `/questions` · `/questions/:id` | admin | Pelo menos 2 respostas e exatamente 1 correta; ao remover, sai dos quizzes |

### Contactos e painel

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| POST | `/contacts` | público | `{ name, email, message }` → email ao administrador (Nodemailer + Handlebars) |
| GET | `/stats` | admin | Contagens das 6 entidades e lista de animais "por cobrir" |

### Sponsors (patrocinadores) — nova entidade

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `/sponsors` | admin | Lista. Filtros: `nivel`, `ativo` (`true`/`false`), `animal` (id), `q` (nome ou email) |
| GET | `/sponsors/:id` | admin | Detalhe |
| POST | `/sponsors` | admin | Criar |
| PUT | `/sponsors/:id` | admin | Atualizar (aceita atualizações parciais) |
| DELETE | `/sponsors/:id` | admin | Remover |

Campos: `nome`\* (≤80), `tipo`\* (`Empresa`, `ONG`, `Instituição`, `Particular`), `nivel`\*
(`Ouro`, `Prata`, `Bronze`), `email`\*, `telefone`, `website` (URL), `logotipo` (URL),
`animais`\* (≥1 id), `dataInicio`\*, `dataFim` (≥ `dataInicio`), `valorAnual` (≥0), `ativo`,
`mensagem` (≤300).

### Experts (especialistas) — nova entidade

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `/experts` | admin | Lista. Filtros: `especialidade`, `disponivel`, `animal` (id), `q` (nome, instituição ou email) |
| GET | `/experts/:id` | admin | Detalhe |
| POST | `/experts` | admin | Criar |
| PUT | `/experts/:id` | admin | Atualizar |
| DELETE | `/experts/:id` | admin | Remover |

Campos: `titulo`\* (`Doutor(a)`, `Mestre`, `Licenciado(a)`, `Professor(a)`), `nome`\* (≤80),
`instituicao`\* (≤120), `especialidade`\* (família ou espécie), `animais`\* (≥1 id), `email`\*,
`orcid` (`0000-0000-0000-000X`), `website`, `fotografia`, `pais`, `biografia` (≤600),
`disponivel`.

### Regras de negócio e onde estão implementadas

| # | Regra | Back-end | Front-end |
| --- | --- | --- | --- |
| 1 | Pelo menos um animal | validador do campo `animais` nos modelos | `AnimalChecklist` + verificação antes de enviar |
| 2 | `dataFim` ≥ `dataInicio` | validador de `dataFim` em `sponsor.model.js` | `min` no `<input type="date">` + mensagem |
| 3 | Só ativos são públicos; `valorAnual` nunca é público | `GET /animals/:id/sponsors` com `select` | página do animal |
| 4 | Remover um animal retira-o das listas | `$pull` em `animal.controller.js` | aviso na confirmação |
| 5 | A remoção pede confirmação | — | `$confirm` (VueSimpleAlert) |

## Exemplos em JSON

### Login

```http
POST /auth
Content-Type: application/json

{ "username": "admin", "password": "admin" }
```

```http
HTTP/1.1 200 OK
Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "http": 200, "code": "Authenticated", "type": "success",
  "message": "Autenticado com sucesso",
  "body": {
    "_id": "6b15469347d928970583ba09",
    "name": "Admin",
    "type": "admin",
    "auth": { "username": "admin" },
    "gamification": { "points": 0, "quiz": 0 },
    "location": { "city": "Porto", "country": "Portugal", "district": "" },
    "active": true
  }
}
```

### Criar um patrocinador

```http
POST /sponsors
Authorization: <token>
Content-Type: application/json

{
  "nome": "EcoVale Energia",
  "tipo": "Empresa",
  "nivel": "Ouro",
  "email": "patrocinios@ecovale.example",
  "website": "https://ecovale.example",
  "animais": ["<id do lince>", "<id do lobo>"],
  "dataInicio": "2026-01-01",
  "dataFim": "2026-12-31",
  "valorAnual": 5000,
  "ativo": true,
  "mensagem": "A EcoVale apoia a conservação dos grandes predadores ibéricos."
}
```

Resposta `201 Created`: o patrocinador criado, com `animais` já preenchidos (`{ _id, name, family }`).

### Erro de validação

```json
{
  "http": 400,
  "code": "ValidationError",
  "type": "error",
  "message": "A data de fim não pode ser anterior à data de início",
  "errors": [{ "field": "dataFim", "message": "A data de fim não pode ser anterior à data de início" }]
}
```

### Rota pública do animal

```http
GET /animals/<id>/sponsors
```

```json
{
  "http": 200, "code": "Found", "type": "success",
  "message": "Patrocinadores obtidos com sucesso",
  "body": [{
    "_id": "6b15469347d928970583ba64",
    "nome": "EcoVale Energia", "tipo": "Empresa", "nivel": "Ouro",
    "website": "https://ecovale.example", "logotipo": "",
    "animais": ["6b15469347d928970583ba1d", "6b15469347d928970583ba11"],
    "mensagem": "A EcoVale apoia a conservação dos grandes predadores ibéricos."
  }]
}
```

## Como consumir a API

### curl

```bash
curl -i -X POST http://localhost:8080/auth -H "Content-Type: application/json" -d '{"username":"admin","password":"admin"}'
```

```bash
curl http://localhost:8080/animals -H "Authorization: <token copiado do cabeçalho>"
```

### fetch nativo (como no livro e no front-end)

O front-end usa `fetch` em `src/api/*.service.js`. O token lê-se com
`response.headers.get("Authorization")`; para o browser o conseguir ler, o servidor expõe-no
com `cors({ exposedHeaders: ["Authorization"] })`.

```js
const res = await fetch(`${API_URL}/sponsors?nivel=Ouro&ativo=true`, {
  headers: { Authorization: token },
});
if (!res.ok) throw Error((await res.json()).message);
const { body: sponsors } = await res.json();
```

Exemplo completo e executável: [`exemplos/api-fetch.mjs`](exemplos/api-fetch.mjs).

### axios (biblioteca)

Diferenças em relação ao `fetch`: converte o JSON automaticamente (`response.data`), constrói
a query string a partir de `params`, lança exceção nos códigos 4xx/5xx e permite
*interceptors* para juntar o token a todos os pedidos.

```js
const api = axios.create({ baseURL: "http://localhost:8080" });
api.interceptors.request.use((c) => ((c.headers.Authorization = token), c));
const { data } = await api.get("/experts", { params: { especialidade: "Felidae" } });
```

Exemplo completo: [`exemplos/api-axios.mjs`](exemplos/api-axios.mjs).

```bash
cd docs/exemplos && npm install && npm run fetch && npm run axios
```

### Postman

Importa [`Animalec.postman_collection.json`](Animalec.postman_collection.json). O pedido
**Login** guarda o token na variável `{{token}}` da coleção e os restantes pedidos usam-na.
