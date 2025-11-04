function calcPorcentagem(x, y) {
    return (y/x) * 100
}

let x = 40
let y = 10
let porcentagem = calcPorcentagem(x,y)

console.log(`${porcentagem}% de ${x} é ${y}`)