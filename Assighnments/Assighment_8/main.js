console.log("#".repeat(30));
console.log(
  "%cDate Generators Modules|Chalenges|Assighnments",
  "color: #ff3377; font-size: 20px; font-weight: bold"
);
console.log("#".repeat(30));

// Assighment_8

import calc from "./mod-one.js";
import { obj as modOne } from "./mod-two.js";

console.log(calc(modOne.numOne, modOne.numTwo, modOne.numThree)); // 60
