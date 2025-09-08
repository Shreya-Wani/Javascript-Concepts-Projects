//INTERVIEW QUESTIONS

// //using var
// function x(){
//     for(var i=1;i<=5;i++){
//         setTimeout(function() {
//         console.log(i);
//     }, i * 1000);
// }
//     console.log("Namste Javascript");
// }
// x();

// //bcoz of var is global scope refers same memory locations.

// function x(){
//     for(let i=1;i<=5;i++){
//         setTimeout(function() {
//         console.log(i);
//     }, i * 1000);
// }
//     console.log("Namste Javascript");
// }
// x();
// //bcoz of let is block scope refers differenet memory locations.

// //if we want to do it with var only

function x(){

    for(var i=1;i<=5;i++){
        function close(i){
        setTimeout(function() {
        console.log(i);
    }, i * 1000);
}
close(i);
}
    console.log("Namste Javascript");
}
x();

// //IIFE

function varClosureFixed() {
    for (var i = 0; i < 3; i++) {
      (function (x) {
        setTimeout(() => {
          console.log(x); // Prints: 0, 1, 2
        }, 1000);
      })(i);
    }
  }
  varClosureFixed();