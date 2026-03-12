var nameVar: string | number = "Alice";
nameVar = 10; // This is allowed because nameVar can be a number
console.log(`Hello, ${nameVar}!`);

let age: number = 30;
if (age < 50) {
  age += 5; // This is allowed because age is a number
}
