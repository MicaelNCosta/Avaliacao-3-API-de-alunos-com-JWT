import express from "express";
import authRoutes from "./routes/auth.routes.js";
import alunosRoutes from "./routes/alunos.routes.js";
import { exigirToken } from "./middlewares/exigirToken.js";
import { rotaNaoEncontrada, erroGeral } from "./middlewares/erros.js";

const app = express();

app.use(express.json());


app.use(authRoutes);


app.use("/alunos", exigirToken, alunosRoutes);

app.use(rotaNaoEncontrada);
app.use(erroGeral);

export default app;
