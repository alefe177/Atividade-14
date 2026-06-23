const alunos = [];
const quantAlunos = 6;

for (let i = 0; i < quantAlunos; i++) {
    const nome = prompt(`Digite o nome do ${i + 1}º aluno:`);
    alunos.push(nome);
}
const alunosInvertidos = alunos.toReversed();

console.log("Listagem de alunos do último para o primeiro:");
alunosInvertidos.forEach(function(aluno, indice) {
    console.log(`${indice + 1}. ${aluno}`);
});