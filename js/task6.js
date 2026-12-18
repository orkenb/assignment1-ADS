// Task 6: Tower of Hanoi, move n disks from A to C using B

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

const fs = require("fs");
const text = fs.readFileSync(0, "utf8");
const n = Number(text.trim());

if (text.trim() === "" || !Number.isInteger(n) || n < 0) {
  console.log("Error: please enter the number of disks, 0 or more");
} else if (n > 20) {
  console.log("Error: too many moves to print (2^" + n + " - 1), use n <= 20");
} else {
  hanoi(n, "A", "C", "B");
  console.log(moves);
  console.log("calls: " + calls);
}
