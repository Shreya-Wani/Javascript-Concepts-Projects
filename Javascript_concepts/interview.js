// //closure example

// function outer(){
//     var a = 10;
//     function inner(){
//         console.log(a);
//     }
//     return inner;
// }
// outer()(); //output :- 10

// //this two parenthesis use for 1st () for calling outer call and 2nd () for calling inner call.
// //we can also write like this
// var inner = outer();
// outer();

// // var a = 10 can also write after funtion inner().

// // if we use let a = 10; it is also right.

// function outer(){
//     let a = 10;
//     function inner(){
//         console.log(a);
//     }
//     return inner;
// }
// var close = outer();
// close();   //output: 10

// //A closure allows a function to remember variables from its parent scope, even after the parent function has finished executing.
// //Here, inner remembers and accesses a from outer due to lexical scoping.

//including parameter b
// function outer(){
//     function inner(b){
//         console.log(a,b);
//     }
//     let a = 10;
//     return inner;
//     }
//     var close = outer("hello");
//     close(); 
//     //output: 10 hello

// //Here, inner remembers and accesses a from outer due to lexical scoping. And also it accesses b from inner due to lexical scoping. And also it prints both a and b. And also it prints a and b in the order of a and b

// //including c parameter
// function outest(){
//     var c = 20;
//     function outer(b){

//         function inner(){
//             console.log(a,b,c);
//         }
//         let a = 10;
//         return inner;
//     }
//     return outer;
//     }
//     var close = (outest())("hello");
//     close(); 
//     // //output: 10 "hello" 20

// //clousures advantages:-
// //1.function currying
// //2. it helps in  data hiding and encapsultion
// //


// //witHout encapsulation
// var counter = 0;
// function incrementCounter() {
//     counter++;
// }

// // //with capsulation
// function counter(){
//     var count = 0;
//     return function incrementCounter(){
//         count++;
//         console.log(count);
// }
// }
// var counter1 = counter();
// counter1();
// counter1(); 

// var counter2 = counter();
// counter2(); 
// counter2(); 


// // //using constructor
// function counter(){
//     var count = 0;
//     this.incrementCounter = function(){
//         count++;
//         console.log(count);
//     }
//     this.decrementCounter = function(){
//         count--;
//         console.log(count);
//     }
// }
// var counter1 = new counter();
// counter1.incrementCounter(); 
// counter1.incrementCounter();
// counter1.decrementCounter();


// // disadvantages:-

// // thier could be over consumption of memory
// //close over Variables are not garbage collected
// //it is not easy to debug
// //it is not easy to test
// //it is not easy to maintain
// //it is not easy to extend
// //it is not easy to reuse

// //garbage collector :- whenever there are some unused variables its freeze it js engine and free the memory.

// //relation beteen closures and garbage collector

function a (){
    var x = 0;
    return function b(){
        console.log(x);
    }
}

var y = a();


y();