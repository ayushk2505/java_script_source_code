const name = "Ayush"    
const repocount = 50

console.log(name + " has " + repocount + " repositories on GitHub.");  // Bad syntax not used in modern days

console.log(`${name} has ${repocount} repositories on GitHub.`);  // Good syntax using template literals

const gameName = new String("Valorant");  // Creating a string object using the String constructor

console.log(gameName);  // Output: [String: 'Valorant']

console.log(gameName._proto_); 

const gameName2 = gameName.substring(0, 4)  
const another_string = gameName.slice(0, 4)  

// want to remove spaces from the beginning and end of a string, we can use the trim() method.

const messyString = "   Hello World!   ";
const cleanString = messyString.trim();
console.log(cleanString);  // Output: "Hello World!"

const url = "https://www.example.com";
console.log(url.replace("https://", "http://"));  // Output: "http://www.example.com"

console.log(url.replaceAll("example", "test"));  // Output: "https://www.test.com"

console.log(url.includes("example"));  // Output: true

console.log(url.startsWith("https"));  // Output: true

consol.log(url.split("/"));  // Output: ["https:", "", "www.example.com"]

// ============================================================
//                  JAVASCRIPT STRINGS
// ============================================================
// A string is a sequence of characters used to store text.
//
// Example:
// "Hello"
// 'Hello'
// `Hello`
//
// Strings are IMMUTABLE in JavaScript.
// This means we cannot directly change individual characters.
// ============================================================


// ============================================================
// 1. CREATING STRINGS
// ============================================================

// Using double quotes
let str1 = "Hello";

// Using single quotes
let str2 = 'World';

// Using backticks (Template Literal)
let str3 = `JavaScript`;

console.log(str1);
console.log(str2);
console.log(str3);


// ============================================================
// 2. CHECKING THE DATA TYPE
// ============================================================

let name = "Ayush";

console.log(typeof name);
// Output: string

// typeof tells us what type of data a variable contains.


// ============================================================
// 3. STRING LENGTH
// ============================================================

let text = "Hello";

console.log(text.length);
// Output: 5

// .length gives the number of characters in the string.
//
// H e l l o
// 0 1 2 3 4
//
// length = 5
//
// IMPORTANT:
// length is a PROPERTY, not a function.
//
// Correct:
// text.length
//
// Wrong:
// text.length()


// ============================================================
// 4. ACCESSING CHARACTERS USING INDEX
// ============================================================

let language = "JavaScript";

// Index starts from 0.
//
// J a v a S c r i p t
// 0 1 2 3 4 5 6 7 8 9

console.log(language[0]);
// J

console.log(language[4]);
// S

console.log(language[9]);
// t

// Last character:
console.log(language[language.length - 1]);
// t

// Why language.length - 1?
// Because indexes start from 0.


// ============================================================
// 5. charAt()
// ============================================================

// charAt(index) returns the character at a particular index.

let word = "Hello";

console.log(word.charAt(0));
// H

console.log(word.charAt(3));
// l


// ============================================================
// 6. charCodeAt()
// ============================================================

// charCodeAt() returns the Unicode value of a character.

console.log("A".charCodeAt(0));
// 65

console.log("B".charCodeAt(0));
// 66

console.log("a".charCodeAt(0));
// 97

// This can be useful in DSA problems involving characters.


// ============================================================
// 7. STRINGS ARE IMMUTABLE
// ============================================================

let student = "Ayush";

// Trying to change the first character directly:

student[0] = "B";

console.log(student);
// Ayush

// The string did NOT change.
//
// Strings are immutable.
//
// Instead, create a new string:

student = "Byush";

console.log(student);
// Byush


// ============================================================
// 8. STRING CONCATENATION USING +
// ============================================================

let firstName = "Ayush";
let lastName = "Kumar";

let fullName = firstName + " " + lastName;

console.log(fullName);
// Ayush Kumar

// " " adds a space between the two strings.


// ============================================================
// 9. TEMPLATE LITERALS
// ============================================================

// Template literals use backticks: ` `
//
// They allow us to easily insert variables using ${}.

let person = "Ayush";
let age = 21;

console.log(`My name is ${person} and I am ${age} years old.`);

// Output:
// My name is Ayush and I am 21 years old.


// We can also put expressions inside ${}

let a = 10;
let b = 20;

console.log(`Sum = ${a + b}`);
// Sum = 30


// ============================================================
// 10. MULTILINE STRINGS
// ============================================================

// Template literals allow strings to span multiple lines.

let message = `Hello
My name is Ayush
I am learning JavaScript`;

console.log(message);


// ============================================================
// 11. toUpperCase()
// ============================================================

// Converts all characters to uppercase.

let lower = "hello world";

console.log(lower.toUpperCase());
// HELLO WORLD


// ============================================================
// 12. toLowerCase()
// ============================================================

// Converts all characters to lowercase.

let upper = "HELLO WORLD";

console.log(upper.toLowerCase());
// hello world


// ============================================================
// 13. trim()
// ============================================================

// Removes spaces from the beginning AND end.

let username = "    Ayush    ";

console.log(username.trim());
// Ayush

// IMPORTANT:
// trim() does NOT remove spaces between words.

let sentence = "   Hello World   ";

console.log(sentence.trim());
// Hello World


// ============================================================
// 14. trimStart()
// ============================================================

// Removes whitespace from the beginning.

let data1 = "    Hello";

console.log(data1.trimStart());
// Hello


// ============================================================
// 15. trimEnd()
// ============================================================

// Removes whitespace from the end.

let data2 = "Hello    ";

console.log(data2.trimEnd());
// Hello


// ============================================================
// 16. includes()
// ============================================================

// Checks whether a string contains another string.
//
// Returns:
// true  -> found
// false -> not found

let sentence1 = "I love JavaScript";

console.log(sentence1.includes("JavaScript"));
// true

console.log(sentence1.includes("Python"));
// false


// ============================================================
// 17. startsWith()
// ============================================================

// Checks whether a string starts with a specific value.

let website = "JavaScript";

console.log(website.startsWith("Java"));
// true

console.log(website.startsWith("Script"));
// false


// ============================================================
// 18. endsWith()
// ============================================================

// Checks whether a string ends with a specific value.

console.log(website.endsWith("Script"));
// true

console.log(website.endsWith("Java"));
// false


// ============================================================
// 19. indexOf()
// ============================================================

// Finds the FIRST occurrence of a substring.
//
// If found:
// returns index
//
// If NOT found:
// returns -1

let sentence2 = "Hello World";

console.log(sentence2.indexOf("World"));
// 6

console.log(sentence2.indexOf("Hello"));
// 0

console.log(sentence2.indexOf("Java"));
// -1


// ============================================================
// 20. lastIndexOf()
// ============================================================

// Finds the LAST occurrence of a substring.

let repeated = "JavaScript JavaScript";

console.log(repeated.lastIndexOf("JavaScript"));
// 11


// ============================================================
// 21. slice()
// ============================================================

// slice(start, end)
//
// Extracts a part of a string.
//
// IMPORTANT:
// end index is NOT included.

let programming = "JavaScript";

console.log(programming.slice(0, 4));
// Java

console.log(programming.slice(4, 10));
// Script

// Index:
//
// J a v a S c r i p t
// 0 1 2 3 4 5 6 7 8 9


// ============================================================
// 22. slice() WITH NEGATIVE INDEX
// ============================================================

// Negative indexes count from the END.

let lang = "JavaScript";

console.log(lang.slice(-6));
// Script

console.log(lang.slice(-3));
// ipt


// ============================================================
// 23. substring()
// ============================================================

// substring(start, end) also extracts part of a string.

let programming2 = "JavaScript";

console.log(programming2.substring(0, 4));
// Java

console.log(programming2.substring(4, 10));
// Script

// slice() is generally more flexible than substring().
//
// One important difference:
// slice() supports negative indexes.
// substring() does not work with negative indexes in the same way.


// ============================================================
// 24. replace()
// ============================================================

// replace(oldValue, newValue)
//
// Replaces the FIRST matching occurrence.

let sentence3 = "I like Java";

let newSentence = sentence3.replace("Java", "JavaScript");

console.log(newSentence);
// I like JavaScript


// ============================================================
// 25. replaceAll()
// ============================================================

// replaceAll() replaces EVERY occurrence.

let fruits = "Apple Apple Apple";

console.log(fruits.replaceAll("Apple", "Mango"));
// Mango Mango Mango


// ============================================================
// 26. split()
// ============================================================

// split() converts a STRING into an ARRAY.
//
// Example:
//
// "Apple,Banana,Mango"
//             |
//           split(",")
//             |
//             ↓
// ["Apple", "Banana", "Mango"]

let fruitString = "Apple,Banana,Mango";

let fruitArray = fruitString.split(",");

console.log(fruitArray);
// ["Apple", "Banana", "Mango"]


// Split using space:

let sentence4 = "Hello World";

console.log(sentence4.split(" "));
// ["Hello", "World"]


// Split every character:

let word2 = "Hello";

console.log(word2.split(""));
// ["H", "e", "l", "l", "o"]


// ============================================================
// 27. join()
// ============================================================

// join() belongs to ARRAYS.
//
// It converts an array back into a string.

let letters = ["H", "e", "l", "l", "o"];

let joined = letters.join("");

console.log(joined);
// Hello

// join(" ") adds spaces:

let words = ["Hello", "World"];

console.log(words.join(" "));
// Hello World


// ============================================================
// 28. concat()
// ============================================================

// concat() joins strings together.

let first = "Hello";
let second = "World";

console.log(first.concat(" ", second));
// Hello World

// However, + or template literals are usually easier to read.


// ============================================================
// 29. repeat()
// ============================================================

// repeat(n) repeats a string n times.

let hi = "Hi ";

console.log(hi.repeat(3));
// Hi Hi Hi


// ============================================================
// 30. padStart()
// ============================================================

// padStart(totalLength, character)
//
// Adds characters to the START of a string.

let number = "5";

console.log(number.padStart(3, "0"));
// 005

// Another example:

let id = "123";

console.log(id.padStart(6, "0"));
// 000123


// ============================================================
// 31. padEnd()
// ============================================================

// Adds characters to the END of a string.

let code = "Hi";

console.log(code.padEnd(5, "*"));
// Hi***


// ============================================================
// 32. COMPARING STRINGS
// ============================================================

let strA = "Hello";
let strB = "Hello";

console.log(strA === strB);
// true

// Case matters.

console.log("hello" === "Hello");
// false

// === is generally preferred over == because
// === also checks the data type.


// ============================================================
// 33. ESCAPE CHARACTERS
// ============================================================

// \n = New line

let line = "Hello\nWorld";

console.log(line);

// Output:
//
// Hello
// World


// \t = Tab

let tab = "Hello\tWorld";

console.log(tab);


// \" = Double quote inside double-quoted string

let quote = "He said \"Hello\"";

console.log(quote);


// \' = Single quote inside single-quoted string

let quote2 = 'It\'s JavaScript';

console.log(quote2);


// \\ = Backslash

let path = "C:\\Users\\Ayush";

console.log(path);


// Common escape characters:
//
// \n  -> New line
// \t  -> Tab
// \"  -> Double quote
// \'  -> Single quote
// \\  -> Backslash


// ============================================================
// 34. CONVERTING NUMBER TO STRING
// ============================================================

let num = 100;

// Using String()

let strNumber = String(num);

console.log(strNumber);
console.log(typeof strNumber);

// Output:
// 100
// string


// Using toString()

let anotherNumber = 500;

let anotherString = anotherNumber.toString();

console.log(typeof anotherString);
// string


// ============================================================
// 35. CONVERTING STRING TO NUMBER
// ============================================================

let numericString = "100";

let convertedNumber = Number(numericString);

console.log(convertedNumber);
console.log(typeof convertedNumber);

// Output:
// 100
// number


// ============================================================
// 36. parseInt()
// ============================================================

// Converts a string into an integer.

let integerString = "100";

console.log(parseInt(integerString));
// 100


// It can also extract an integer from text
// when the number appears at the beginning.

console.log(parseInt("25px"));
// 25


// ============================================================
// 37. parseFloat()
// ============================================================

// Converts a string into a floating-point number.

console.log(parseFloat("10.5"));
// 10.5

console.log(parseFloat("25.75px"));
// 25.75


// ============================================================
// 38. LOOPING THROUGH A STRING
// ============================================================

// Strings can be traversed using a loop.

let name2 = "Ayush";

for (let i = 0; i < name2.length; i++) {

    console.log(name2[i]);

}

// Output:
//
// A
// y
// u
// s
// h


// ============================================================
// 39. REVERSE A STRING
// ============================================================

// Strings are immutable, so we cannot directly reverse them.
//
// One common approach:
//
// STRING
//   ↓
// split("")
//   ↓
// ARRAY
//   ↓
// reverse()
//   ↓
// ARRAY
//   ↓
// join("")
//   ↓
// STRING

let original = "Hello";

let reversed = original
    .split("")
    .reverse()
    .join("");

console.log(reversed);
// olleH


// ============================================================
// 40. COUNTING CHARACTERS
// ============================================================

let text2 = "banana";

let countA = 0;

for (let i = 0; i < text2.length; i++) {

    if (text2[i] === "a") {
        countA++;
    }

}

console.log(countA);
// 3


// ============================================================
// 41. CHECKING PALINDROME
// ============================================================

// A palindrome reads the same forward and backward.
//
// Example:
// "madam"
// "racecar"

let palindrome = "madam";

let reversedPalindrome = palindrome
    .split("")
    .reverse()
    .join("");

if (palindrome === reversedPalindrome) {

    console.log("Palindrome");

} else {

    console.log("Not Palindrome");

}

// Output:
// Palindrome


// ============================================================
// 42. STRING + LOOP + CONDITION
// ============================================================

// Count vowels in a string.

let word3 = "javascript";

let vowels = "aeiou";

let vowelCount = 0;

for (let i = 0; i < word3.length; i++) {

    if (vowels.includes(word3[i])) {

        vowelCount++;

    }

}

console.log(`Number of vowels = ${vowelCount}`);


// ============================================================
// 43. FIND THE NUMBER OF WORDS
// ============================================================

let sentence5 = "JavaScript is very powerful";

// Split by spaces.

let wordArray = sentence5.split(" ");

console.log(wordArray);
// ["JavaScript", "is", "very", "powerful"]

console.log(wordArray.length);
// 4


// ============================================================
// 44. REMOVE EXTRA SPACES
// ============================================================

let messyText = "   Hello World   ";

let cleanText = messyText.trim();

console.log(cleanText);
// Hello World


// ============================================================
// 45. CONVERT STRING TO ARRAY AND BACK
// ============================================================

let originalString = "Hello";

// String → Array

let characters = originalString.split("");

console.log(characters);
// ["H", "e", "l", "l", "o"]


// Array → String

let backToString = characters.join("");

console.log(backToString);
// Hello


// ============================================================
// 46. STRING DESTRUCTURING
// ============================================================

// You can extract characters into variables.

let letters2 = "ABC";

let [x, y, z] = letters2;

console.log(x);
// A

console.log(y);
// B

console.log(z);
// C


// ============================================================
// 47. for...of LOOP
// ============================================================

// Another easy way to iterate over every character.

let word4 = "Hello";

for (let character of word4) {

    console.log(character);

}

// Output:
//
// H
// e
// l
// l
// o


// ============================================================
// 48. STRING SEARCH EXAMPLE
// ============================================================

let sentence6 = "I am learning JavaScript";

if (sentence6.includes("JavaScript")) {

    console.log("JavaScript found!");

}


// ============================================================
// 49. PRACTICAL EXAMPLE: USERNAME VALIDATION
// ============================================================

let username2 = "  Ayush123  ";

// Step 1: Remove unnecessary spaces
username2 = username2.trim();

// Step 2: Check length
if (username2.length >= 5) {

    console.log("Username length is valid.");

} else {

    console.log("Username is too short.");

}


// ============================================================
// 50. PRACTICAL EXAMPLE: EMAIL CHECK
// ============================================================

let email = "student@gmail.com";

if (email.includes("@") && email.includes(".")) {

    console.log("Email looks valid.");

} else {

    console.log("Invalid email.");

}


// ============================================================
// 51. IMPORTANT DIFFERENCE:
//     STRING vs ARRAY
// ============================================================

// STRING

let stringExample = "Hello";

// ARRAY

let arrayExample = ["H", "e", "l", "l", "o"];


// String:

console.log(stringExample[0]);
// H


// Array:

console.log(arrayExample[0]);
// H


// But arrays are mutable:

arrayExample[0] = "J";

console.log(arrayExample);
// ["J", "e", "l", "l", "o"]


// Strings are immutable:

stringExample[0] = "J";

console.log(stringExample);
// Hello


// ============================================================
// 52. IMPORTANT STRING METHODS FOR DSA
// ============================================================
//
// You should especially remember these:
//
// .length
// .charAt()
// .includes()
// .indexOf()
// .lastIndexOf()
// .slice()
// .substring()
// .split()
// .toUpperCase()
// .toLowerCase()
// .trim()
// .replace()
// .replaceAll()
//
// And when working with arrays:
//
// .reverse()
// .join()
//
// ============================================================


// ============================================================
// 53. QUICK DSA EXAMPLE
//     REVERSE A STRING WITHOUT reverse()
// ============================================================

let input = "hello";

let result = "";

for (let i = input.length - 1; i >= 0; i--) {

    result += input[i];

}

console.log(result);
// olleh


// ============================================================
// 54. DSA EXAMPLE: COUNT A CHARACTER
// ============================================================

let input2 = "programming";

let target = "g";

let count = 0;

for (let i = 0; i < input2.length; i++) {

    if (input2[i] === target) {

        count++;

    }

}

console.log(`'${target}' occurs ${count} times.`);


// ============================================================
// 55. DSA EXAMPLE: PALINDROME WITHOUT reverse()
// ============================================================

let input3 = "racecar";

let reversed2 = "";

for (let i = input3.length - 1; i >= 0; i--) {

    reversed2 += input3[i];

}

if (input3 === reversed2) {

    console.log("Palindrome");

} else {

    console.log("Not Palindrome");

}


// ============================================================
//                  FINAL CHEAT SHEET
// ============================================================
//
// CREATE STRING:
//
// let str = "Hello";
// let str = 'Hello';
// let str = `Hello`;
//
//
// LENGTH:
//
// str.length
//
//
// ACCESS CHARACTER:
//
// str[0]
// str.charAt(0)
//
//
// CASE:
//
// str.toUpperCase()
// str.toLowerCase()
//
//
// SEARCH:
//
// str.includes("Hello")
// str.indexOf("Hello")
// str.lastIndexOf("Hello")
// str.startsWith("Hello")
// str.endsWith("Hello")
//
//
// EXTRACT:
//
// str.slice(0, 5)
// str.substring(0, 5)
//
//
// MODIFY / REPLACE:
//
// str.replace("old", "new")
// str.replaceAll("old", "new")
//
//
// CLEAN:
//
// str.trim()
// str.trimStart()
// str.trimEnd()
//
//
// CONVERT:
//
// str.split("")
// array.join("")
//
//
// REPEAT / PADDING:
//
// str.repeat(3)
// str.padStart(5, "0")
// str.padEnd(5, "0")
//
//
// CHARACTER INFORMATION:
//
// str.charAt(0)
// str.charCodeAt(0)
//
//
// NUMBER ↔ STRING:
//
// String(100)
// (100).toString()
//
// Number("100")
// parseInt("100")
// parseFloat("10.5")
//
//
// TEMPLATE LITERALS:
//
// `Hello ${name}`
//
//
// LOOP:
//
// for (let i = 0; i < str.length; i++) {
//     console.log(str[i]);
// }
//
//
// ============================================================
//                    END OF STRINGS
// ============================================================