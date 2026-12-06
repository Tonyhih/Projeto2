// Rotas do painel do back-office
const router = require("express").Router();
const controller = require("../controllers/stats.controller");
const { checkAdmin } = require("../init/middleware");

router.get("/", checkAdmin, controller.get);

module.exports = router;
