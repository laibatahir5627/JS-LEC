// get started with simple output
console.log("hello world");

// variable let and const
let name = "laiba";
name = "meera";
console.log(name);
const age = 30;
console.log(age);

// declare variables num1, num2, and num3
let num1 = 5, num2 = 6, num3 = 7;

//javascript if-else statement
let score = 45;
if (score >= 50) {
    console.log("You passed the examination.");
}
 else {
    console.log("You failed the examination.");
}

//javascript loop
for (let i = 0; i < 3; i++) {
    console.log("Hello, world!");
}

 // jacascript break statement
 // infinite loop because condition is always true
while (true) {

    // get number input from user
    let num = Number(prompt("Enter a number: "));

    // break condition
    if (num == 0) {
        break;
    }

    console.log(num);
}

//continue statement
// display odd numbers from 1 to 5
for (let i = 1; i <= 5; i++) {
    // skip the iteration if i is even
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}

//jsvsscript switch-case statement
let trafficLight = "green";
let message = ""
 
switch (trafficLight) {
    case "red":
        message = "Stop immediately.";
        break;
    case "yellow":
        message = "Prepare to stop.";
        break;
    case "green":
        message = "Proceed or continue driving.";
        break;
    default:
        message = "Invalid traffic light color.";
}
 
console.log(message);

//javascript functions
// create a function named greet()
function greet() {
    console.log("Hello World!");
}

// store a function in the displayPI variable
// this is a function expression
let displayPI = function() {
    console.log("PI = 3.14");
}

// call the greet() function
greet();

// call the reply() function
displayPI();

//javascript objects
const student = {
    firstName: "Jack",
    rollNo: 32 
};
console.log(student);

//javascript constructors
// constructor function with parameters
function Person (person_name, person_age, person_gender) {

   // assign parameter values to the calling object
    this.name = person_name,
    this.age = person_age,
    this.gender = person_gender,

    this.greet = function () {
        return (`Hi ${this.name}`);
    }
}

// create objects and pass arguments
const person1 = new Person("John", 23, "male");
const person2 = new Person("Sam", 25, "female");

// access properties
console.log(person1.name); // John
console.log(person2.name); // Sam

//javascript arrays
const age = [17, 18, 15, 19, 14];

//javascript try-catch statement
const numerator= 100, denominator = 'a';

try {
     console.log(numerator/denominator);

    // forgot to define variable a      
    console.log(a);
}
catch(error) {
    console.log('An error caught'); 
    console.log('Error message: ' + error);  
}

//javascript alloow function 
const addNumbers = (a, b) => a + b;

// call the function with two numbers
const result = addNumbers(5, 3);
console.log(result);

//javascript class
// define a class named 'Person'
class Person {
    // class constructor to initialize the 'name' and 'age' properties
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    // method to display a message
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

// create two instances of the Person class
let person1 = new Person("Jack", 30);
let person2 = new Person("Tina", 33);

// call greet() method on two instances 
person1.greet();
person2.greet();