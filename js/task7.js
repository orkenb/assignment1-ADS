// Task 7, variant v = 3: all subsets of an array
const prompt = require("prompt-sync")({ sigint: true });
let calls = 0;
let count = 0;
function subsets(arr, i, chosen) {
  calls++;
  if (i === arr.length) {
    console.log("{" + chosen.join(",") + "}");
    count++;
    return;
  }
  subsets(arr, i + 1, chosen);
  subsets(arr, i + 1, chosen.concat(arr[i]));
}
const text = prompt("Enter the array: ");
let arr = [];
if (text.trim() !== "") {
  arr = text.trim().split(/\s+/);
}
if (arr.length > 20) {
  console.log("Error: too many elements, 2^" + arr.length + " subsets is too much to print (use 20 or less)");
} else {
  subsets(arr, 0, []);
  console.log("subsets: " + count);
  console.log("calls: " + calls);
}
