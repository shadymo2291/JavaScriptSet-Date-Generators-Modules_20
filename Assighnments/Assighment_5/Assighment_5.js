console.log("#".repeat(30));
console.log(
  "%cDate Generators Modules|Chalenges|Assighnments",
  "color: #ff3377; font-size: 20px; font-weight: bold"
);
console.log("#".repeat(30));

// Assighment_5

let start = performance.now();
let start2 = new Date();

for (let i = 0; i < 100000; i++) {
  console.log(i);
}

let end = performance.now();
let end2 = new Date();

console.log(`Loop Took ${parseInt((end - start) / 1000)} Milliseconds.`);
console.log(`Loop Took ${parseInt(end2 - start2)} Milliseconds.`);
