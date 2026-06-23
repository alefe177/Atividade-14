const codigos = ['A123', 'B456', 'C789', 'D011', 'E012', 'F013', 'G014', 'H015', 'I016', 'J017'];
let codigoBuscado = prompt("Qual codigo voce deseja rastrear?")
let indiceEncontrado = -1;

for (let i = 0; i < codigos.length; i++) {
    if (codigos[i] === codigoBuscado) {
        indiceEncontrado = i;
        break; 
    }
}
if (indiceEncontrado !== -1) {
    alert("Código encontrado! O índice é: " + indiceEncontrado);
} else {
    alert("Código não cadastrado");
}