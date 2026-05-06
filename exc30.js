const prompt = require("prompt-sync")();

console.log("Cálculo da Média e Verificação de Aprovação");

let nota1 = Number(prompt("Insira o valor da nota1: "));
let nota2 = Number(prompt("Insira o valor da nota2: "));
let nota3 = Number(prompt("Insira o valor da nota3: "));
let nota4 = Number(prompt("Insira o valor da nota4: "));

let media = (nota1 + nota2 + nota3 + nota4) / 4;

// Exibindo a média primeiro
console.log(`Média: ${media.toFixed(1)}`);

// Lógica de decisão correta:
if (media > 7) {
    console.log("Situação: Aprovado");
} else if (media >= 5) {
    console.log("Situação: Exame");
} else {
    console.log("Situação: Reprovado");
}