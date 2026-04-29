 const prompt = require('prompt-sync')();
 let salario = Number(prompt("Digite o salario do trabalhador: "));
 let porcetagem = Number(prompt("Digite a porcetagem de aumento: "));

console.log("Aumento: " + salario * (porcetagem / 100));
console.log("Salario com aumento: " + (salario + (salario * (porcetagem / 100))));



