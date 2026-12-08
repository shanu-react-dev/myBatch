// function functionName() {
//   console.log("I am a function");
// }
// functionName();

//! Anonymous Function
//? It is generally used to be passed as an argument or as a callback function
// function () {
//     console.log('Hello This is Anonymous Function')
// }

//! Function Expression
//? Function stored inside a variable known as function expression
// let func = function () {
//   console.log("Hey this is function expression");
// };
// func();

// let func2 = function demo() {
//   console.log("I am demo");
// };

// let func3 = functionName;
// func3();
// functionName();

// function greet() {
//   console.log("hello Shanu");
//   return "Gokula Sandhiya";
// }

//todo storing the reference of greet inside demo
// let demo = greet;
// demo();
// console.log(demo());
//todo storing the returned value from demo inside the value
// let value = demo();
// console.log(value);

//! IIFE
//? Immediately Invoked Function Expression, it will be executed just after declaration
// let data = "Shanu";

// (function (user) {
//   console.log("I am an IIFE Function");
//   console.log("Hii " + user)
// })("Rohan");

// (function(){
//     console.log("Another IIFE")
// } ())

//! Arrow Function // ES6 feature
// let arrow = () => console.log("Hello This is arrow function");
// arrow();
// let retVal = arrow();
// console.log(retVal);

// let arrow2 = () => "Shanu";
// let retVal2 = arrow2();
// console.log(retVal2);

// let sumOfTwo = (a, b) => a + b;
// // console.log(sumOfTwo());
// console.log(sumOfTwo(18, 88));

// function sum(a, b) {
//   return a + b;
// }

// let arrow3 = () => {
//   let a = "Shanu";
//   let b = "Payal";
//   let c = "Chhaya";
//   return [a, b, c];
// };

//! HOF and Callback Function
// function hof(a) {
//   console.log(a);
//   a();
// }
// hof(12);
// hof(function () {
//   console.log("Hello I am a call back function");
// });

// function res(a, b) {
//   console.log(a + b);
// }

// function addition(param1) {
//   console.log("This is an addition function");
//   console.log(param1);
//   param1(10, 20);
// }
// addition(res);

/**function hof(a) {
  console.log(a);
  a();
}

hof(() => "Shanu");*/
// hof(
//   (function () {
//     return "Shiva";
//   })(),
// );
/**let celsius = 30;
let temperatureConverter = (celsius, callback) => {
  return callback(celsius);
};

let tempInFahrenHeit = (degreeInCel) => {
  return (degreeInCel * 9) / 5 + 32;
};
let tempInKelvin = (degreeInCel) => {
  return degreeInCel + 273.15;
};
let fahrenheit = temperatureConverter(celsius, tempInFahrenHeit);
console.log(fahrenheit);
let kelvinTemp = temperatureConverter(celsius, tempInKelvin);
console.log(kelvinTemp);
*/

//! Nested functions
// function parent() {
//   console.log("parent");
//   function child() {
//     console.log("Child");
//   }
//   child();
// }
// parent();

// function outerFunc() {
//   console.log("Outer Function");
//   function InnerFunc() {
//     console.log("Inner Function");
//   }
//   // return InnerFunc(); // undefined
//   return InnerFunc;
// }

// console.log(outerFunc());
// let retVal = outerFunc();
// retVal();

//! Function Currying
// outerFunc()();
//! Closures
//? Closures is a mechanism where Inner function can able to access the Outer functio variables even after execution of outer function.
// let s = "Shanu";
// console.log(s);
// function parent() {
//   let fName = "Rohit";
//   console.log(fName);

//   function Child() {
//     return fName + " Sharma";
//   }
//   return Child;
// }
// let data = parent();
// let retVal = data();
// console.log(retVal);

//! Generator Function

function* users() {
  yield console.log("Shanu");
  yield console.log("Sundari");
  yield console.log("Sharanya");
  yield console.log("Sailaja");
  yield console.log("Suhana");
  yield console.log("Subhashini");
  return "Last statement";
}
let data = users();
console.log(data);
let res = data.next();
console.log(res);
res = data.next();
console.log(res);
res = data.next();
console.log(res);
res = data.next();
console.log(res);
res = data.next();
console.log(res);
res = data.next();
console.log(res);
res = data.next();
console.log(res);
