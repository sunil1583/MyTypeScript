enum Color {
  Red,
  Green,
  Blue,
}

let c: Color = Color.Green;
console.log(c); // Output: 1 (the index of Green in the enum)

const enum Direction {
  Up = 2,
  Down = 3,
  Left = 4,
  Right = 5,
}

let d: Direction = Direction.Left;
console.log(d); // Output: 4 (the index of Left in the enum)

//Union type representing specific string literals
type Status = "success" | "error" | "pending";

let currentStatus: Status = "success";
console.log(currentStatus); // Output: "success"

//let newStatus: Status = "unknown"; // This will cause a TypeScript error because "unknown" is not a valid Status
//console.log(newStatus); // Output: "error"

//Type Intersection example: A function that accepts an object that must have both a name and an age property.
interface Person {
  name: string;
}
interface Age {
  age: number;
}
type PersonWithAge = Person & Age; //Type intersection using & operator

function printPersonInfo(person: PersonWithAge): void {
  console.log(`Name: ${person.name}, Age: ${person.age}`);
}

printPersonInfo({ name: "Alice", age: 30 }); // Output: "Name: Alice, Age: 30"

//Another example of Type Intersection: A function that accepts an object that must have both a drag and resize method.
type Draggable = {
  drag: () => void;
};
type Resizable = {
  resize: () => void;
};
type UIWidget = Draggable & Resizable; //Type intersection for UIWidget
const widget: UIWidget = {
  drag() {
    console.log("Dragging...");
  },
  resize() {
    console.log("Resizing...");
  },
};

widget.drag(); // Output: "Dragging..."
widget.resize(); // Output: "Resizing..."

type Quantity = 10 | "20"; //literal type representing specific values
console.log(10 as Quantity); // Output: 10
console.log("20" as Quantity); // Output: "20"
