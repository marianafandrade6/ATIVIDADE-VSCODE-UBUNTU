const prompt = require('prompt-sync')();
let soma = 0;
for (let i = 1; i <= 100; i++) {
    soma +=i;
}
console.log(`A soma dos cem primeiro numero naturais é: ${soma}`);