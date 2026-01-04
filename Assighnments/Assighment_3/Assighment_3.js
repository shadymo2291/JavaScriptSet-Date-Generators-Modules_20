console.log("#".repeat(30));
console.log(
  "%cDate Generators Modules|Chalenges|Assighnments",
  "color: #ff3377; font-size: 20px; font-weight: bold"
);
console.log("#".repeat(30));

// Assighment_2

let time = new Date();

time.setDate(-1);

console.log(time); // Tue Dec 30 2025 16:49:14 GMT+0200 (Eastern European Standard Time)

console.log(
  `Previous Month Is ${
    time.getMonth() + 1
  } (Dec) And Last Day Is ${time.getDate()}`
);
