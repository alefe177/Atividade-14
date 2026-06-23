
const tamanho = 4;
const matriz = [];


for (let i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (let j = 0; j < tamanho; j++) {
        matriz[i][j] = (i === j) ? 1 : 0;
    }
}


let matrizFormatada = "Matriz Identidade 4x4:\n\n";

for (let i = 0; i < tamanho; i++) {
 
    matrizFormatada += matriz[i].join("   ") + "\n";
}


alert(matrizFormatada);
