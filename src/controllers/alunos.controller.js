import { alunos, buscarAluno } from "../data/store.js";
import { calcularMedia, situacao } from "../utils/notas.js";

const naoEncontrado = (res) =>
    res.status(404).json({ message: "Aluno não encontrado!" });

export const listar = (req, res) => res.json(alunos);

export const listarMedias = (req, res) =>
    res.json(alunos.map((a) => ({ nome: a.nome, media: calcularMedia(a) })));

export const listarSituacao = (req, res) =>
    res.json(alunos.map((a) => ({ nome: a.nome, status: situacao(a) })));

export function obter(req, res) {
    const aluno = buscarAluno(req.params.id);
    if (!aluno) return naoEncontrado(res);
    res.json(aluno);
}

export function criar(req, res) {
    const { id, nome, ra, nota1, nota2 } = req.body || {};

    if ([id, nome, ra, nota1, nota2].some((v) => v === undefined || v === "")) {
        return res.status(400).json({ message: "Informe id, nome, ra, nota1 e nota2!" });
    }
    if (buscarAluno(id)) {
        return res.status(409).json({ message: "Já existe um aluno com esse id!" });
    }

    alunos.push({ id: Number(id), nome, ra: String(ra), nota1: Number(nota1), nota2: Number(nota2) });

    res.status(201).json({ message: "Aluno criado com sucesso!" });
}

export function atualizar(req, res) {
    const aluno = buscarAluno(req.params.id);
    if (!aluno) return naoEncontrado(res);

    const { nome, ra, nota1, nota2 } = req.body || {};

    if (nome !== undefined) aluno.nome = nome;
    if (ra !== undefined) aluno.ra = String(ra);
    if (nota1 !== undefined) aluno.nota1 = Number(nota1);
    if (nota2 !== undefined) aluno.nota2 = Number(nota2);

    res.json(aluno);
}

export function remover(req, res) {
    const posicao = alunos.findIndex((a) => a.id === Number(req.params.id));
    if (posicao === -1) return naoEncontrado(res);

    alunos.splice(posicao, 1);
    res.json({ message: "Aluno removido!" });
}
