"use strict"; // strict mode in js is used to avoid some error in js (treat all js code as new version)

// alert( ) // we are using node js , not browser so alert is not working in node js because alert is a browser function

let name = "ayush"
let age = 20
let isLoggedIn = true

// number = 2 to power 53 
// bigint = 2 to power 53 + 1
//string = "ayush"
// boolean = true or false
// null = standalone value  
// undefined = standalone value
// symbol = unique


console.table({type_of_name: typeof name, type_of_age: typeof age, type_of_isLoggedIn: typeof isLoggedIn, type_of_null: typeof null , type_of_undefined : typeof undefined}); // output: table format