const readline = require('readline');
const cardapio = ["Pizza", "Hambúrguer", "Salada", "Refrigerante"];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Escolha uma opção do cardápio:");
console.log("1 - Pizza\n2 - Hambúrguer\n3 - Salada\n4 - Refrigerante");
rl.question("Digite o número da opção: ", (opcao) => {
    const escolha = cardapio[opcao - 1];
    if (escolha) {
        console.log(`Você escolheu: ${escolha}`);
    } else {
        console.log("Opção inválida!");
    }
    rl.close();
})