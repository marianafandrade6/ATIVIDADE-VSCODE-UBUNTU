const prompt = require('prompt-sync')();

console.log('Cálculo da Área de uma Circunferência') 

 const raio = Number(prompt('Digite o valor do raio: '));

const PI = 3.14;

console.log ("Area do circulo: " + (PI * (raio ** 2)));


