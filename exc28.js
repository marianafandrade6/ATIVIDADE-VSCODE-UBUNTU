const prompt = require ("prompt-sync") ();

console.log ("Classificação de Número Positivo ou Negativo");

let numero = Number (prompt("Insira o valor de um numero inteiro: "));
 


if (numero > 0) {
 console.log("Positivo");

} else if (numero < 0) {
  console.log("Negativo");
}
else {

console.log("Neutro (Zero)");

}

