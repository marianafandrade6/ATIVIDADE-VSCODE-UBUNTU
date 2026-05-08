const prompt = require("prompt-sync")();

console.log("Maior e Menor Valor");

let num1 = Number(prompt("Insira o valor do num1: "));
let num2 = Number(prompt("Insira o valor do num2: "));
let num3 = Number(prompt("Insira o valor do num3: "));
let num4 = Number(prompt("Insira o valor do num4: ")); 
let num5 = Number(prompt("Insira o valor do num5: "));

let maior_valor = num1;
let menor_valor = num1;


if (num2 > maior_valor) {maior_valor = num2;}
if (num2 < menor_valor) {menor_valor = num2;}

if (num3 > maior_valor) {maior_valor = num3;}
if (num3 < menor_valor) {menor_valor = num3;}

if (num4 > maior_valor) {maior_valor = num4;}
if (num4 < menor_valor) {menor_valor = num4;}

if (num5 > maior_valor) {maior_valor = num5;}
if (num5 < menor_valor) {menor_valor = num5;}


console.log(`\nmaior valor: ${maior_valor}`);
console.log(`\nmenor valor: ${menor_valor}`);