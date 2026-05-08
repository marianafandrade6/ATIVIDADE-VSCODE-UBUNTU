const prompt = require("prompt-sync")();

console.log("Quadrados na Faixa de Valores");

let variavel = Number(prompt("Insira o valor do num: "));


if (variavel >= 15 && variavel <= 200) {
    let quadrado = variavel ** 2;
    console.log(`o quadrado de ${variavel} é: ${quadrado}`);
} else{ 
    console.log("O valor digitado não esta na faixa de 15 a 200.");
}