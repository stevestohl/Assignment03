let coinFlip = Math.round(Math.random())
let choice = prompt('Heads or Tails? (h/t)')
let flipResult


if (coinFlip = 1){
    flipResult = 'Heads'
    if (choice ==='h'){
        alert('The flip was heads and you chose heads...you win!')
    } else {
        alert('The flip was heads, but you chose tails... you lose!')
    }
} else{
    flipResult = 'Tails'
    if (choice ==='t') {
        alert('The flip was tails and you chose tails... you win!')
    } else {
        alert('The flip was tails, but you chose heads... you lose!')
    }
}
