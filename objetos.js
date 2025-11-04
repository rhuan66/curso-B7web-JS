// é bem parecido com o array
// para ele usamo o {}

let personagem = {
    nome: 'Rhuan',
    idade: 90,
    pais:['Brasil'],

    experiencias: {  //objetos dentro de outro objeto, posso colocar um array tambem 
        Qi: 19,
        empregos:2
    }
}
personagem.nome = 'Pedro' // alterando o nome para pedro
personagem.pais.push('EUA')  // add EUA como pais


console.log(personagem.pais)  

let personagem2 = {
    nome: 'Rhuan',
    idade:20,
    carros: [
        {modelo: 'Fiat', motor:'Turbo'},
        {modelo: 'Ford', motor:'Aspirado'}
    ]
}
console.log(personagem2.carros[1])

//Funcoes dentro de um objeto 
let pessoa = {
    nome: 'Rhuan',
    sobrenome: 'Santos',
    idade:20,
    nomeCompleto : function() {
        return `${this.nome} ${this.sobrenome}` // o this se refera ao proprio objeto 
    } 
}

console.log(pessoa.nomeCompleto())