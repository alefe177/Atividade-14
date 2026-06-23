const notas = [5.5, 6.0, 2.4, 9.6, 8.9];
let soma = 0;
for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}
const mediaTurma = soma / notas.length;
console.log(`Média geral da turma: ${mediaTurma.toFixed(2)}`);
alert(`Média geral da turma: ${mediaTurma.toFixed(2)}`)
let alunosAcimaDaMedia = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] > mediaTurma) {
        alunosAcimaDaMedia++;
    }
}

console.log(`Quantidade de alunos com nota acima da média: ${alunosAcDMedia}`);
alert(`Quantidade de alunos com nota acima da média: ${alunosAcDaMedia}`);