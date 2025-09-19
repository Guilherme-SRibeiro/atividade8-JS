const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite a idade: ', (idadeStr) => {
    const idade = parseInt(idadeStr);
    if (idade < 16) {
        console.log(`idade: ${idade} anos, não pode votar`);
    } else if ((idade >= 16 && idade < 18) || idade > 70) {
        console.log(`idade: ${idade} anos, voto opcional`);
    } else {
        console.log(`idade: ${idade} anos, voto obrigatório`);
    }
    rl.close();
});