// var name = "shreya";
// //scope issue in var so it is not use.

// let name = "shreya";
// const pi = 3.14 // //mostly use const

// // //data types:-
// // //1. primitive
// // //2. non-primitive

// let number = 42 // //Number
// let num = 42.5 // //Number
// let text = "hello" // //String
// let isTrue = true // // Boolean
// let nothing = null // //objects
// let undefinedVar = undefined // //Undefined
// let symbolVar = Symbol(); // //symbol

// // // for checking data type 
// //console.log(typeof nothing)

// // // Object

// let person = {
//     name: "shreya",
//     age: 18,
//     isStudent: true
// }

// let num = "19a"
// // let convertedNum = Number(num);   // // Nan Number  // // it uses most.
// // let convertedNum = +num;  // //Nan Number
// let convertedNum = parseInt(num); // //19 Number


// console.log(convertedNum);
// console.log(typeof convertedNum);

// let str = 123
// let convertedStr = String(str)
// console.log(convertedStr);

// //Operations:-

// let a = 10
// let b = 3

// let sum = a+b
// let difference = a-b
// let product = a*b
// let quotient = a/b
// let reminder = a%b
// let power = a ** b

// // Comaprision:-

// let x = 5
// let y = 10

// console.log(x == y); // //false
// console.log(x != y); // //true
// console.log(x > y); // //false
// console.log(x < y); // //true
// console.log(x >= y); // //false
// console.log(x <= y); // //true

console.log(Math.max(4,23,5)); // //23
console.log(Math.min(4,23,5)); // //4
console.log(Math.abs(-5)); // //5
console.log(Math.ceil(4.7)); // //5
console.log(Math.floor(4.7)); // //4
console.log(Math.round(4.7)); // //5
console.log(Math.random()); // between 0 to 1  ex:-0.4087183595932522
console.log(Math.random()*10);

//String:-

let firstName = "hitesh"
let lastName = "kumar"

let fullName = firstName + " " + lastName //hiteshKumar

let message = "hello baby"
console.log(message.length); // //10
console.log(message.indexOf("baby")); // //6
console.log(message.lastIndexOf("baby")); // //6
console.log(message.slice(0,8)); // //hello ba
console.log(message.substring(0,5)); // //hello
console.log(message.split(" ")); // //["hello", "baby"]
console.log(message.toUpperCase); //HELLO BABY
console.log(message.toLowerCase()); // //hello baby

//Templet Literals

let name = "shruu"
let age = 16
let msg = `my name is ${name} and i am ${age} years old`