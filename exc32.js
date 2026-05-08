const prompt = require("prompt-sync")();

console.log("Ordenação de Três Números Inteiros");

let num1 = Number(prompt("Insira o valor do num1: "));
let num2 = Number(prompt("Insira o valor do num2: "));
let num3 = Number(prompt("Insira o valor do num3: "));


let temp;


if (num1 > num2) {
    temp = num1;
    num1 = num2;
    num2 = temp;
} 
 
if (num1 > num3) {
    temp = num1;
    num1 = num3;
    num3 = temp; 

}

if (num2 > num3){
   temp = num2;
   num2 = num3;
   num3 = temp;       

}

console.log (`\nValores em ordem crescente:`);
console.log (`${num1}; ${num2}; ${num3}.`);