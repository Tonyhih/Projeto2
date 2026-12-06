// Rotas do formulário de contactos
const router = require("express").Router();
const controller = require("../controllers/contact.controller");

router.post("/", controller.send); // público

module.exports = router;
