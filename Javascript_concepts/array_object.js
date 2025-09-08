 let chaiTypes = ["Masala chai", "Ginger chai", "Green tea", "Lemon tea"]
// console.log(chaiTypes[2]);
// // Output: Green tea
// console.log(`Total Chai Types: $(chaiTypes.length)`); 

// const dataa= chaiTypes.push("Herbal Tea")
// console.log(dataa);
// const data = chaiTypes.pop()
// console.log(data);

// let index = chaiTypes.indexOf("GreenTea");
// console.log(index); // Output: -1

// if (index !== -1){
//     chaiTypes.splice(index,1)
//}
// console.log(chaiTypes); // Output: ["Masala chao", "Ginger chai

// chaiTypes.forEach((chai) => {
//     console.log(`${index+1}: ${chai}`);
// });

// let moreChaiTypes = ["oolong Tea,"White Tea"];

// let allChaiTypes = chaiTypes.concat(moreChaiTypes);

// let newChaiTypes = [...chaiTypes, "chapma Tea"];
// console.log(allChaiTypes);


let chaiRecipe = {
    name: "Masala Chai",
    ingrediants: {
        milk: "full cream milk",
        teaLeaves: "asam tea",
        sugar: "brown sugar",
        spices: ["dalchini", "ginger"]
    },
    instructions: "boil water, ass tea leaves, milk, sugar and spices",
};
// console.log(chaiRecipe.name);
//console.log(chaiRecipe.ingredients.sugar);

// let updatedChaiRecipe = {
//     ...chaiRecipe,
//     instructions: "boil water, ass tea leaves, milk, sugar and spices",

// };
// console.log(updatedChaiRecipe);

let {name, ingrediants} = chaiRecipe
let [firstChai, SecondChai] = chaiTypes
let [value, setValue] = useState;

console.log(ingrediants);
console.log(firstChai);
