// Ligação à base de dados MongoDB (Mongoose)
const mongoose = require("mongoose");
const config = require("../config/config");

async function connect() {
  try {
    await mongoose.connect(config.mongodb.uri);
    console.log(`Ligado ao MongoDB (${mongoose.connection.name})`);
  } catch (err) {
    console.error("Erro ao ligar ao MongoDB:", err.message);
    process.exit(1);
  }
}

module.exports = { connect, mongoose };
