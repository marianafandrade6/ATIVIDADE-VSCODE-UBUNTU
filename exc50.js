const prompt = require ('prompt-sync')();
console.log ("Sequência de Fibonacci");
let termo1 = 0;
let termo2 = 1;
let proximoTermo; 
let quantidadeTermos = Number(prompt("Digite a quantidade de termos da sequencia de Fibonacci: "));

console.log("Sequencia de Fibonacci: ");
for (let i = 1; i <= quantidadeTermos; i++) {
    console.log(termo1)
    proximoTermo = termo1 + termo2;
    termo1 = termo2
    termo2 = proximoTermo;
}