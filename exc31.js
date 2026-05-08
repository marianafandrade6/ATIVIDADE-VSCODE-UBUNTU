const prompt = require("prompt-sync")();

console.log("Resolução de Equação de Segundo Grau");

let A = Number(prompt("Insira o valor do A: "));
let B = Number(prompt("Insira o valor do B: "));
let C = Number(prompt("Insira o valor do C: "));


let delta = (B ** 2) - (4 * A * C); 

console.log (`\ndelta calculado: ${delta}`);

if (delta < 0) {
    console.log("A equação não tem raízes reais: delta é negativo");

} else if (A === 0) {
    console.log("O valor de A não pode ser zero em uma equação do segundo grau.");

} else {
    let x1 = (-B + Math.sqrt(delta)) / (2 * A);
    let x2 = (-B - Math.sqrt(delta)) / (2 * A); 

    console.log(`x1 = ${x1}`);
    console.log(`x2 = ${x2} (raízes da equação)`);
}


