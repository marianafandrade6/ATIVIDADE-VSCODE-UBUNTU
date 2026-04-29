const prompt = require('prompt-sync')();
console.log ("---conversor de temperatura (Celcius > Fahrenheit");

//Entrada de dados
const celcius = Number(prompt('Digete a temperatura em graus Celcius: '));



//  Validação 
if (isNaN(celcius)){
    console.log ("ERROR:O VALOR INSERIDO NÃO É VÁLIDO")

}else{




//Processamento 
const farhrenheint = (celcius * 9/5) + 32;






//Saida de dados 
console.log (`\nResultados:`);
console.log (`${celcius}°C equivale a ${farhrenheint.toFixed(1)}°F`);





}