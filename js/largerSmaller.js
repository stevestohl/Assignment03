// Larger or Smaller application using conditional statements

// Getting numbers from the user
let firstNumber = parseInt(prompt('Enter first number: '))
let secondNumber = parseInt(prompt('Enter second number: '))

//Headder
document.write('<h2>Larger Smaller Application</h2>')

// Coniditional statements to determine largest number
if(firstNumber > secondNumber) {
    document.write(`The first number you entered, ${firstNumber} is the highest number.<br>`)   
} else if ( secondNumber > firstNumber) {
    document.write(`The second number you entered, ${secondNumber} is highest.<br>`)
} else {
    document.write(`Both Numbers are equal: ${firstNumber} <br>`)
}

//Display outputs
document.write(`Your first number is ${firstNumber} <br>`)
document.write(`Your second number is ${secondNumber} <br>`)