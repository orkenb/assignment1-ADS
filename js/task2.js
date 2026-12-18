// Task 2: maximum of an array

let calls = 0;

function maxFrom(arr, i) {
  calls++;
  if (i === arr.length - 1) {
    return arr[i];
  }
  const maxOfRest = maxFrom(arr, i + 1);
  if (arr[i] > maxOfRest) {
    return arr[i];
  } else {
    return maxOfRest;
  }
}

const fs = require("fs");
const text = fs.readFileSync(0, "utf8");
const parts = text.trim().split(/\s+/);
const count = Number(parts[0]);
const arr = parts.slice(1).map(Number);

if (text.trim() === "" || !Number.isInteger(count) || count < 1) {
  console.log("Error: the array is empty, first enter how many numbers (1 or more)");
} else if (arr.length !== count) {
  console.log("Error: you said " + count + " numbers, but entered " + arr.length);
} else if (arr.some(Number.isNaN)) {
  console.log("Error: the array must contain only numbers");
} else {
  console.log(maxFrom(arr, 0));
  console.log("calls: " + calls);
}
