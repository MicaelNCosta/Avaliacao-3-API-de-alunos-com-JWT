import jwt from "jsonwebtoken";


export function exigirToken(req, res, next) {
    const cabecalho = req.header("Authorization") || "";
    const [tipo, token, ...sobra] = cabecalho.trim().split(/\s+/);

    if (!token || sobra.length > 0 || tipo.toLowerCase() !== "bearer") {
        return res.status(401).json({ message: "Acesso negado. Token não fornecido." });
    }

    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
        return next();
    } catch (erro) {
        if (erro.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Acesso negado. Token expirado." });
        }
        if (erro.name === "JsonWebTokenError") {
            return res.status(403).json({ message: "Acesso negado. Token inválido." });
        }
        return res.status(403).json({ message: "Acesso negado. Erro na verificação do token." });
    }
}
