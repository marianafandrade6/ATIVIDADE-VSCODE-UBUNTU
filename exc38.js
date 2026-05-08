const prompt = require("prompt-sync")();

console.log("Verificação de Valor Menor ou Igual a 3");


let valor = Number(prompt("Insira um valor: "));


if (valor <= 3) {
   console.log(valor);
}