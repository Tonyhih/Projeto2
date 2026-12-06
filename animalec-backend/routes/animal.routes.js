// Rotas da entidade Animal (+ rotas públicas de sponsors/experts do animal)
const router = require("express").Router();
const controller = require("../controllers/animal.controller");
const { checkAuth, checkAdmin } = require("../init/middleware");

router.get("/", checkAuth, controller.list);
router.get("/:id/sponsors", controller.publicSponsors); // público (só ativos)
router.get("/:id/experts", controller.publicExperts); // público (só disponíveis)
router.get("/:id", checkAuth, controller.getOne);
router.post("/", checkAdmin, controller.create);
router.put("/:id", checkAuth, controller.update);
router.delete("/:id", checkAdmin, controller.remove);

module.exports = router;
