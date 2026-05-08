const prompt = require('prompt-sync')();
let somatorio = 0;
let contador = 0;
while (contador < 10) {
    let valor = Number(prompt("Digite um valor: "));
    somatorio += valor;
    contador ++;
}

let media = somatorio / 10;
console.log(`o somatorio dos des valores é: ${somatorio}`);
console.log(`a media dos dez valores é: ${media}`);