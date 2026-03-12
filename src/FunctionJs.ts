function greet(name: string = "Guest", age?: number): string {
  if (age !== undefined) {
    console.log(`Age is provided: ${age}`);
  } else {
    console.log("Age is not provided.");
  }
  return `Hallo ${name}!`;
}

greet(); // Output: "Hallo Guest!"
const greeting = greet("Alice");
console.log(greeting); // Output: "Hallo Alice!"
greet("Bob", 30); // This is also valid, but the age parameter is not used in the function

function sum(...numbers: number[]): number {
  return numbers.reduce((a, b) => a + b, 0);
}

sum(1, 2, 3, 4); // Output: 10

//Union type example: A function that can accept either a number or a string as an argument and returns a number.
function KgToLbs(kg: number | string): number {
  if (typeof kg === "string") {
    kg = parseFloat(kg);
  }
  return kg * 2.20462;
}

KgToLbs(10); // Output: 22.0462
KgToLbs("10"); // Output: 22.0462
