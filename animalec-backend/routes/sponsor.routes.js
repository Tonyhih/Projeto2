// Rotas da entidade Sponsor (patrocinador)
const router = require("express").Router();
const controller = require("../controllers/sponsor.controller");
const { checkAdmin } = require("../init/middleware");

router.get("/", checkAdmin, controller.list);
router.get("/:id", checkAdmin, controller.getOne);
router.post("/", checkAdmin, controller.create);
router.put("/:id", checkAdmin, controller.update);
router.delete("/:id", checkAdmin, controller.remove);

module.exports = router;
