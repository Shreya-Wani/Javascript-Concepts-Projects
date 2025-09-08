// //CLOSUERS

// function x(){
//     var a = 7;
//     function y(){
//         console.log(a);
//     }
//     y();
// }
// x();         //7

// //closuer is a function that bind together with its lexical environment
//function along with its lexical scope forms a closure

// function x(){
//     var a = 7;
//     function y(){
//         console.log(a);
//     }
//     return y;
// }
// var z = x();
// console.log(z);   //aakhu y func print thse
// z();
// //output: 7

// //function along with its lexical scope bundle together forms a clousure.

// function x(){
//     var a = 7;
//     function y(){
//         console.log(a);
//     }
//     a = 100;   //function y ma a ni vakue nahi but reference jse.
//     return y;
//     }
// var z = x();
// console.log(z); 
// z();   // //output: function: y
//        // //        100


// function z(){
//     var b = 900;
//     function x(){
//         var a = 7;
//         function y(){
//             console.log(a,b);
//         }
//         y();
//     }
//     x();
// }
// z();  //output: 7 900


// //uses of closures
// //1.module design pattern
// //2.currying
// //3.function like once
// //4.memozie
// //5.maintaing state in async world
// //6.setTimeouts
// //7.Iterators
// //and many more...

