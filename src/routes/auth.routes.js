import { Router } from "express";
import { cadastrar, entrar } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", cadastrar);
router.post("/login", entrar);

export default router;
