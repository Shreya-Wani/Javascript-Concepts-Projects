// // what is callback functions in js

// //if you a call a function and if you pass a function inside another function then it is known as callback function.
// // callback functions are functions that are passed as an argument to another function
// // they are used to perform a specific task after a certain operation has been completed
// // they are also used to handle errors and exceptions in a program
// // callback functions are also used to perform asynchronous operations in a program
// // callback functions are also used to perform operations on a specific data or object in a program

// setTimeout( function () {
//     console.log("Hello, World!");
// }, 5000);

// function x(y){
//     console.log("x");
//     y();
// }
// x(function y(){
//     console.log("y");
// })

// // javascript is a synchronous and single-threaded language
// // blocking the main thred
// //power of callback?
// //deep about event listeneres
// //closures demo with event listners
// //scope dem with event listner


function attachEventListners() {
let count = 0;
document.getElementById("click me").addEventListener("click", function xyz(){
    console.log("Button clicked", ++count);
});
}
attachEventListners();

// //garbage collection and remove event listener 
// //js interviw question/........
// //why we need to remove event listneres
// // when i said  Event listeners are heavy  that means it takes memory . so if we dont remove them then they will take memory and memory will increase and it will lead to memory leak so we need to remove them to free up memory.
// //all these variables which were held by this closure will be garbage collector.
