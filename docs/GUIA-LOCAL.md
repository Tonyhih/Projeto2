# Guia para correr o projeto localmente

## 1. Instalar o software

| Software | Para quê | Onde |
| --- | --- | --- |
| Node.js 18+ (LTS) | Correr o back-end e o front-end | <https://nodejs.org> |
| MongoDB Community Server | Base de dados | <https://www.mongodb.com/try/download/community> |
| Studio 3T ou MongoDB Compass (opcional) | Ver os dados | <https://studio3t.com> · <https://www.mongodb.com/products/compass> |
| Postman (opcional) | Testar a API | <https://www.postman.com/downloads> |

**Alternativa ao MongoDB instalado:** com Docker basta um comando.

```bash
docker run -d --name mongo -p 27017:27017 mongo:7
```

## 2. Back-end (porta 8080)

```bash
cd animalec-backend
npm install
```

Confirmar em `config/config.js` que o URI é `mongodb://localhost:27017/test`. Depois carregar
os dados de exemplo e arrancar o servidor:

```bash
npm run seed
```

```bash
npm start
```

Deve aparecer `Your app is listening on 8080`. Para recarregar ao gravar ficheiros, usar
`npm run dev` (`node --watch`, Node 18.11+).

### Testar com o Postman

1. `POST http://localhost:8080/auth` com o corpo JSON `{"username":"admin","password":"admin"}`.
2. Copiar o valor do cabeçalho **Authorization** da resposta.
3. `GET http://localhost:8080/animals` com o cabeçalho `Authorization: <token>`.

Também se pode importar `docs/Animalec.postman_collection.json`: o pedido "Login" guarda o token
automaticamente.

### Ver os dados no Studio 3T / Compass

Ligar a `mongodb://localhost:27017` e abrir a base **test**. Coleções: `users`, `animals`,
`questions`, `quizzes`, `sponsors`, `experts`.

## 3. Front-end (porta 8081)

```bash
cd animalec-frontend
npm install
npm run serve
```

Confirmar que `src/api/config.js` tem `API_URL = "http://localhost:8080"`. Abrir
<http://localhost:8081>, clicar em **Login** e entrar com `admin` / `admin`: aparece a mensagem
**"Bem-vindo, Admin!"**. O back-office abre-se em **ADMIN** na barra de navegação.

Também é possível importar a pasta `animalec-frontend` no **Vue UI** (`vue ui`) e usar a tarefa
*serve* a partir daí.

## 4. Problemas comuns

| Sintoma | Causa provável |
| --- | --- |
| `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017` | O MongoDB não está a correr |
| "Failed to fetch" no front-end | O back-end não está a correr na porta 8080 |
| 401 "Token inválido ou expirado" | O token expirou (8 h): fazer login outra vez |
| 403 em `/sponsors` ou `/experts` | O utilizador não é administrador |
| Porta 8080 ou 8081 ocupada | Fechar o outro processo ou mudar `PORT` / `vue.config.js` |
