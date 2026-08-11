let myYoutubename = "Ayush"

let anotherYoutubename = myYoutubename // here anotherYoutubename is a copy of myYoutubename and it is a primitive data type

anotherYoutubename = "AyushYT" // here anotherYoutubename is changed but myYoutubename is not changed because primitive data types are call by value
console.log(myYoutubename)
console.log(anotherYoutubename)

const PORT = 5000;          // Fixed config value

let userA = {
    email: "ayush@gmail.com",
    upi: "ayush@upi",
};

let userB = userA;
userB.email = "ayushi@gmail.com";

console.log(userA.email);
console.log(userB.email); // here userA and userB reference the same object, so changes affect both variables 