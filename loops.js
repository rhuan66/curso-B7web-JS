// usamos o loop quando queremos que o codigo execute varias vezes 

for(let n = 0; n <= 5; n++){           // n= 0 é o ponto de partida do codigo, n <= 5 é ate onde o cogigo vai execultar,                                     //  n++ vai exe
    console.log('Frase qualquer ' + n)  // n++ é execultado toda vez que bloco de codigo é execultado
}

// loops em arrays

let cores = ['azul', 'branco', 'preto']

for (let n = 0; n < cores.length; n++) {
    console.log(cores[n])
}

// outras maneiras de fazer 

for (let i in cores) {
    console.log(cores[i])
}
for (let cor of cores) {
    console.log(cor)
}



// loop while 

let numero = 0 
while (numero <= 10) {
    console.log(`o numero da vez é ${numero}`)
    numero++
}
