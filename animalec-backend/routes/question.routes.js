// Rotas da entidade Questão
const router = require("express").Router();
const controller = require("../controllers/question.controller");
const { checkAuth, checkAdmin } = require("../init/middleware");

router.get("/", checkAuth, controller.list);
router.get("/:id", checkAuth, controller.getOne);
router.post("/", checkAdmin, controller.create);
router.put("/:id", checkAdmin, controller.update);
router.delete("/:id", checkAdmin, controller.remove);

module.exports = router;
