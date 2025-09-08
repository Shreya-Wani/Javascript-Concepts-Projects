// let salesData = [
//     { product: "Laptop", price: "1300"},
//     { product: "smartphone", price: "800"},
//     { product: "headphones", price: "900"},
//     { product: "keyboard", price: "1200"},
// ];

let expenses = [
    { description: "Groceries", amount:50, category: "Food"},
    { description: "Electricity Bill", amount:100, category: "Utilities"},
    { description: "Dinner", amount:30, category: "Food"},
    { description: "Internet Bill", amount:50, category: "Utilities"},
];

let expenseReport = expenses.reduce((report, expense) => {
    report[expense.category]+=expense.amount;

    return report;
}, 
{ food: 0,Utilities: 0}
);

console.log("Expense Report", expenseReport);


