const prompt = require('prompt-sync')();
console.log ("Potência de uma Base Elevada a um Expoente");
let potencia = 1;
let base = Number(prompt("Digite o valor da base: "));
let expoente = Number(prompt("Digite o valor do expoente: "));

for (let i = 1; i <= expoente; i++) {
    potencia *=base;

}console.log(`${base} elevado a ${expoente} é: ${potencia}`);