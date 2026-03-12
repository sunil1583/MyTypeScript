//import myModule = require("./myModule.js");
import * as myModule from "./myModule.js";

const sum = myModule.add(5, 3);
const difference = myModule.subtract(5, 3);

console.log(`Sum: ${sum}`); // Output: Sum: 8
console.log(`Difference: ${difference}`); // Output: Difference: 2
