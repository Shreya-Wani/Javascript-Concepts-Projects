// {
 // //compound statement 
//  var a = 10;
//  let b = 20;
//  const c = 30;

// }
// // // let and const are in block scope
// // //var is in global scope

// // // shadowwing 
// var a = 100
// {
// var a = 10;
// let b = 20;
// const c = 30;
// console.log(a); //10
// console.log(b); //20
// console.log(c); //30
// }
// console.log(a);  //10

// // // shadowing is not possible in let and const

// let b = 100   //same for const c
// {
// var a = 10;
// let b = 20;  
// const c = 30;
// console.log(a); //10
// console.log(b); //20  //block scope
// console.log(c); //30
// }
// console.log(b);  //100 //script outside scope

// // function with const
// const c = 100;
// function x() {
//     const c = 30;
//     console.log(c);  //30
// }
// x();
// console.log(c)  //100

// // try with var
// var c = 100;
// function x() {
//     var c = 30;
//     console.log(window.c);  //100
//     window.c = 20;
// }
// x();
// console.log(window.c);  //20


// let a = 20;
// {
//     var a = 20;  //illlegal shadowwing it gives you a syntax var.
// }

// var a = 20;
// {
//     let a = 20;  //it is legal shadowing
// }

// const a = 20;
// {
//     const a = 100; //it is legal shadowing
// }

// // shadowing is same in arrow function as normal function.