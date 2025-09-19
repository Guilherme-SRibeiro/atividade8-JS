const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const precoNormal = 20;

rl.question('Digite o nome do cliente: ', (nome) => {
    rl.question('Digite a idade do cliente: ', (idadeStr) => {
        const idade = parseInt(idadeStr);
        rl.question('É estudante? (s/n): ', (estudanteStr) => {
            const estudante = estudanteStr.trim().toLowerCase() === 's';
            let preco = precoNormal;
            if (idade < 12) {
                preco = 0;
            } else if (idade >= 60) {
                preco = precoNormal * 0.7;
            } else if (estudante) {
                preco = precoNormal / 2;
            }
            console.log(`Cliente: ${nome}, Idade: ${idade} anos, Estudante: ${estudante ? 'Sim' : 'Não'}, Valor do ingresso: R$ ${preco.toFixed(2)}`);
            rl.close();
        });
    });
});