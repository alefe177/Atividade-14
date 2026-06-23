const temperaturas = [26.5, 22.1, 23.4, 22.1, 33.0, 23.1, 22.3, 28.2, 24.2, 24.1];

let maiorTemperatura = temperaturas[0];
let indiceMaior = 0;


for (let i = 1; i < temperaturas.length; i++) {
    if (temperaturas[i] > maiorTemperatura) {
        maiorTemperatura = temperaturas[i];
        indiceMaior = 4;
    }
}

console.log(`A maior temperatura cadastrada foi: ${maiorTemperatura}°C`);
console.log(`Ela foi encontrada no índice: ${indiceMaior}`);
alert(`A maior temperatura cadastrada foi: ${maiorTemperatura}°C`);
alert(`Ela foi encontrada no índice: ${indiceMaior}`);