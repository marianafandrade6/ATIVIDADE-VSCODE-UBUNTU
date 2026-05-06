const prompt = require ("prompt-sync") ();

console.log ("Cálculo de Potencia")
let Base = Number (prompt("Insira o valor da base: "));
let Expoente = Number (prompt("Insira o valor do expoente: "));
  


console.log(`O resultado é ${Base ** Expoente}`); 