console.log("#".repeat(30));
console.log(
  "%cRegular Expression|Chalenges|Assighnments",
  "color: #ff3377; font-size: 20px; font-weight: bold"
);
console.log("#".repeat(30));

// ===========================================================

/*
Date And Time 
- Date Constructor

Static Methods
- Date.now()

- TO Track Time You Need Starting Point.
- Epoch Time Or Unix Time Computer Science is THe Number of Second since 1/1/1970

-Search For:
- Year 2038 Problem in Computer Science

*/

// let DateNow = new Date();

// console.log(DateNow);

// console.log(Date.now());

// let seconds = Date.now() / 1000;
// console.log(`${seconds} sec`);

// let minutes = seconds / 60;
// console.log(`${minutes} min`);

// let hours = minutes / 60;
// console.log(`${hours} h`);

// let days = hours / 24;
// console.log(`${days} days`);

// let months = days / 30;
// console.log(`${months} months`);

// let years = months / 12;
// console.log(`${years} years`);
// console.log(years - 2026);

// ===========================================================

/*

- getTime() ==> Number Of MS
- getDate() ==> Day Of The Month
- getFullYear()
- getDate() ==> Zero  Based
- getDate() ==> Day Of The Week
- getHours()
- getMinutes()
- getSeconds()

*/

// let NowDate = new Date();

// console.log(NowDate.getTime());
// console.log(NowDate.getDate());
// console.log(NowDate.getFullYear());
// console.log(NowDate.getMonth());
// console.log(NowDate.getDate());
// console.log(NowDate.getHours());
// console.log(NowDate.getMinutes());
// console.log(NowDate.getSeconds());

// ===========================================================

/*

- setTime()
*/

// let TimeNow = new Date();
// console.log(TimeNow);

// TimeNow.setFullYear(2000, 15, 1);

// console.log(TimeNow);

// TimeNow.setDate(32);

// console.log(TimeNow);

// TimeNow.setMonth(11);

// console.log(TimeNow);

// ===========================================================

/*

Formating Time:
- New Date(timestamp)
- New Date(Date String)
- New Date(Numeric Values)
*/

// let date1 = new Date(0);
// console.log(date1);

// console.log(Date.parse("11 12 1991"));

// let date2 = new Date("11 12 1991");
// console.log(date2);

// let date3 = new Date("Nov 12 1991");
// console.log(date3);

// let date4 = new Date("11-12-1991");
// console.log(date4);

// let date5 = new Date("11 12 1991");
// console.log(date5);

// let date6 = new Date("11&12&1991");
// console.log(date6);

// let date7 = new Date("1991-11-12");
// console.log(date7);

// let date8 = new Date(1991, 10, 12, 11, 11, 11); // Nov === 10 Not 11
// console.log(date8);

// let date9 = new Date("1991-11-12T11:11:11"); // T => for Time According to UTC 0 "Coordinated Universal Time"
// console.log(date9);

// let date10 = new Date("1991-11-12T11:11:11Z"); // Z => According to the Time Zone UTC 2
// console.log(date10);

// ===========================================================

/*

-Formating Time:
Tracking Operation Time

- Search:
Performance.now()
Performance.mark()
*/

// // Start Time
// let start = new Date();

// // Operation:
// for (let i = 0; i <= 10000; i++) {
//   // document.writeln(`<div>${i}</div>`); // 3000 MS
//   let div = document.createElement("div"); // 150 MS
//   div.innerHTML = i;
//   document.body.appendChild(div);
// }

// // End Time
// let end = new Date();

// console.log(end - start);

// --------------------------

// // using performance.now();
// // using OriginTime (microsecond) and More Precise And reliable For Performance And Excuting codes

// // Start Time
// let startPerformance = performance.now();

// // Operation:
// for (let i = 0; i <= 10000; i++) {
//   // document.writeln(`<div>${i}</div>`); // 3000 MS
//   let div = document.createElement("div"); // 150 MS
//   div.innerHTML = i;
//   document.body.appendChild(div);
// }

// // End Time
// let endPerformance = performance.now();

// console.log(endPerformance - startPerformance);

// ===========================================================

/*

- Generators

*/

// function* generateNumber() {
//   yield 2;
//   console.log("yeild 1 appeared");
//   yield 4;
//   yield 3;
//   yield 4;
// }

// let generator = generateNumber();

// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

// console.log(`#`.repeat(10));

// for (let value of generator) {
//   console.log(`${value} generator`);
// }

// console.log(`#`.repeat(10));

// for (let value of generateNumber()) {
//   console.log(`${value} generateNumber`);
// }

// ===========================================================

/*

- Generators
Delegate Generator
*/

// function* generateNum() {
//   yield 1;
//   yield 2;
//   yield 3;
// }

// function* generateLetters() {
//   yield "A";
//   yield "B";
// }

// function* generateAll() {
//   yield* generateNum();
//   yield* generateLetters();
//   yield* [2, 3, 4];
// }

// let generator = generateAll();

// for (let value of generateNum()) {
//   console.log(value);
// }

// console.log(`#`.repeat(10));

// for (let value of generateLetters()) {
//   console.log(value);
// }

// console.log(`#`.repeat(10));

// for (let value of generateAll()) {
//   console.log(value);
// }

// console.log(`#`.repeat(10));

// for (let value of generator) {
//   console.log(value);
// }

// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.return("stop"));
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

// ===========================================================

/*

- Generators
- Generate Infinite Numbers
- Use "Return" Inside Generators

*/

// function* reTurn() {
//   yield 1;
//   yield 2;
//   yield 3;
//   return "end"; // Will End Here
//   yield 4;
//   yield 5;
// }

// let generator = reTurn();

// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

function* InfinteNum() {
  let Indexx = 0;
  while (true) {
    yield Indexx++;
  }
}

let generator = InfinteNum();

console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
