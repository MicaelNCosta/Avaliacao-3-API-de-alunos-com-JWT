

export function rotaNaoEncontrada(req, res) {
    res.status(404).json({ message: "Rota não encontrada!" });
}


export function erroGeral(erro, req, res, next) {
    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({ message: "JSON inválido no corpo da requisição!" });
    }
    console.error(erro);
    res.status(500).json({ message: "Erro interno do servidor!" });
}
