// Task 6: Tower of Hanoi, move n disks from A to C using B
const prompt = require("prompt-sync")({ sigint: true });
let calls = 0;
let moves = 0;
function hanoi(n, from, to, helper) {
  calls++;
  if (n === 0) {
    return;
  }
  hanoi(n - 1, from, helper, to);
  console.log("disk " + n + ": " + from + " -> " + to);
  moves++;
  hanoi(n - 1, helper, to, from);
}
const nText = prompt("Enter the number of disks: ");
const n = Number(nText);
if (nText.trim() === "" || !Number.isInteger(n) || n < 0) {
  console.log("Error: the number of disks must be an integer, 0 or more");
} else if (n > 20) {
  console.log("Error: too many moves to print (2^" + n + " - 1), use n <= 20");
} else {
  hanoi(n, "A", "C", "B");
  console.log(moves);
  console.log("calls: " + calls);
}
