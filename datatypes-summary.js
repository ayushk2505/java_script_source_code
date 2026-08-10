// primitive data types are of 7 types and they are al call by value

// string , Number , Boolean , undefined , null , Symbol , BigInt


const id = Symbol("id") // symbol is a unique and immutable primitive value and may be used as the key of an Object property

const anotherId = Symbol("id") // symbol is a unique and immutable primitive value and may be used as the key of an Object property

console.log(id === anotherId) // output: false because symbol is unique and immutable primitive value 

// refrence types or non-primitive data types are of 3 types and they are call by reference

// Object , Array , Function


const heros = ["shaktiman", "naagraj", "doga"] // array is a collection of elements and it is a non-primitive data type

let myObj = { // object is a collection of key-value pairs and it is a non-primitive data type
    name: "shaktiman",
    age: 30,
    isHero: true
}

const sum = function(a, b) {
    return a + b
}

const sumArrow = (a, b) => {return a + b} // function is a block of code that can be called and it is a non-primitive data type
 