const num = [10, 20, 30, 40, 50];
const mixed = [-12, -5, 0, 3, 9];
const empty = [];
const badData = [10, "twenty", 30];

function validateNumberArray(arr) {
  if (!Array.isArray(arr)) {
    return "Invalid input: expected an array";
  }
  if (arr.length === 0) {
    return "Invalid input: array cannot be empty";
  }
  for (let i = 0; i <= arr.length - 1; i++) {
    if (typeof arr[i] !== "number" || !Number.isFinite(arr[i])) {
      return "Invalid input: all elements must be valid numbers";
    }
  }
  return null;
}

function findSumAndAverage(arr) {
  const error = validateNumberArray(arr);
  if (error) {
    return error;
  }
  let average = 0;
  let sum = 0;
  for (let i = 0; i <= arr.length - 1; i++) {
    sum += arr[i];
  }
  average = sum / arr.length;
  return { sum, average };
}

function findMaxAndMin(arr) {
  const error = validateNumberArray(arr);
  if (error) {
    return error;
  }
  let min = arr[0];
  let max = arr[0];
  for (let i = 0; i <= arr.length - 1; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return { min, max };
}

function filterEvenNumbers(arr) {
  const error = validateNumberArray(arr);
  if (error) {
    return error;
  }
  const evens = [];
  for (let i = 0; i <= arr.length - 1; i++) {
    if (Number.isInteger(arr[i]) && arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}
console.log(findSumAndAverage(num));
console.log(findSumAndAverage(mixed));
console.log(findSumAndAverage(empty));
console.log(findSumAndAverage(badData));

console.log(findMaxAndMin(num));
console.log(findMaxAndMin(mixed));
console.log(findMaxAndMin(empty));
console.log(findMaxAndMin(badData));

console.log(filterEvenNumbers(num));
console.log(filterEvenNumbers(mixed));
console.log(filterEvenNumbers(empty));
console.log(filterEvenNumbers(badData));
