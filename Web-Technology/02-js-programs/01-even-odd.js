function checkEvenOrOdd(num){
    if(typeof num !== 'number' || !Number.isInteger(num)) {return "Invalid input: please enter an integer";}
    if(num % 2 === 0) {return "Even";}
    return "Odd";
}

console.log(checkEvenOrOdd(5));
console.log(checkEvenOrOdd(10));
console.log(checkEvenOrOdd(0));
console.log(checkEvenOrOdd(-8));
console.log(checkEvenOrOdd('abc'));
console.log(checkEvenOrOdd(3.5));