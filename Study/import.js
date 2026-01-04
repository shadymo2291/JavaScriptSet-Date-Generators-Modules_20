// import defaultFun, { name, age, intro as i } from "./export.js";

// console.log(name);
// console.log(age);
// console.log(defaultFun());
// // console.log(intro(name, age));
// console.log(i(name, age));

import * as all from "./export.js"; // We Can Replace "all" With Any Other Name

console.log(all);
console.log(all.intro(all.name, all.age));
console.log(all.name);
console.log(all.age);
console.log(all.default());
