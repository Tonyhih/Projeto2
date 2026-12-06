// Ponto de entrada do servidor Animalec
const config = require("./config/config");
const db = require("./init/db");
const app = require("./init/router");

const port = config.server.port;

db.connect().then(() => {
  app.listen(port, () => {
    console.log(`Your app is listening on ${port}`);
  });
});
