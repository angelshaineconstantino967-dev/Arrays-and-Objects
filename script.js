// Step 2: Implement Arrays
// Create arrays storing different data values
let numbers = [1, 2, 3, 4, 5];
let fruits = ["Gubayano", "Water Melon", "Pineapple"];
let mixed = [42, "hello", true, { key: "value" }];

console.log("Numbers:", numbers);
console.log("Fruits:", fruits);
console.log("Mixed:", mixed);

// Use Array Methods
fruits.push("orange");   // add at end
console.log("After push:", fruits);

fruits.pop();            // remove last
console.log("After pop:", fruits);

fruits.shift();          // remove first
console.log("After shift:", fruits);

fruits.unshift("mango"); // add at start
console.log("After unshift:", fruits);

console.log("Length of fruits array:", fruits.length);

// Step 3: Implement Objects
// Create objects with properties and values
let person = {
    name: "Angel",
    age: 19,
    isStudent: true
};

console.log("Person object:", person);

// Access and modify object properties
console.log("Name (dot notation):", person.name);
console.log("Age (bracket notation):", person["age"]);

person.age = 22; // modify property
person["isStudent"] = false;
console.log("Modified person:", person);

// Step 4: Use Built-in Methods
// Array processing methods
let doubled = numbers.map(num => num * 2);
console.log("Doubled numbers (map):", doubled);

let evens = numbers.filter(num => num % 2 === 0);
console.log("Even numbers (filter):", evens);

numbers.forEach(num => console.log("Number (forEach):", num));

// Combine Objects and Arrays
let students = [
    { name: "Angel", grade: "A" },
    { name: "Mikey", grade: "B" },
    { name: "Vince", grade: "C" }
];

console.log("Students array of objects:", students);

// Manipulate objects inside array
students.push({ name: "Liza", grade: "A" });
console.log("After adding student:", students);

students[1].grade = "A"; // update Anna's grade
console.log("After updating grade:", students);

// Step 5: Testing and Validation
console.log("All array and object operations tested successfully!");