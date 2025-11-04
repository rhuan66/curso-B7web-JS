// usando para armazenar lista de produtos, cores, etc
// para criar um array usamos o [] 

// exemplo de array 
let colors = ['blue','red','black']

console.log(colors[0])  // vai pegar a cor BLUE. O array comeca a contagem em 0 

let lista = [
    'blabla',
    ['xx','zz']
]

console.log(lista[1][0])

let ingredientes = [
    'farinha',
    'ovo',
    'leite',
    'oleo'
]

// .pop = remove o ultimo item
// .shift = remove o primerio item

ingredientes.push('agua')  //add o item agua

console.log(ingredientes)

let fruits = ['maca', 'uva', 'laranja', 'banana']

fruits.sort()  // vai ordenar o array em ordem alfabetica 
fruits.reverse() // vai inverte a ordem alfabetica 

console.log(fruits)


let cars = [
    {brand: 'Fiat', year: 2022},
    {brand: 'Ferrari', year: 2020},
    {brand: 'Bmw', year: 2018}
]

cars.sort((a, b)=>{
    return a.year - b.year
}) 

console.log(cars)