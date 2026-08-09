const account_Id = "123456"; // const variable kai data ko change nhi kr skte hai 

let account_email = "ayush123@gmail.com";// we use let for variable in js because it is new version of js

var account_password = "ayush@123"; // we don't use var variable in js because it is old version of js because in inital days it's not work on scope but now it is work on scope but we don't use var variable in js because it is old version of js

account_city = "jaipur"; // auto matically create a global variable in js but we don't use this type of variable in js because it is not good practice to use this type of variable in js

let account_state; // in output it gives undefined as output


account_email = "bal bla " // let variable kai data ko change kr skte hai
console.log(account_email); // output: bla bala

console.table({account_Id, account_email, account_password, account_city , account_state}); // output: table format