const matriz = [
    [10, 2, 5],
    [8, 20, 4],
    [3, 9, 30]];

let diagonalPrincipal = [];
let soma = 0;

console.log("Elementos da Diagonal Principal:");
for (let i = 0; i < matriz.length; i++) {
    let elemento = matriz[i][i];
    diagonalPrincipal.push(elemento);
    soma += elemento;
    console.log(`Posição [${i}][${i}]: ${elemento}`);
}

console.log(`Valores identificados: ${diagonalPrincipal.join(', ')}`);
console.log(`Somatório final: ${soma}`);
alert(`Valores identificados: ${diagonalPrincipal.join(', ')}`);
alert(`A soma desses numeros é: ${soma}`);