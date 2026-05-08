const prompt = require("prompt-sync")();

console.log("Multiplicação e Verificação");

let num = Number(prompt("Insira o valor do num: "));



let resultado = num * 2;

if (resultado > 30) {
    console.log(resultado);
}