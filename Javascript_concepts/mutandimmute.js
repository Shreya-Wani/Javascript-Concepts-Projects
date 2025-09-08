let x =20;
let y = x;

y = y+1;
console.log(x);
console.log(y);

let a = ['value1', 'value2'];
// let b = a;  // it is mutable array so value of a can change by changine the value of b
//if we want to covert mutable into immutable array we use concate or spread operator.
// let b = a.concat();
// let b = [...a]  //immutable array
// b.pop();

// console.log(a);
// console.log(b);

let c = {
    name: 'John',
    age: 30
}

// let d = c;  //mutable object
// let d = Object.assign({}, c);
//let d = {...c}  //immutable object
// d.age = 20;
// d.city = 'surat';

// console.log(c);
// console.log(d);