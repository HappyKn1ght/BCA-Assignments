// using recursion
// function checkFactorial(num) {
//   if (typeof num !== "number" || !Number.isInteger(num) || num < 0) {
//     return "Invalid input: please enter a non-negative integer";
//   }
//   if (num === 0 || num === 1) {
//     return 1;
//   }
//   return num * checkFactorial(num - 1);
// }

function checkFactorial(num) {
  if (typeof num !== "number" || !Number.isInteger(num) || num < 0) {
    return "Invalid input: please enter a non-negative integer";
  }
  if (num === 0 || num === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log(checkFactorial(0));
console.log(checkFactorial(1));
console.log(checkFactorial(5));
console.log(checkFactorial(-4));
console.log(checkFactorial(3.5));
