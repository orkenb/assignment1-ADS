// Task 1: sum of the digits of n written in base b

const prompt = require("prompt-sync")({ sigint: true });

let calls = 0;

function digitSum(n, b) {
  calls++;
  if (n === 0) {
    return 0;
  }
  const lastDigit = n % b;
  const rest = Math.floor(n / b);
  return lastDigit + digitSum(rest, b);
}

const nText = prompt("Enter n: ");
const bText = prompt("Enter base b: ");
const n = Number(nText);
const b = Number(bText);

if (nText.trim() === "" || bText.trim() === "" || !Number.isInteger(n) || !Number.isInteger(b)) {
  console.log("Error: n and b must be integers");
} else if (b < 2) {
  console.log("Error: base b must be 2 or more");
} else {
  const result = digitSum(Math.abs(n), b);
  console.log(result);
  console.log("calls: " + calls);
}
