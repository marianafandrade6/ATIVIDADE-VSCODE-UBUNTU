const prompt = require ("prompt-sync") ();

console.log ("Cálculo do Volume de uma Esfera")
let raio  = Number (prompt("Insira o valor do raio: "));


const PI = 3.14;



console.log(`Volume da esfera: `+ ((4/3) * PI * (raio ** 3))); 