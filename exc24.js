const prompt = require ("prompt-sync") ();

console.log ("Calculo de raiz")
let Base = Number (prompt("Insira o valor da Base: "));
let indice = Number (prompt("Insira o valor do indice da raiz: ")); 


let raiz = Base ** (1 / indice); 

  


console.log(`A raiz da Base ${Base} com indice ${indice} é = ${raiz.toFixed(1)}`); 