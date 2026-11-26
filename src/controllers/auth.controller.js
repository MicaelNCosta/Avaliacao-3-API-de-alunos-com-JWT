import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { usuarios } from "../data/store.js";

export async function cadastrar(req, res, next) {
    try {
        const { username, password } = req.body || {};

        if (!username || !password) {
            return res.status(400).json({ message: "Informe username e password!" });
        }
        if (usuarios.some((u) => u.username === username)) {
            return res.status(409).json({ message: "Usuário já existe!" });
        }

        const senhaHash = await bcrypt.hash(password, 10);
        usuarios.push({ username, senhaHash });

        res.status(201).json({ message: "Usuário criado!" });
    } catch (erro) {
        next(erro);
    }
}

export async function entrar(req, res, next) {
    try {
        const { username, password } = req.body || {};
        const usuario = usuarios.find((u) => u.username === username);

        const senhaOk = usuario && password
            ? await bcrypt.compare(password, usuario.senhaHash)
            : false;

        if (!senhaOk) {
            return res.status(401).json({ message: "Login Incorreto!" });
        }

        const token = jwt.sign(
            { username: usuario.username },
            process.env.JWT_SECRET,
            { expiresIn: "1h", algorithm: "HS256" }
        );

        res.json({
            message: `Login efetuado pelo usuário ${usuario.username}.`,
            jwt: token
        });
    } catch (erro) {
        next(erro);
    }
}
