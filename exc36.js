const prompt = require("prompt-sync")();

console.log("Par ou Ímpar");


let num = Number(prompt("Insira o valor do num: "));


if (num % 2 === 0) {
   console.log(`O num é: Par`);
} else {
    console.log(`O num é: Ímpar`);
}

