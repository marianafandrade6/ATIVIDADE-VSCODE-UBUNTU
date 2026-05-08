const prompt = require("prompt-sync")();

console.log("Valores Divisíveis por 2 e 3");

let num1 = Number(prompt("Insira o valor do num1: "));
let num2 = Number(prompt("Insira o valor do num2: "));
let num3 = Number(prompt("Insira o valor do num3: "));
let num4 = Number(prompt("Insira o valor do num4: ")); 

console.log(`\nValores que atendem aos critérios: `);


if (num1 % 2 === 0 && num1 % 3 === 0) {
   console.log(num1);
} 
 
if (num2 % 2 === 0 && num2 % 3 === 0) {
   console.log(num2);

}

if (num3 % 2 === 0 && num3 % 3 === 0){
   console.log(num3);   

}

if (num4 % 2 === 0 && num4 % 3 === 0){
   console.log(num4);

}

