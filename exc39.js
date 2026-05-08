const prompt = require("prompt-sync")();

console.log("Múltiplo de 3 e 5");

let num = Number(prompt("Insira o valor do num: "));


if (num % 3 === 0 && num % 5 === 0) {
   console.log(num);
} 
 