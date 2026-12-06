// Rotas da autenticação
const router = require("express").Router();
const controller = require("../controllers/auth.controller");
const { checkAuth } = require("../init/middleware");

router.post("/", controller.login);
router.get("/", checkAuth, controller.me);

module.exports = router;
