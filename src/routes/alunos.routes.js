import { Router } from "express";
import * as c from "../controllers/alunos.controller.js";

const router = Router();


router.get("/medias", c.listarMedias);
router.get("/aprovados", c.listarSituacao);

router.get("/", c.listar);
router.post("/", c.criar);

router.get("/:id", c.obter);
router.put("/:id", c.atualizar);
router.delete("/:id", c.remover);

export default router;
