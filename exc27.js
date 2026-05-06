const prompt = require ("prompt-sync") ();

console.log ("Cálculo da Diferença entre Dois Números Inteiros"); 
let primeiro_numero = Number (prompt("Insira o valor do primeiro numero: "));
let segundo_numero = Number (prompt("Insira o valor do segundo numero: ")); 

let diferença;

if (primeiro_numero > segundo_numero) {
 diferença = primeiro_numero - segundo_numero; 
} else {
  diferença = primeiro_numero - segundo_numero;
}


console.log(`A diferença entre o maior e menor é: ${diferença}`); 