// Declaring variables
let language = prompt('Enter language code (es/de/en/fr')
let translation
let languageSelection

// Conditional statements
if(language ==='es'){
    translation = "Hola Mundo"
    languageSelection = "Spanish"
} else if(language ==='de'){
    translation = 'Hallo Welt'
    languageSelection = 'German'
} else if ( language === 'fr'){
    translation = 'Bonjour le monde'
    languageSelection = 'French'
} else{
    translation = "Hello World"
    languageSelection = "English"
}

//Display Results
console.log(`Hello World translated in ${languageSelection} is: ${translation}`)