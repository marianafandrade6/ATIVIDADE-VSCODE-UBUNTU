const prompt = require ('prompt-sync') ();

console.log ('Calculo do produto e da soma de quatro numeros'); 

//Entrada de dados 

const Numero1 =  Number(prompt('Digite o primeiro numero: '));
const Numero2 =  Number(prompt('Digite o segundo numero: '));
const Numero3 =  Number(prompt('Digite o terceiro numero:'));
const Numero4 =  Number(prompt('Digite o quarto numero:'));


//Processamento 

const produto = ('Numero1 * Numero3');
const soma = ('Numero2 + Numero4');




//Saida de dados 

console.log ("O produto do Numero1 e Numero3 é:" + (Numero1 * Numero3)); 
console.log ("A soma do Numero2 e Numero4 é:" + (Numero2 + Numero4));