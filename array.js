// An Array stores multiple values in a single variable.
//
// Example:
// let fruits = ["Apple", "Banana", "Mango"];
//
// Array indexes start from 0:
//
// Index:    0        1         2
//          Apple   Banana    Mango
// ============================================================


// ============================================================
// 1. CREATING AN ARRAY
// ============================================================

console.log("===== CREATING ARRAYS =====");

let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);


// Array can contain different data types

let mixed = [
    "Ayush",
    21,
    true,
    5.8
];

console.log(mixed);


// Empty array

let emptyArray = [];

console.log(emptyArray);


// ============================================================
// 2. ACCESSING ARRAY ELEMENTS
// ============================================================

console.log("\n===== ACCESSING ELEMENTS =====");

let names = ["Rahul", "Aman", "Ayush", "Rohan"];

console.log(names[0]); // Rahul
console.log(names[1]); // Aman
console.log(names[2]); // Ayush
console.log(names[3]); // Rohan


// Last element

console.log(names[names.length - 1]); // Rohan


// ============================================================
// 3. CHANGING ARRAY ELEMENTS
// ============================================================

console.log("\n===== CHANGING ELEMENTS =====");

let colors = ["Red", "Blue", "Green"];

console.log(colors);

colors[1] = "Yellow";

console.log(colors);

// ["Red", "Yellow", "Green"]


// ============================================================
// 4. ARRAY LENGTH
// ============================================================

console.log("\n===== LENGTH =====");

let numbers = [10, 20, 30, 40, 50];

console.log(numbers.length);

// 5


// Last index is always:

console.log(numbers.length - 1);

// 4


// ============================================================
// 5. ADD ELEMENT AT END - push()
// ============================================================

console.log("\n===== PUSH =====");

let arr = [10, 20, 30];

arr.push(40);

console.log(arr);

// [10, 20, 30, 40]


// Add multiple elements

arr.push(50, 60, 70);

console.log(arr);

// [10, 20, 30, 40, 50, 60, 70]


// ============================================================
// 6. REMOVE ELEMENT FROM END - pop()
// ============================================================

console.log("\n===== POP =====");

let arr2 = [10, 20, 30, 40];

let removed = arr2.pop();

console.log(arr2);

// [10, 20, 30]

console.log("Removed:", removed);

// 40


// ============================================================
// 7. ADD ELEMENT AT BEGINNING - unshift()
// ============================================================

console.log("\n===== UNSHIFT =====");

let arr3 = [20, 30, 40];

arr3.unshift(10);

console.log(arr3);

// [10, 20, 30, 40]


// Add multiple elements

arr3.unshift(-10, 0);

console.log(arr3);


// ============================================================
// 8. REMOVE ELEMENT FROM BEGINNING - shift()
// ============================================================

console.log("\n===== SHIFT =====");

let arr4 = [10, 20, 30, 40];

let firstElement = arr4.shift();

console.log(arr4);

// [20, 30, 40]

console.log("Removed:", firstElement);

// 10


// ============================================================
// 9. LOOP THROUGH ARRAY
// ============================================================

console.log("\n===== FOR LOOP =====");

let nums = [10, 20, 30, 40, 50];

for (let i = 0; i < nums.length; i++) {

    console.log(nums[i]);

}


// ============================================================
// 10. FOR...OF LOOP
// ============================================================

console.log("\n===== FOR OF =====");

for (let number of nums) {

    console.log(number);

}


// ============================================================
// 11. FOR...IN LOOP
// ============================================================
// for...in gives indexes.

console.log("\n===== FOR IN =====");

for (let index in nums) {

    console.log(index);
}


// If you want values:

for (let index in nums) {

    console.log(nums[index]);

}


// ============================================================
// 12. forEach()
// ============================================================
// Executes a function for every element.

console.log("\n===== FOREACH =====");

nums.forEach(function (number) {

    console.log(number);

});


// Arrow function version

nums.forEach((number) => {

    console.log(number);

});


// With index

nums.forEach((number, index) => {

    console.log(index, number);

});


// ============================================================
// 13. indexOf()
// ============================================================
// Finds the index of an element.
//
// If element doesn't exist → -1

console.log("\n===== INDEXOF =====");

let animals = [
    "Dog",
    "Cat",
    "Lion",
    "Tiger"
];

console.log(animals.indexOf("Lion"));
// 2

console.log(animals.indexOf("Horse"));
// -1


// ============================================================
// 14. lastIndexOf()
// ============================================================

console.log("\n===== LASTINDEXOF =====");

let values = [10, 20, 10, 30, 10];

console.log(values.lastIndexOf(10));

// 4


// ============================================================
// 15. includes()
// ============================================================
// Checks whether an element exists.
//
// Returns true or false.

console.log("\n===== INCLUDES =====");

console.log(animals.includes("Cat"));
// true

console.log(animals.includes("Horse"));
// false


// ============================================================
// 16. find()
// ============================================================
// Returns the FIRST element that satisfies a condition.

console.log("\n===== FIND =====");

let numbers2 = [5, 10, 15, 20, 25];

let found = numbers2.find(
    (number) => number > 12
);

console.log(found);

// 15


// ============================================================
// 17. findIndex()
// ============================================================
// Returns index of first matching element.

let foundIndex = numbers2.findIndex(
    (number) => number > 12
);

console.log(foundIndex);

// 2


// ============================================================
// 18. findLast()
// ============================================================
// Finds the LAST matching element.

let lastFound = numbers2.findLast(
    (number) => number > 10
);

console.log(lastFound);

// 25


// ============================================================
// 19. findLastIndex()
// ============================================================

let lastFoundIndex = numbers2.findLastIndex(
    (number) => number > 10
);

console.log(lastFoundIndex);

// 4


// ============================================================
// 20. filter()
// ============================================================
// Creates a NEW array containing elements that
// satisfy the condition.

console.log("\n===== FILTER =====");

let marks = [35, 80, 45, 90, 25, 70];

let passed = marks.filter(
    (mark) => mark >= 40
);

console.log(passed);

// [80, 45, 90, 70]


// ============================================================
// 21. map()
// ============================================================
// Creates a NEW array by transforming every element.

console.log("\n===== MAP =====");

let nums2 = [1, 2, 3, 4, 5];

let squares = nums2.map(
    (number) => number * number
);

console.log(squares);

// [1, 4, 9, 16, 25]


// Another example

let doubled = nums2.map(
    (number) => number * 2
);

console.log(doubled);

// [2, 4, 6, 8, 10]


// ============================================================
// 22. reduce()
// ============================================================
// Combines all elements into ONE value.
//
// Example: Sum of array

console.log("\n===== REDUCE =====");

let numbers3 = [10, 20, 30, 40];

let sum = numbers3.reduce(
    (total, number) => total + number,
    0
);

console.log(sum);

// 100


// Product

let product = numbers3.reduce(
    (total, number) => total * number,
    1
);

console.log(product);

// 240000


// ============================================================
// 23. SOME()
// ============================================================
// Checks whether AT LEAST ONE element satisfies condition.

console.log("\n===== SOME =====");

let ages = [12, 15, 17, 21, 14];

let adultExists = ages.some(
    (age) => age >= 18
);

console.log(adultExists);

// true


// ============================================================
// 24. EVERY()
// ============================================================
// Checks whether ALL elements satisfy condition.

console.log("\n===== EVERY =====");

let ages2 = [20, 25, 30, 40];

let allAdults = ages2.every(
    (age) => age >= 18
);

console.log(allAdults);

// true


// ============================================================
// 25. SORT()
// ============================================================
// Sorts array.
//
// IMPORTANT:
// Default sort treats elements as STRINGS.

console.log("\n===== SORT =====");

let names2 = [
    "Rohan",
    "Aman",
    "Rahul",
    "Ayush"
];

names2.sort();

console.log(names2);


// Alphabetical order


// ============================================================
// 26. SORT NUMBERS
// ============================================================
// DON'T simply use:
// numbers.sort()
//
// Because JavaScript sorts them as strings.
//
// Use:

let numbers4 = [10, 5, 100, 25, 2];

numbers4.sort(
    (a, b) => a - b
);

console.log(numbers4);

// [2, 5, 10, 25, 100]


// Descending order:

numbers4.sort(
    (a, b) => b - a
);

console.log(numbers4);

// [100, 25, 10, 5, 2]


// ============================================================
// 27. reverse()
// ============================================================

console.log("\n===== REVERSE =====");

let letters = ["A", "B", "C", "D"];

letters.reverse();

console.log(letters);

// ["D", "C", "B", "A"]


// ============================================================
// 28. join()
// ============================================================
// Converts array into a STRING.

console.log("\n===== JOIN =====");

let words = ["JavaScript", "is", "awesome"];

let sentence = words.join(" ");

console.log(sentence);

// JavaScript is awesome


console.log(words.join("-"));

// JavaScript-is-awesome


// ============================================================
// 29. toString()
// ============================================================

let fruits2 = ["Apple", "Banana", "Mango"];

console.log(fruits2.toString());

// Apple,Banana,Mango


// ============================================================
// 30. concat()
// ============================================================
// Combines arrays.

console.log("\n===== CONCAT =====");

let first = [1, 2, 3];

let second = [4, 5, 6];

let combined = first.concat(second);

console.log(combined);

// [1, 2, 3, 4, 5, 6]


// Multiple arrays

let third = [7, 8];

let all = first.concat(second, third);

console.log(all);


// ============================================================
// 31. SPREAD OPERATOR
// ============================================================
// Another way to combine arrays.

let a1 = [1, 2, 3];

let a2 = [4, 5, 6];

let combined2 = [...a1, ...a2];

console.log(combined2);


// ============================================================
// 32. slice()
// ============================================================
// Extracts part of an array.
//
// IMPORTANT:
// slice() does NOT modify the original array.
//
// slice(start, end)
// end is NOT included.

console.log("\n===== SLICE =====");

let data = [10, 20, 30, 40, 50];

let part = data.slice(1, 4);

console.log(part);

// [20, 30, 40]

console.log(data);

// Original remains unchanged


// From index 2 to end

console.log(data.slice(2));

// [30, 40, 50]


// Last 2 elements

console.log(data.slice(-2));

// [40, 50]


// ============================================================
// 33. splice()
// ============================================================
// splice() CAN modify the original array.
//
// Syntax:
//
// array.splice(start, deleteCount, item1, item2...)

console.log("\n===== SPLICE =====");

let data2 = [10, 20, 30, 40, 50];

data2.splice(2, 1);

console.log(data2);

// [10, 20, 40, 50]


// Remove 2 elements

let data3 = [10, 20, 30, 40, 50];

data3.splice(1, 2);

console.log(data3);

// [10, 40, 50]


// Add element

let data4 = [10, 20, 40, 50];

data4.splice(2, 0, 30);

console.log(data4);

// [10, 20, 30, 40, 50]


// Replace element

let data5 = [10, 20, 30, 40];

data5.splice(1, 1, 200);

console.log(data5);

// [10, 200, 30, 40]


// ============================================================
// 34. at()
// ============================================================
// Access elements using positive or negative indexes.

console.log("\n===== AT =====");

let nums5 = [10, 20, 30, 40, 50];

console.log(nums5.at(0));
// 10

console.log(nums5.at(-1));
// 50

console.log(nums5.at(-2));
// 40


// ============================================================
// 35. COPY AN ARRAY
// ============================================================
// IMPORTANT:
//
// This does NOT create an independent array:
//
// let b = a;
//
// Both variables point to the same array.

let original = [1, 2, 3];

let wrongCopy = original;

wrongCopy.push(4);

console.log(original);

// [1, 2, 3, 4]


// Correct shallow copy:

let original2 = [1, 2, 3];

let copy = [...original2];

copy.push(4);

console.log(original2);

// [1, 2, 3]

console.log(copy);

// [1, 2, 3, 4]


// Another way:

let copy2 = original2.slice();


// ============================================================
// 36. DESTRUCTURING
// ============================================================
// Extract values from an array into variables.

console.log("\n===== DESTRUCTURING =====");

let student = ["Ayush", 21, "CSE"];

let [studentName, age, branch] = student;

console.log(studentName);
console.log(age);
console.log(branch);


// Skip values

let numbers6 = [10, 20, 30];

let [firstNumber, , thirdNumber] = numbers6;

console.log(firstNumber);
console.log(thirdNumber);


// ============================================================
// 37. REST OPERATOR WITH ARRAY
// ============================================================

let nums6 = [10, 20, 30, 40, 50];

let [firstValue, ...remaining] = nums6;

console.log(firstValue);

// 10

console.log(remaining);

// [20, 30, 40, 50]


// ============================================================
// 38. CHECK WHETHER SOMETHING IS AN ARRAY
// ============================================================

console.log("\n===== IS ARRAY =====");

let testArray = [1, 2, 3];

console.log(Array.isArray(testArray));

// true

console.log(Array.isArray("Hello"));

// false


// ============================================================
// 39. CONVERT STRING TO ARRAY
// ============================================================

console.log("\n===== STRING TO ARRAY =====");

let text = "Hello";

let characters = text.split("");

console.log(characters);

// ["H", "e", "l", "l", "o"]


// Convert sentence into words

let sentence2 = "JavaScript is easy";

let words2 = sentence2.split(" ");

console.log(words2);

// ["JavaScript", "is", "easy"]


// ============================================================
// 40. ARRAY FROM
// ============================================================
// Array.from() can create an array from iterable data.

console.log("\n===== ARRAY FROM =====");

let word = "HELLO";

let letters2 = Array.from(word);

console.log(letters2);

// ["H", "E", "L", "L", "O"]


// ============================================================
// 41. ARRAY.OF()
// ============================================================

let newArray = Array.of(10, 20, 30);

console.log(newArray);

// [10, 20, 30]


// ============================================================
// 42. FILL()
// ============================================================
// Fills array elements with a value.

console.log("\n===== FILL =====");

let fillArray = [1, 2, 3, 4, 5];

fillArray.fill(0);

console.log(fillArray);

// [0, 0, 0, 0, 0]


// Fill only part of array

let fillArray2 = [1, 2, 3, 4, 5];

fillArray2.fill(0, 1, 4);

console.log(fillArray2);

// [1, 0, 0, 0, 5]


// ============================================================
// 43. FLAT()
// ============================================================
// Converts nested arrays into a flatter array.

console.log("\n===== FLAT =====");

let nested = [1, 2, [3, 4], [5, 6]];

console.log(nested.flat());

// [1, 2, 3, 4, 5, 6]


// Multiple levels

let deepArray = [1, [2, [3, [4]]]];

console.log(deepArray.flat(Infinity));

// [1, 2, 3, 4]


// ============================================================
// 44. FLATMAP()
// ============================================================
// map() + flat() together.

let numbers7 = [1, 2, 3];

let result2 = numbers7.flatMap(
    (number) => [number, number * 2]
);

console.log(result2);

// [1, 2, 2, 4, 3, 6]


// ============================================================
// 45. ENTRIES()
// ============================================================

let fruits3 = ["Apple", "Banana", "Mango"];

for (let [index, fruit] of fruits3.entries()) {

    console.log(index, fruit);

}


// ============================================================
// 46. KEYS()
// ============================================================

for (let index of fruits3.keys()) {

    console.log(index);

}


// ============================================================
// 47. VALUES()
// ============================================================

for (let fruit of fruits3.values()) {

    console.log(fruit);

}


// ============================================================
// 48. MULTIDIMENSIONAL ARRAY
// ============================================================
// Array inside another array.
//
// Useful for matrices, tables, grids, games, etc.

console.log("\n===== 2D ARRAY =====");

let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log(matrix);


// Access 5

console.log(matrix[1][1]);


// Access 9

console.log(matrix[2][2]);


// ============================================================
// 49. LOOP THROUGH 2D ARRAY
// ============================================================

for (let i = 0; i < matrix.length; i++) {

    for (let j = 0; j < matrix[i].length; j++) {

        console.log(matrix[i][j]);

    }

}


// ============================================================
// 50. ARRAY OF OBJECTS
// ============================================================
// Very important in real-world JavaScript.

let students = [

    {
        name: "Ayush",
        age: 21,
        marks: 85
    },

    {
        name: "Rahul",
        age: 20,
        marks: 90
    },

    {
        name: "Aman",
        age: 22,
        marks: 75
    }

];

console.log(students);


// Access first student's name

console.log(students[0].name);


// Access second student's marks

console.log(students[1].marks);


// ============================================================
// 51. FILTER ARRAY OF OBJECTS
// ============================================================

let highScorers = students.filter(
    (student) => student.marks >= 80
);

console.log(highScorers);


// ============================================================
// 52. MAP ARRAY OF OBJECTS
// ============================================================

let studentNames = students.map(
    (student) => student.name
);

console.log(studentNames);

// ["Ayush", "Rahul", "Aman"]


// ============================================================
// 53. SORT ARRAY OF OBJECTS
// ============================================================

students.sort(
    (a, b) => b.marks - a.marks
);

console.log(students);


// Highest marks first


// ============================================================
// 54. REMOVE DUPLICATES
// ============================================================
// Set is useful for removing duplicate values.

console.log("\n===== REMOVE DUPLICATES =====");

let duplicateArray = [
    1, 2, 2, 3, 4, 4, 5
];

let uniqueArray = [
    ...new Set(duplicateArray)
];

console.log(uniqueArray);

// [1, 2, 3, 4, 5]


// ============================================================
// 55. SUM OF ARRAY
// ============================================================

let numbers8 = [10, 20, 30, 40, 50];

let total = numbers8.reduce(
    (sum, number) => sum + number,
    0
);

console.log("Sum:", total);

// 150


// ============================================================
// 56. FIND LARGEST NUMBER
// ============================================================

let numbers9 = [10, 50, 20, 90, 30];

let largest = Math.max(...numbers9);

console.log("Largest:", largest);

// 90


// ============================================================
// 57. FIND SMALLEST NUMBER
// ============================================================

let smallest = Math.min(...numbers9);

console.log("Smallest:", smallest);

// 10


// ============================================================
// 58. REVERSE AN ARRAY WITHOUT reverse()
// ============================================================

let originalArray = [1, 2, 3, 4, 5];

let reversed = [...originalArray].reverse();

console.log(reversed);


// ============================================================
// 59. CHECK EMPTY ARRAY
// ============================================================

let myArray = [];

if (myArray.length === 0) {

    console.log("Array is empty");

}


// ============================================================
// 60. IMPORTANT ARRAY METHODS CHEAT SHEET
// ============================================================

/*

CREATE:

[]
new Array()
Array.of()
Array.from()


ACCESS:

array[index]
array.at(index)


ADD:

push()
unshift()


REMOVE:

pop()
shift()
splice()


SEARCH:

indexOf()
lastIndexOf()
includes()
find()
findIndex()
findLast()
findLastIndex()


TRANSFORM:

map()
flatMap()


FILTER:

filter()


CALCULATE:

reduce()
reduceRight()


CHECK:

some()
every()
Array.isArray()


SORT:

sort()
reverse()


COMBINE:

concat()
...spread


EXTRACT:

slice()


MODIFY:

splice()
fill()


CONVERT:

join()
toString()
split()
Array.from()


ITERATION:

for
for...of
for...in
forEach()
entries()
keys()
values()


NESTED:

flat()
flatMap()


COPY:

[...array]
array.slice()


REMOVE DUPLICATES:

[...new Set(array)]

*/