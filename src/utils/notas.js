export const NOTA_MINIMA = 6;

export const calcularMedia = (aluno) => (aluno.nota1 + aluno.nota2) / 2;

export const situacao = (aluno) =>
    calcularMedia(aluno) >= NOTA_MINIMA ? "aprovado" : "reprovado";
