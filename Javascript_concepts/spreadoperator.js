//what is spread operator
// const users = ['user1', 'user2'];
// console.log('without spread operator');
// console.log(users);

//if we want to expands the array into individual elements we use spread operator.

// const users = ['user1', 'user2'];
// console.log('with spread operator');
// console.log(...users);

//spread operator with arrays
// console.log('....Spread With Array....')
// const team1 = ['user1', 'user2'];
// const team2 = ['user3'];
// //concat method
// const newTeam = team1.concat(team2);
// console.log(newTeam);

// //spread operator
// const newTeam2 = [...team1, ...team2];
// console.log(newTeam2);

//concat method ---> good
// const newTeamMember = "newTeamMember";
// console.log(team1.concat(newTeamMember));

//spread operator ---> this is not good approach bcoz it gives you 'n','e' like this so in this case above concat method is best.  //bad
// const newTeamMember = "newTeamMember";
// console.log([...team1,...newTeamMember]); 

//copy elements from one array to another array
// console.log('copying Array');
// const productList1 = ['phone','adapter'];
// const newProduct = productList1;

// console.log(productList1);
// console.log(newProduct);

// newProduct.push('camera'); //in this case if you modify copy array it will also change the original array.

// console.log(productList1);
// console.log(newProduct);

//if we don't want to change in original array we should use spread operator.
// console.log('copying Array with spread operator');
// const productList2 = [...productList1];
// productList2.push('battery');
// console.log(productList1);
// console.log(productList2);

//spread operator with objects
// console.log('....Spread With Object....')

// const emp = {
//     name: 'shreya',
//     job: 'developer'
// };

// const personalDetail = {
//     age: 20,
// }

// const cloneEmployee = {...emp};

// console.log(emp);
// console.log(cloneEmployee);

// const employeeDeatails = {...emp,...personalDetail};

// console.log(employeeDeatails);

//spread operator in function calls
// console.log('spread operator in function calls')
// console.log(Math.min(10,5,29,4,57));

// const scoreList = [110,34,56,78];
// //apply method 
// console.log(Math.min.apply(null,scoreList));
// console.log(Math.max.apply(null,scoreList));

// //spread operator
// console.log(Math.min(...scoreList));
// console.log(Math.max(...scoreList));

//converting immutable into mutability with spread opaerator
// console.log('immutability with spread operator')
// const todos = [
//     {task: 'reading', completed: true},
//     {task: 'coding', completed: false},
// ];

// function addToDo(newToDo){
//     return [
//         ...todos,
//         {...newToDo }
//     ];
// }

// const newList = addToDo({ task: 'recording', completed: false});

// console.log(todos);
// console.log(newList);




