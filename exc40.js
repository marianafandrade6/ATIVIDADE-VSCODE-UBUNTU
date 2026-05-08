const prompt = require("prompt-sync")();

console.log("Soma e Verificação");

let num1 = Number(prompt("Insira o valor do num1: "));
let num2 = Number(prompt("Insira o valor do num2: "));
let num3 = Number(prompt("Insira o valor do num3: "));


let soma = num1 + num2 + num3;

if (soma > 100) {
    console.log(soma);
}