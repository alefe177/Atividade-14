
const linhas = 2;
const colunas = 3;


const matrizA = [];
const matrizB = [];
const matrizC = [];


for (let i = 0; i < linhas; i++) {
    matrizA[i] = [];
    for (let j = 0; j < colunas; j++) {
        let valor = parseFloat(prompt(`Matriz A - Digite o valor para a posição [Linha ${i + 1}, Coluna ${j + 1}]:`));
        matrizA[i][j] = isNaN(valor) ? 0 : valor;
    }
}


for (let i = 0; i < linhas; i++) {
    matrizB[i] = [];
    for (let j = 0; j < colunas; j++) {
        let valor = parseFloat(prompt(`Matriz B - Digite o valor para a posição [Linha ${i + 1}, Coluna ${j + 1}]:`));
        matrizB[i][j] = isNaN(valor) ? 0 : valor;
    }
}


for (let i = 0; i < linhas; i++) {
    matrizC[i] = []; 
    for (let j = 0; j < colunas; j++) {
        
        matrizC[i][j] = matrizA[i][j] + matrizB[i][j];
    }
}

let resultadoHTML = " RESULTADO DA SOMA \n\nMatriz C:\n";

for (let i = 0; i < linhas; i++) {
   
    resultadoHTML += `[  ${matrizC[i].join("   ")}  ]\n`;
}


alert(resultadoHTML);
