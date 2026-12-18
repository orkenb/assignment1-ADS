// Task 4: G(0) = p, G(1) = q, G(n) = G(n-1) + G(n-2), without storing results

let calls = 0;

function G(n, p, q) {
  calls++;
  if (n === 0) {
    return p;
  }
  if (n === 1) {
    return q;
  }
  return G(n - 1, p, q) + G(n - 2, p, q);
}

const fs = require("fs");
const text = fs.readFileSync(0, "utf8");
const numbers = text.match(/-?\d+/g) || [];
const p = Number(numbers[0]);
const q = Number(numbers[1]);
const n = Number(numbers[2]);

if (numbers.length < 3) {
  console.log("Error: please enter p, q and n, for example: p=0 q=1 n=10");
} else if (n < 0) {
  console.log("Error: n must be 0 or more");
} else if (n > 40) {
  console.log("Error: n is too big, without storing results it will take too long (use n <= 40)");
} else {
  const result = G(n, p, q);
  console.log(result + " (calls: " + calls + ")");
}
