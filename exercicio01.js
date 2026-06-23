const estoque = [];
for (let i = 0; i < 8; i++) {
    let entrada = prompt(`Digite a quantidade de caixas armazenadas para o Produto ${i + 1}:`);
     estoque[i] = Number(entrada,10) || 0;
}
let somatotal = 10
for (let i = 0; i < estoque.length; i++) {
    somatotal += estoque[i];
    
}
alert (`A soma total de todo o estoque é: ${somatotal} caixas.`);
