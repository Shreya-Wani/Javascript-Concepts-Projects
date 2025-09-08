// console.log(b);

// let a = 10;

// var b = 100;
// // it gives undefined
//temporal dead zone is the time since when the let variable was hoisted and till it is intialize some value that time between none as ...

// // we declare let a in 3rd line sp above whole portion (1st and 2nd line) is temporaldead zone for a.

// // so when we try to access a in 1st line it will give undefined because it is in temporal dead zone and it is not yet initialized with any value

// //in case of let:- it gives a refernce error.

// // in case of var:- it gives undefined.


// //window.b;  --> bcoz b is var so it is attached to window object
// //o/p:- 100

// //window.a;  --> bcoz b is let but it is not attached to window object it stored in seperate space.
// //o/p:- undefined

// //let is little more strict than var

// //if we use let for same variable like (let a=10; and let a=100;) --> it gives us Syntax error. bcoz identifier a has already been declared.

// //we can't use same variable in same scope 

// // ek var aapde let thi koi variable a declare kryo ae pchi aapde koi let a ka to var a declare na kri skiye bcoz it gives synatax error

// let a = 10;

// var a =100;

// // const declaration:-

// // cost is more stricter than let.

let a;

const b = 1000; //it is valid in const. you must assign like this in const.

// b = 1000; // // it gives you syntax error you have to use const b = 1000;

a = 10;
console.log(a)

//synatx error:- if we don't intiallize a value in const b it gives syntax error. and identifier has been already declared it also gives syntax error.

//reference error:-when js is try to find out a specific variable in memory space and it's not found it gives you a reference error.it a;so includes not defined error.

//type error:- const variable always intiallize as well as declare together . it is const type. and you can not assign the value later on.

// // priority 1.const 
// //          2.let

function outer() {
    function inner() {
        console.log(a); // ReferenceError!
    }
    console.log(a); // ReferenceError!
    let a = 10;
    return inner;
}
var close = outer();
close();// ReferenceError!

// //Error: ReferenceError: Cannot access 'a' before initialization

// //let variables are hoisted but remain in the Temporal Dead Zone (TDZ) until initialized.
// //Accessing a before the let a = 10 line results in an error.






