function checkLeapYear(year) {
  if (typeof year !== "number" || !Number.isInteger(year) || year < 1000 || year > 9999) {
    return "Invalid input: please enter an integer";
  }
  // if(year % 4 === 0 && year % 100 !== 0 || year % 400 === 0){return "Leap Year";}
  // return "Not a Leap Year";
  return ((year % 4 === 0 && year % 100 !== 0)) || (year % 400 === 0)
    ? "leap year"
    : "not leap year";
}

console.log(checkLeapYear(1900));
console.log(checkLeapYear(2000));
console.log(checkLeapYear(-2026));
console.log(checkLeapYear(20));
console.log(checkLeapYear("year"));
