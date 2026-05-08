const prompt = require("prompt-sync")();

console.log("Verificação de Faixa de Valor");


let valor = Number(prompt("Insira o valor do num: "));


if (valor >= 1 && valor <= 9) {
   console.log(`O valor esta na faixa permitida`);
} else {
    console.log(`O valor não esta na faoxa permitida`);
}