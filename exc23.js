const prompt = require ("prompt-sync") ();

console.log ("Conversão de Pés para Metros")
let Pés = Number (prompt("Insira uma medida em pés: "));

let Metros = Pés * 0.3048; 

  


console.log(`Metros = ${Metros.toFixed(3)}`); 