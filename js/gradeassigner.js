document.write('Grade Assigner')

let numGrade = parseInt(prompt('Enter a number grade(1-100): '))

switch(true){
    case (numGrade >= 90):
        console.log('You receieved an A');
        break;
    case(numGrade >= 80):
        console.log('You received a B');
        break;
    case(numGrade >= 70):
        console.log('You received a C');
        break;
    case(numGrade >= 60):
        console.log('You received a D');
        break;
    case(numGrade >=0):
        console.log('You received an F');
        break;
    default:
        console.log('Invalid Grade Entry')
        break;
}