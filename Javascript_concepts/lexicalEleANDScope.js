function a(){
    console.log(b);
}
var b = 10;
a();   // //output:-  10

function a(){
    var b = 10;
    c();
    function c(){
    console.log(b);
}
}
a();  // //output:-  10

// // where you can access the specific variable or function in our code it's called function. 

// // scope. It's the region of the code where a variable or function is defined and can be accessed. There are two types of scope in JavaScript: global scope and local scope.

// // in above exampl function c is lexically in lexical a function 
// // so it can access the variable b of function a.

// //  but if we write console.log(b) outside function a then it will give us error because it is not in the lexical scope of function a.

// //  so we can say that lexical scope is the region of the code where a variable or function is defined and can be accessed. It's a heirarchy or sequence of functions

// //function a is lexical parent environment of function c so function c is go to global lexical environment of function a for finding b.
// //there is no lexical parent of function a so execution stops and it is null.

// //scope chain: all the lexical environment and parent references.

// // lexical environment: all the variables and functions in the current scope.it is created whenever execution context is created. local memory + reference of lexical environment parent
// // ---> function c's lexical parent is function c.
// // --> function a's lexical parent is global.



