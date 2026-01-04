console.log("#".repeat(30));
console.log(
  "%cDate Generators Modules|Chalenges|Assighnments",
  "color: #ff3377; font-size: 20px; font-weight: bold"
);
console.log("#".repeat(30));

// Assighment_1

// let myBirthdayDate = new Date(`11 12 1991`);
// let myBirthdayDate = new Date(`11-12-1991`);
// let myBirthdayDate = new Date(`1991, 11 12, 10:30`);
// let myBirthdayDate = new Date(1991, 10, 12, 00, 00, 00);
// let myBirthdayDate = new Date(1991, 10, 12, 0, 0, 0);

let myBirthdayDate = new Date(`1991-11-12T00:00:00Z`);

let timeForToday = new Date();

let theDiff = timeForToday - myBirthdayDate;

let sec = theDiff / 1000;
console.log(`${parseInt(sec)} Seconds`);

let min = sec / 60;
console.log(`${parseInt(min)} Minutes`);

let hours = min / 60;
console.log(`${parseInt(hours)} Hours`);

let days = hours / 24;
console.log(`${parseInt(days)} Days`);

let months = days / 30;
console.log(`${parseInt(months)} Months`);

let years = months / 12;
console.log(`${parseInt(years)} Years`);
