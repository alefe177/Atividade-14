
const totalEquipes = 3;
const totalTrimestres = 4;
const matrizDesempenho = [];

for (let i = 0; i < totalEquipes; i++) {
    matrizDesempenho[i] = []; 
    
    for (let j = 0; j < totalTrimestres; j++) {
      
        let pontuacao = parseFloat(prompt(`Digite a pontuação da Equipe ${i + 1} no ${j + 1}º Trimestre:`));
        
       
        matrizDesempenho[i][j] = isNaN(pontuacao) ? 0 : pontuacao;
    }
}


for (let i = 0; i < totalEquipes; i++) {
   
    let maiorPontuacao = Math.max(...matrizDesempenho[i]);
    
  
    alert(`Equipe ${i + 1}:\nA maior pontuação registrada foi: ${maiorPontuacao}`);
}
