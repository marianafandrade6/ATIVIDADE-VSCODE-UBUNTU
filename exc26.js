const prompt = require ("prompt-sync") ();

console.log ("Cálculo do Quadrado da Divisão de Dois Números Inteiros"); 
let primeiro_numero = Number (prompt("Insira o valor do primeiro numero: "));
let segundo_numero = Number (prompt("Insira o valor do segundo numero: ")); 

let resultadoDivisao = primeiro_numero / segundo_numero;

let resultadoQuadrado = resultadoDivisao ** 2; 




  


console.log(`resultado: ${resultadoQuadrado}`); 