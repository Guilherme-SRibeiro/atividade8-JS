let aluno1 = { nome: "Guilherme", notas: [8,7]}
let aluno2 = { nome: "Ana", notas: [6,5]}
let aluno3 = { nome: "Carlos", notas: [9,8]}

function resultado(aluno){
    let media = (aluno.notas[0] + aluno.notas[1]) / 2
    let situacao = media >= 7 ? "Aprovado" : "Reprovado"
    console.log(`Aluno: ${aluno.nome},  Media: ${media.toFixed(2)}, ${situacao}`)
}

resultado(aluno1)
resultado(aluno2)
resultado(aluno3)