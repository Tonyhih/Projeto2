# MiniProj2 — Animalec + Patrocinadores e Especialistas

Tarefa 3.2 de *Desenvolvimento Avançado para a Web*. O projeto **Animalec** (front-end Vue +
back-end Express/MongoDB) foi reconstruído a partir do livro e alargado com as duas entidades
planeadas na tarefa 3.1: **Sponsors** (patrocinadores) e **Experts** (especialistas).

![Página principal](docs/img/01-pagina-principal.png)

## Conteúdo do repositório

| Pasta | O que tem |
| --- | --- |
| [`animalec-backend/`](animalec-backend) | API REST: Node.js, Express 5, Mongoose, JWT, bcrypt, Nodemailer |
| [`animalec-frontend/`](animalec-frontend) | SPA: Vue 2.7, Vuex, Vue Router, BootstrapVue, VueSimpleAlert, Font Awesome |
| [`docs/API.md`](docs/API.md) | Documentação da API: endpoints, JSON, códigos de estado, fetch, axios, Postman |
| [`docs/GUIA-LOCAL.md`](docs/GUIA-LOCAL.md) | Passo a passo para pôr tudo a correr no computador |
| [`docs/Animalec.postman_collection.json`](docs/Animalec.postman_collection.json) | Coleção Postman (22 pedidos) |
| [`docs/exemplos/`](docs/exemplos) | Scripts que consomem a API com `fetch` nativo e com `axios` |

## Arranque rápido

Requisitos: Node.js 18 ou superior e MongoDB a correr em `mongodb://localhost:27017`.

```bash
cd animalec-backend
npm install
npm run seed
npm start
```

Noutro terminal:

```bash
cd animalec-frontend
npm install
npm run serve
```

Abrir <http://localhost:8081> e entrar com **admin / admin**: aparece "Bem-vindo, Admin!".
O guia completo (MongoDB Community ou Docker, Studio 3T, Postman) está em
[`docs/GUIA-LOCAL.md`](docs/GUIA-LOCAL.md).

### Configuração pedida no enunciado

| Ficheiro | Valor |
| --- | --- |
| `animalec-backend/config/config.js` | `uri: "mongodb://localhost:27017/test"` (pode ser substituído pela variável `MONGODB_URI`) |
| `animalec-frontend/src/api/config.js` | `API_URL = "http://localhost:8080"` |

### Contas de teste (criadas por `npm run seed`)

| Utilizador | Palavra-passe | Tipo |
| --- | --- | --- |
| `admin` | `admin` | administrador |
| `joana` | `1234` | utilizador (221 pontos) |
| `tiago` | `1234` | utilizador (125 pontos) |
| `marta` | `1234` | utilizador (50 pontos) |
| `aluno` | `aluno` | utilizador (0 pontos) |

O seed cria também 12 animais, 9 questões, 3 quizzes, 5 patrocinadores e 4 especialistas.
**Atenção:** `npm run seed` apaga os dados existentes na base `test` antes de inserir os novos.

## Fases da tarefa 3.2

- [x] **Fase 1 — Replicar o Animalec.** Back-end com a estrutura MVC do livro (`config`,
  `controllers`, `init`, `messages`, `models`, `routes`, `views`) e front-end com a estrutura
  `api` / `store` (módulos Vuex com constantes) / `router` / `views` / `components`.
  `POST /auth` com admin/admin devolve o token no cabeçalho `Authorization`; `GET /animals` com
  esse token devolve a lista.
- [x] **Fase 2 — Sponsors e Experts.** Modelos, controladores, rotas protegidas (admin),
  módulos Vuex, serviços, listas com filtros, formulários de criação/edição e as rotas públicas
  na página de cada animal.
- [x] **Fase 3 — Documentação da API.** [`docs/API.md`](docs/API.md), coleção Postman e
  exemplos com `fetch` e `axios`.
- [x] **Fase 4 — Publicação no GitHub.** Este repositório.
- [ ] **Fase 5 — Fórum.** Participação individual.

## Novas entidades

**Sponsor:** nome, tipo (Empresa, ONG, Instituição, Particular), nível (Ouro, Prata, Bronze),
email, telefone, website, logótipo, animais, data de início e de fim, valor anual, ativo e
mensagem.

**Expert:** título, nome, instituição, especialidade (família ou espécie), animais, email,
ORCID, website, fotografia, país, biografia e disponibilidade.

### Regras de negócio

| # | Regra | Como está garantida |
| --- | --- | --- |
| 1 | Cada patrocinador/especialista tem pelo menos um animal | Validador Mongoose + verificação no formulário |
| 2 | A data de fim não é anterior à de início | Validador de `dataFim` + `min` no campo de data |
| 3 | Só os registos ativos/disponíveis são públicos e o valor anual nunca é público | `GET /animals/:id/sponsors` e `/experts` com `select` dos campos públicos |
| 4 | Remover um animal retira-o das listas | `$pull` em `Sponsor` e `Expert` no `animal.controller.js` |
| 5 | Remover pede confirmação | `$confirm` (VueSimpleAlert) em todas as listas |

| Patrocinadores | Formulário de patrocinador |
| --- | --- |
| ![Lista de patrocinadores](docs/img/04-patrocinadores.png) | ![Formulário](docs/img/05-patrocinador-form.png) |

| Especialistas | Formulário de especialista |
| --- | --- |
| ![Lista de especialistas](docs/img/06-especialistas.png) | ![Formulário](docs/img/07-especialista-form.png) |

| Painel do back-office | Página pública do animal |
| --- | --- |
| ![Painel](docs/img/03-painel-backoffice.png) | ![Detalhe do animal](docs/img/10-detalhe-animal.png) |

## Notas sobre a reconstrução

O professor não forneceu o código, por isso o projeto foi escrito a partir do livro
(apêndices A.2 e A.3). Diferenças em relação ao livro:

- **Versões atuais do back-end:** Express 5 e Mongoose 9. O front-end mantém Vue 2 + Vuex +
  BootstrapVue, como no livro, porque o BootstrapVue não funciona com Vue 3.
- **Imagens dos animais:** são ilustrações SVG servidas pelo próprio back-end
  (`/img/animals`), para a aplicação funcionar sem depender de sites externos.
- **Email de contacto:** sem servidor SMTP configurado, o Nodemailer usa o transporte JSON e só
  regista a mensagem na consola. Para enviar a sério, definir `SMTP_HOST`, `SMTP_USER`, etc.
  (ver `config/config.js`).
- **Segredos:** a palavra-passe do MongoDB Atlas e o segredo do JWT devem ir para variáveis de
  ambiente, nunca para o repositório.

## Testes realizados

- API: autenticação, 401/403, filtros, rotas públicas sem `valorAnual` nem email, regras 1, 2 e 4,
  restrições do utilizador normal no `PUT /animals/:id`, 406 no username repetido.
- Postman (via newman): 22 pedidos, 0 falhas.
- Front-end (Playwright): login, CRUD de patrocinadores e especialistas, filtros sincronizados
  com o URL, gostos, comentários, quiz e perfil; sem erros na consola e sem *overflow* em
  telemóvel.
