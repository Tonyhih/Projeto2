// Configuração da aplicação Animalec (back-end)
// Os valores podem ser substituídos por variáveis de ambiente.
// NÃO coloques aqui palavras-passe reais (p. ex. a URI do MongoDB Atlas da turma):
// usa a variável de ambiente MONGODB_URI.

module.exports = {
  mongodb: {
    // Base de dados local usada nos testes (MongoDB Community + Studio 3T)
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017/test",
  },
  auth: {
    // Chave usada para assinar os JSON Web Tokens
    secret: process.env.JWT_SECRET || "animalec-chave-de-desenvolvimento",
    // Tempo de validade do token
    expiration: process.env.JWT_EXPIRATION || "8h",
    saltRounds: 10,
  },
  email: {
    // Sem SMTP configurado, as mensagens de contacto são apenas registadas na consola
    host: process.env.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    admin: process.env.ADMIN_EMAIL || "admin@animalec.pt",
  },
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
  },
  server: {
    port: Number(process.env.PORT) || 8080,
  },
};
