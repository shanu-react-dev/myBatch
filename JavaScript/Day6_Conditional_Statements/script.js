//! Conditional statements
// if (false) {
//   console.log("Hii I am a true block statement!!");
// } else {
//   console.log("I am a false block statement!");
// }
//! if else
// let age = 9;
// if (age > 10) {
//   console.log("I am a teenage");
// } else {
//   console.log("I am a kid");
// }

// if
// if (!null) {
//   console.log("Hello There this is true block");
// }

//! else if
// if (NaN) {
//   console.log("THis is the first statement");
// } else if (true) {
//   console.log("This is the second statement");
// } else if (true) {
//   console.log("This is the third statement");
// } else if (true) {
//   console.log("This is the fourth statement");
// } else {
//   console.log("This is false block");
// }

//! switch
// let day = 5;
// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Today");
//     break;
//   case 7:
//     console.log("Tomorrow");
//     break;
//   default:
//     console.log("Specified day not available");
// }

// let isLoggedIn = true;

// switch (isLoggedIn) {
//   case true:
//     console.log("Welcome, now scroll the reels!!");
//     break;
//   case false:
//     console.log("Please login first");
//     break;
//   default:
//     console.log("Unexpected error");
// }

// let num1 = Number(prompt("Enter first Number: "));
// let num2 = Number(prompt("Enter 2nd number"));
// let operations = prompt(
//   "Enter the operations you want to perform: e.g. +,-,*,/,%,**",
// );

// switch (operations) {
//   case "+":
//     console.log(num1 + num2);
//     break;
//   case "-":
//     console.log(num1 - num2);
//     break;
//   case "*":
//     console.log(num1 * num2);
//     break;
//   case "/":
//     console.log(num1 / num2);
//     break;
//   case "%":
//     console.log(num1 % num2);
//     break;
//   case "**":
//     console.log(num1 ** num2);
//     break;
//   default:
//     console.log("Specified operator is not valid");
// }

let a = 44;
let b = 25;
let c = 14;

switch (true) {
  case a > b && a > c:
    console.log("The greater value is ", a);
    break;
  case b > a && b > c:
    console.log("The greater value is ", b);
    break;
  default:
    console.log("The greater value is ", c);
}
