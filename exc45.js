const prompt = require('prompt-sync')();
let somaPares = 0;
for (let i =2; i <= 500; i += 2) {
    somaPares += i;
}
console.log(`A soma dos valores pares de 1 a 500 é:  ${somaPares}`);
