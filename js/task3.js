// Task 3: a^n mod m in two ways

const prompt = require("prompt-sync")({ sigint: true });
let slowCalls = 0;
let fastCalls = 0;
function powSlow(a, n, m) {
  slowCalls++;
  if (n === 0) {
    return 1 % m;
  }
  return (a * powSlow(a, n - 1, m)) % m;
}
function powFast(a, n, m) {
  fastCalls++;
  if (n === 0) {
    return 1 % m;
  }
  const half = powFast(a, Math.floor(n / 2), m);
  let result = (half * half) % m;
  if (n % 2 === 1) {
    result = (result * a) % m;
  }
  return result;
}
const aText = prompt("Enter a: ");
const nText = prompt("Enter n: ");
const mText = prompt("Enter m: ");
const a = Number(aText);
const n = Number(nText);
const m = Number(mText);
if (aText.trim() === "" || nText.trim() === "" || mText.trim() === "" ||
  !Number.isInteger(a) || !Number.isInteger(n) || !Number.isInteger(m)) {
  console.log("Error: a, n and m must be integers");
} else if (n < 0) {
  console.log("Error: n must be 0 or more");
} else if (m < 1) {
  console.log("Error: m must be 1 or more");
} else if (m > 94906265) {
  console.log("Error: m is too big, use m <= 94906265");
} else {
  const aMod = ((a % m) + m) % m;
  console.log("fast: " + powFast(aMod, n, m) + " (calls: " + fastCalls + ")");
  try {
    console.log("slow: " + powSlow(aMod, n, m) + " (calls: " + slowCalls + ")");
  } catch (error) {
    console.log("slow: stack overflow after about " + slowCalls + " calls, n is too big for this way");
  }
}
