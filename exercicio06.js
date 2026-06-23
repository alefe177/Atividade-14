const matriz = [ [], [], []];
alert("Por favor, preencha a matriz 3x3 com 9 valores inteiros.");
for (let linha = 0; linha < 3; linha++) {
  for (let coluna = 0; coluna < 3; coluna++) {
    let valor = parseInt(prompt(`Digite o valor para a posição [${linha}][${coluna}]:`));
    matriz[linha][coluna] = valor;
  }
}

let matrizVisual = "";
for (let linha = 0; linha < 3; linha++) {
  matrizVisual += matriz[linha].join("    ") + "\n";
}
alert(matrizVisual);