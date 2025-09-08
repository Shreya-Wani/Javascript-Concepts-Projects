//Deep and shallow copy

// //call by reference --> Shallow copy --> mutable object

// //call by value --> deep copy --> immutable object

// //primitive type ---> number, boolean, string, null, undefined.
// //non-primitive type ---> array,objects.

// //primitive types are immutable and its always create deep copy
// //non-primitive types are mutable and its always create shallow copy

// //shallow copy [primitive type]:- 

// let originalValue = 10;
// let copiedValue = originalValue;

// console.log(originalValue);
// console.log(copiedValue);

// copiedValue = 20;

// console.log(originalValue);
// console.log(copiedValue);

// //primitive type --> shalloW copy --> it means if we do change in copied variable it never reflect in original copy.

// //Non-primitive type.
// let originalValue = {
//     name: "Rahul",
//     age: 20
// }

// let copiedValue = originalValue;

// console.log(originalValue);  
// console.log(copiedValue);

// copiedValue.name = "shreya";
// console.log(originalValue);  
// console.log(copiedValue);

// // non primitive type --> it means if we do change in copied variable it will reflect in original copy.

// //javascript does a shallow copy For object automatically

// //Methods for creating deep copy in js.......

// //JSON.stringify()
// let originalValue = {
//     name: "Rahul",
//     age: 20,
//     getName: function(){      //function don't get copy properly so JSON methos not applicable for functions.
//         return this.name;
//     }
// }
// let copiedValue = 
// JSON.parse(
//     JSON.stringify(originalValue)
//     );

// console.log(originalValue);
// console.log(copiedValue);

// copiedValue.name = "shreya";
// console.log(originalValue);  
// console.log(copiedValue);

// //JSON.stringify helps when your object does not contain function .if function is contain then this method can't Copy the function accurately.

// // assign method

// let originalValue = {
//     name: "Rahul",
//     age: 20,
//     getName: function(){   
//         return this.name;
//     },
//     address:{
//         city: 'delhi',
//         country: 'india'
//     }
// }

// let copiedValue = Object.assign(
//     {}, originalValue
// );

// console.log(originalValue);
// console.log(copiedValue);

// copiedValue.name = "shreya";
// copiedValue.address.city = "pune";
// console.log(originalValue);  
// console.log(copiedValue);

// //in assign method also have one issue that it doesn't give you a complete deep copy it provides a patial deep copy.so if your object and array have nested data in side that in that case if you modify any property in nested object it will also reflect in original copy.

//spread operator:-

// let originalValue = {
//     name: "Rahul",
//     age: 20,
//     getName: function(){   
//         return this.name;
//     },
//     address:{
//         city: 'delhi',
//         country: 'india'
//     }
// }

// let copiedValue = {...originalValue}

// // // copiedValue.name = "shivam";
// // //copiedValue.address.city = "goa";

// copiedValue = {
//     ...copiedValue,
//     name: "shreya",
//     address:{
//         ...copiedValue.address,
//         city: "goa"
//     }
// }

// console.log(originalValue);
// console.log(copiedValue);

