function printTable(num) {
  if (typeof num !== "number" || !Number.isFinite(num)) {
    console.log("Invalid input: please enter a valid number");
    return;
  }

  for (let i = 1; i <= 10; i++) {
    console.log(`${num} X ${i} = ${num * i}`);
  }
}

printTable(2);
printTable(5);
printTable(-3);
printTable(2.5);
printTable("abc");
