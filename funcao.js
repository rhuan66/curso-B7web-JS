// Criação de uma função
function nomeFuncao() {

    //Aqui eu coloco o conteudo da funçao
    console.log('Conteudo da função')

}
// Usando uma função
nomeFuncao()




//passando paramentro para uma funcao (n1,n2)
function somar(n1, n2) {
    let resultado = n1 + n2
    console.log('Resultado: ' + resultado)
}
// 0 valor 10 vai substituir o n1 e o valor 15 o n2
somar(10, 15)


function nomeCompleto(nome, sobrenome){
    //o return vai retorna algo, qualque codigo depois dele vai ser ignorado
    return `${nome} ${sobrenome}` 
}
//o retorno da minha funcao esta sendo guardada na variavel completo
let completo = nomeCompleto('Rhuan', 'Santos')
console.log(completo)



// Aqui tem apenas a funcao criada 
function maiorDeIdade(idade) {
    if(idade >= 18) {
        return true
    }else {
        return false 
    }
}

//Parte de execucao de codigo
let idade = 10
// A variavel verificacao vai pegar o resultado da funcao maior de idade 
let verificao = maiorDeIdade(idade)

//vai verificar se na verificacao foi true ou false
if(verificao) {
    console.log('É maior de idade')
}else {
    console.log('É menor de idade')
}


// Funcao dentro de outra funcao 
function addSquares(a,b) {
    const square= (x) => x * x // arrowFunction para otimizar o codigo, nao deixando ele muito grande. 
                               // Poderia usar outra funcao 

    let sqrA = square(a)
    let sqrB = square(b)
    return sqrA + sqrB
}

console.log(addSquares(2,3))