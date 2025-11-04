// 1 No array abaixo, qual o numero pega a FERRARI?
let carros = ['Bmw', 'Ferrari', 'Mercerdes']
console.log('1. '+ carros[1])

// 2 Trocar ferrari pelo Audi 
let carros2 = ['Bmw', 'Ferrari', 'Mercerdes']
carros2[1] = 'Audi'
console.log('2. Lista com o Audi: ')
console.log(carros2)

//3 Adicione o Volvo a lista
let carros3 = ['Bmw', 'Ferrari', 'Mercerdes']
carros3.push('Volvo')
console.log('3 Lista com o Volvo')
console.log(carros3)

//4 Exiba quantos itens tem no array 
let carros4 = ['Bmw', 'Ferrari', 'Mercerdes']
console.log(`4 Itens no Array: ${carros4.length}` )