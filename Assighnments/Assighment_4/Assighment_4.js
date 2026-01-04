console.log("#".repeat(30));
console.log(
  "%cDate Generators Modules|Chalenges|Assighnments",
  "color: #ff3377; font-size: 20px; font-weight: bold"
);
console.log("#".repeat(30));

// Assighment_4

let myBirDayDate1 = new Date(1991, 10, 11);
console.log(myBirDayDate1);

let myBirDayDate2 = new Date("11 12 1991");
console.log(myBirDayDate2);

let myBirDayDate3 = new Date("1991-11-12T00:00:00Z");
console.log(myBirDayDate3);

let myBirDayDate4 = new Date("1991, 11 12");
console.log(myBirDayDate4);

let myBirDayDate5 = new Date(Date.parse("11 12 1991"));
console.log(myBirDayDate5);
