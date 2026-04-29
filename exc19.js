const prompt = require ('prompt-sync')();

console.log ("Cálculo das Quatro Operações Básicas");
let n1 = Number(prompt("Digite o primeiro numero: "));
let n2 = Number(prompt("Digite o segundo numero: "));
let soma = n1+n2;
let subtração = n1 - n2;
let multiplicação = n1 * n2;
let divisão = n1 / n2;


console.log (`A soma do primeiro numero e segundo numero é: ${soma}`);
console.log (`A multiplicação do primeiro numero e segundo numero é: ${multiplicação}`); 
console.log (`A subtração do primeiro numero e segundo numero é: ${subtração}`);
console.log (`A divisão do primeiro numero e segundo numero é: ${divisão}`); 