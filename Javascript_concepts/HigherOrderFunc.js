// //a function that take another function as a argument or a function that returns another function as a output that's called HIGHER ORDER FUNCTION.

//function is a first class citizen in js.

// function x(fn){
//     fn();
// }

// function y(){
//     console.log("hello from y");
// }

x(y);  //x function is take y function as argument so...
// //x is higher order function
// //y is call back function

// const data = [10,20,5,21]
// const calculate_square = function(d){
//     const output = [];
//     for(var i=0; i< data.length; i++){
//         output.push(d[i]*2);
//     }
//     return output;
// }

// const calculate_AddOne = function(d){
//     const output = [];
//     for(var i=0; i< data.length; i++){
//         output.push(d[i]+1);
//     }
//     return output;
// }
// console.log(calculate_AddOne(data));


// //same code using higher order function

const data = [10,20,5,21]

function cal_square(x){
    return x*2;
}

function cal_addOne(){

}

const calculate_square = function(d, calculate){
    const output = [];
    for(var i=0; i< data.length; i++){
        output.push(cal_square(d[i]));
}
return output;
}
// const calculate_square = function(data, cal_){