// "Banco de dados" em memória. Os dados somem quando o servidor reinicia.

export const usuarios = [];

export const alunos = [
    { id: 1, nome: "Mel",  ra: "11111", nota1: 8.5, nota2: 9.5 },
    { id: 2, nome: "Snoopy",    ra: "22222", nota1: 7.5, nota2: 7 },
    { id: 3, nome: "Toby", ra: "33333", nota1: 3,   nota2: 4 }
];

export const buscarAluno = (id) => alunos.find((a) => a.id === Number(id));
