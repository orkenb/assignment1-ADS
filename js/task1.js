// Task 1: sum of the digits of n written in base b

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

const fs = require("fs");
const text = fs.readFileSync(0, "utf8");
const parts = text.trim().split(/\s+/);
const n = Number(parts[0]);
const b = Number(parts[1]);

if (!Number.isInteger(n) || !Number.isInteger(b)) {
  console.log("Error: please enter two integers, for example: 2143 10");
} else if (b < 2) {
  console.log("Error: base b must be 2 or more");
} else {
  const result = digitSum(Math.abs(n), b);
  console.log(result);
  console.log("calls: " + calls);
}
