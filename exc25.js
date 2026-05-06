const prompt = require ("prompt-sync") ();

console.log ("Sucessor e Antecessor de um Número Inteiro"); 
let numero = Number (prompt("Insira um numero inteiro: "));


let Sucessor = numero + 1;

let antecessor = numero - 1; 

  


console.log(`Sucessor: ${Sucessor} antecessor ${antecessor}`); 