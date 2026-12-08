//!
// let str = "Shanu";
// let str2 = "Shiva";
// let str3 = new String("Shanu"); // new is a keyword helps to create an object
// console.log(str3);
// console.log(typeof str3);

//! Methods
let str = "Amarjeet Singh";

let lengthOfStr = str.length;
console.log(lengthOfStr);

let data = str.at(6); // -ve, +ve argumnets
console.log(data);

data = str.charAt(4); // +ve arguments
console.log(data); // j

let str2 = "India";
res = str2.concat("Is My Country", true, 325235);
console.log(res);

let str3 = "Sundari";
res = str3.endsWith("i"); // returns boolean
console.log(res);

res = str3.startsWith("S");
console.log(res);

let str4 = "Karthik";
res = str4.includes("thi");
console.log(res);

let str5 = "Shiva";
res = str5.indexOf("i");
res = str5.indexOf("x");
console.log(res);
