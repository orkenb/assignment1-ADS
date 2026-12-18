// Task 4: G(0) = p, G(1) = q, G(n) = G(n-1) + G(n-2), without storing results
const prompt = require("prompt-sync")({ sigint: true });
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
const pText = prompt("Enter p: ");
const qText = prompt("Enter q: ");
const nText = prompt("Enter n: ");
const p = Number(pText);
const q = Number(qText);
const n = Number(nText);
if (pText.trim() === "" || qText.trim() === "" || nText.trim() === "" ||
  !Number.isInteger(p) || !Number.isInteger(q) || !Number.isInteger(n)) {
  console.log("Error: p, q and n must be integers");
} else if (n < 0) {
  console.log("Error: n must be 0 or more");
} else if (n > 40) {
  console.log("Error: n is too big, without storing results it will take too long (use n <= 40)");
} else {
  const result = G(n, p, q);
  console.log(result + " (calls: " + calls + ")");
}
