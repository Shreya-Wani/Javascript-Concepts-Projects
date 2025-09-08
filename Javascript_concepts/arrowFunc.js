//ES5
// function add(x,y){
//     return x+y;
// }
// console.log(add(2,3));

//Arrow function

//const sum = (x,y) => x+y;

//Arrow function with no argument

//const sum = () => 4+3;

//Arrow function with single argument

//const sum = (x) => x+3;

// const sum = (x,y) => {
//  return x+y;
// }

// const getUser = () => {name: 'shreya'  city: 'surat'} //it gives you erroe because js takes it is as function bcoz of {} not as object .

// const getUser = () => ({name: 'Shreya', city: 'Surat'})
// console.log((sum(10,9)));
// console.log((getUser()));

// this

// function addToCart(){
//     this.productName = 'Laptop';

//     this.getProduct = function(){
//        console.log(this);
//        const that = this;

        //without arrow
//      setTimeout(function(){
//          console.log(that);
//          console.log(that.productName);  
//       }, 1000);

//      with arrow
//        setTimeout (() =>{
//            console.log(that.productName);  
//          }, 1000);
//      }
// }

//let obj = new addToCart();
//obj.getProduct();

// without......

// function abc(){
//     console.log(arguments);
// }
// abc(10,20);
// abc(3,4,6,7);

// with.....

// const abc = () =>{
//     console.log(arguments);
// }
// abc(10,20);
// abc(3,4,6,7);       //it gives an error bcoz arrow function not support with argument

// const names = ["sam", "daniel", "petter"]

// const result = names.map(name => name.toUpperCase())
// console.log(result);

// const User = {
//     name: 'Nisha',
//     // getUser : () => {   //there is give undefines arrow function is not support here.so we used
//     getUser : function(){
//         console.log(this);
//         return `UserName is ${this.name}`
//     }
// }

// console.log(User.getUser());