// Rotas da entidade Utilizador
const router = require("express").Router();
const controller = require("../controllers/user.controller");
const { checkAuth, checkAdmin, optionalAuth } = require("../init/middleware");

router.get("/ranking", controller.ranking); // público
router.get("/", checkAuth, controller.list);
router.get("/:id", checkAuth, controller.getOne);
router.post("/", optionalAuth, controller.create); // registo público
router.put("/:id", checkAuth, controller.update);
router.delete("/:id", checkAdmin, controller.remove);

module.exports = router;
