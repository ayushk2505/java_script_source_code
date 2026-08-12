const score = 400
console.log(typeof(score)) // output is number

// yai toa auto matic tha jab hum manually decide krna chahe data type tab use krege
const balance = new Number(100)
console.log(balance); // ouput is Number {100}
console.log(typeof(balance)) // type is object

// if we change balance to string we can use lot of string methods and function of string

console.log(balance.toString().length); // now you can get length of balance 
console.log(balance.toFixed(2)); // it change the precision value after decimal value to 2 digit only

const otherNumbr = 123.8966

console.log(otherNumbr.toPrecision(3)); //output is in string form



