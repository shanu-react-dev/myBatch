//! Comparison Operator
//? Comparison operator is an operator which helps to compare two values or variables. It always returns one boolean value. there are several comparison operators as follows

//? greater than (>)

let a = 10;
let b = 19;

// console.log(a > b);
// console.log(a < b);

let num1 = 20;
let num2 = 20;

// console.log(num1 >= num2);
// console.log(num1 <= num2);

let num3 = 20;
let num4 = "20";

// console.log(num3 == num4); // true
// console.log(num3 === num4); // false

// console.log(num3 != num4); //false
// console.log(num3 !== num4); //true

//! Logical operator
// let val1 = true;
// let val2 = false;

// console.log(val1 > val2 && val2 < val1); // true
// console.log(typeof val1 && typeof val2); // boolean
// let val3 = null;
// let val4 = undefined;
// console.log(val3 && val4);

// console.log((Boolean(val3) || true) && 10);
// console.log(null || undefined);

//? Logical NOT Operator => It always converts the truthy value into false boolean or falsy values into true boolean value
let value = "Shanu";
console.log(!value);
let val2 = "";
console.log(!val2);

//? Ternary Operator
//! syntax:- condition ? true statement : false statement
"" ? console.log("Hello, Shanu") : console.log("Please Log in");
!"" ? console.log("Hello, Shanu") : console.log("Please Log in");

//? Unary Operator
//! Increment => Post Increment and Pre Increment
//! Decrement => Post Decrement and Pre Decrement
//! Typeof
let age = prompt("Enter your age");     