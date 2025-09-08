// function greet(name){
//     console.log(`Hello ${name}`);
// }

// greet("Shreya")
// greet("Shivam")

// let globalVar = "I am global"

// function modifyGlobal(){
//     globalVar = "I am modified"
//     let blockScopedVar = "I am blocked-scoped"
//     console.log(blockScopedVar);
// }

// modifyGlobal()

// let config = function(){}()  // //ifi--> only for single time use

// (()=>{})()

// let configer = function(){
//     let settings = {
//         theme: dark
//     }
//     return settings
// }()

// //call and bind

let person1 = {
    personName: "shreya",
    greet: function() {
        console.log(`Hello, I am ${this.personName}`);
    },
};

let person2 = {
    personName: "shivam",
}

//person1.greet.call({ personName: "Mukul"});
person1.greet.call(person2);