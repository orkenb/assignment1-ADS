// Task 2: maximum of an array

const prompt = require("prompt-sync")({ sigint: true });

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

const countText = prompt("How many numbers: ");
const count = Number(countText);

if (countText.trim() === "" || !Number.isInteger(count) || count < 1) {
  console.log("Error: the array is empty, enter 1 or more numbers");
} else {
  const numbersText = prompt("Enter the numbers: ");
  const parts = numbersText.trim().split(/\s+/);
  const arr = parts.map(Number);

  if (numbersText.trim() === "" || arr.length !== count) {
    console.log("Error: you said " + count + " numbers, but entered a different amount");
  } else if (arr.some(Number.isNaN)) {
    console.log("Error: the array must contain only numbers");
  } else {
    console.log(maxFrom(arr, 0));
    console.log("calls: " + calls);
  }
}
