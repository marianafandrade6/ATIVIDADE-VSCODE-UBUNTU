const prompt = require("prompt-sync")();

let numero = Number(prompt("Insira um numero para ver sua tabuada: "));

console.log(`Tabuada de ${numero}`);
for (let i = 1; i <= 10; i++) { 
    console.log(`${numero} x ${i} = ${numero * i} `);

}