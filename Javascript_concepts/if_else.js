// function prepareChai(type) {
//     if(type === "Masala Chai"){
//         console.log("Adding spices to the chai");
//     } else {
//         console.log("preparing regular chai");
//     }
// }

// prepareChai("Masala Chai")
// prepareChai("Ginger Chai")


// function calculateTotal(amount){
//     //convert to number
//     let amountNum = Number(amount);
//     if(amount > 1000){
//         return amount * 0.9
//     } 
//     return amountNum
// }
// console.log(calculateTotal(1200)) // //1080


// function trafficlight(color){
//     switch(color){
//         case "red":
//             console.log("Stop");
//             break;
//         case "green":
//             console.log("Go");
//             break;
//         case "yellow":
//             console.log("Slow down");
//             break;
//         default:
//             console.log("chalan kato bhaiiiii");
//     }
// }
// trafficlight(yellow);

// function checktruthyValue(value) {
//     if (value) {
//         console.log("The value is truthy");
//     } else {
//         console.log("The value is falsy");
//     }
// }

// checktruthyValue(0); // The value is falsy
// checktruthyValue(1); // The value is truthy
// checktruthyValue("Hello"); // The value is truthy
// checktruthyValue(""); // The value is falsy
// checktruthyValue(null); // The value is falsy
// checktruthyValue(undefined); // The value is falsy

// /ternary operator 
// function calculateTotal(amount){
//     let amountNum = Number(amount);
//     return amount > 1000 ? amount * 0.9 : amountNum
// }
// console.log(calculateTotal(1200)) //1080

function login(username, password){
    if(username === "admin" && password === "1234"){
        console.log("Login successfull")
    }else{
        console.log("Invalid username or password");
    }
}

login("shreya", 123);