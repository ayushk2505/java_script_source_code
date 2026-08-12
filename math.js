// ============================================================
//                 JAVASCRIPT MATH OBJECT
// ============================================================
// The Math object provides mathematical constants and methods.
// You DON'T create a Math object.
// You directly use Math.method() or Math.property.
//
// Example:
// Math.sqrt(25)
// Math.PI
// ============================================================


// ============================================================
// 1. MATHEMATICAL CONSTANTS
// ============================================================

console.log("===== CONSTANTS =====");

console.log(Math.PI);       // π = 3.141592653589793
console.log(Math.E);        // Euler's number = 2.718281828...
console.log(Math.SQRT2);    // √2
console.log(Math.SQRT1_2);  // √(1/2)
console.log(Math.LN2);     // Natural log of 2
console.log(Math.LN10);    // Natural log of 10
console.log(Math.LOG2E);   // log2(e)
console.log(Math.LOG10E);  // log10(e)


// ============================================================
// 2. ABSOLUTE VALUE
// ============================================================
// Math.abs() removes the negative sign.
//
// Example:
// |-10| = 10

console.log("\n===== ABSOLUTE VALUE =====");

console.log(Math.abs(10));     // 10
console.log(Math.abs(-10));    // 10
console.log(Math.abs(-25.5));  // 25.5


// ============================================================
// 3. POWER
// ============================================================
// Math.pow(base, exponent)
//
// 2³ = 8
// 5² = 25

console.log("\n===== POWER =====");

console.log(Math.pow(2, 3)); // 8
console.log(Math.pow(5, 2)); // 25
console.log(Math.pow(10, 3)); // 1000

// Modern way of calculating powers:
console.log(2 ** 3); // 8
console.log(5 ** 2); // 25


// ============================================================
// 4. SQUARE ROOT
// ============================================================

console.log("\n===== SQUARE ROOT =====");

console.log(Math.sqrt(25)); // 5
console.log(Math.sqrt(16)); // 4
console.log(Math.sqrt(2));  // 1.414...


/* ============================================================
5. CUBE ROOT
============================================================ */

console.log("\n===== CUBE ROOT =====");

console.log(Math.cbrt(27)); // 3
console.log(Math.cbrt(64)); // 4
console.log(Math.cbrt(125)); // 5


// ============================================================
// 6. ROUNDING
// ============================================================

// Math.round()
// Rounds to the nearest integer.

console.log("\n===== ROUND =====");

console.log(Math.round(4.4)); // 4
console.log(Math.round(4.5)); // 5
console.log(Math.round(4.8)); // 5


// Math.floor()
// Always rounds DOWN.

console.log("\n===== FLOOR =====");

console.log(Math.floor(4.9));  // 4
console.log(Math.floor(4.1));  // 4
console.log(Math.floor(-4.1)); // -5


// Math.ceil()
// Always rounds UP.

console.log("\n===== CEIL =====");

console.log(Math.ceil(4.1));   // 5
console.log(Math.ceil(4.9));   // 5
console.log(Math.ceil(-4.1));  // -4


// Math.trunc()
// Removes the decimal part.

console.log("\n===== TRUNC =====");

console.log(Math.trunc(4.9));   // 4
console.log(Math.trunc(4.1));   // 4
console.log(Math.trunc(-4.9));  // -4


// ============================================================
// 7. MAXIMUM AND MINIMUM
// ============================================================

console.log("\n===== MAX & MIN =====");

console.log(Math.max(10, 20, 5, 30)); // 30

console.log(Math.min(10, 20, 5, 30)); // 5


// Using an array with spread operator

let numbers = [10, 20, 5, 30, 15];

console.log(Math.max(...numbers)); // 30
console.log(Math.min(...numbers)); // 5


// ============================================================
// 8. RANDOM NUMBERS
// ============================================================
// Math.random() returns a number:
//
// 0 <= number < 1
//
// Example:
// 0.234
// 0.891
// 0.451

//IMPORTANT => (Math.random)
console.log("\n===== RANDOM =====");

console.log(Math.random());


// Random number between 0 and 9

let random0to9 = Math.floor(Math.random() * 10);

console.log(random0to9);


// Random number between 1 and 10

let random1to10 = Math.floor(Math.random() * 10) + 1;

console.log(random1to10);


// Random integer between MIN and MAX

let min = 5;
let max = 20;

let randomMinMax =
    Math.floor(Math.random() * (max - min + 1)) + min;

console.log(randomMinMax);


// ============================================================
// 9. SIGN
// ============================================================
// Math.sign() tells whether a number is:
//  1  → positive
// -1  → negative
//  0  → zero

console.log("\n===== SIGN =====");

console.log(Math.sign(10));   // 1
console.log(Math.sign(-10));  // -1
console.log(Math.sign(0));    // 0


// ============================================================
// 10. TRIGONOMETRY
// ============================================================
// JavaScript uses RADIANS, not degrees.
//
// 180° = Math.PI radians
// 90°  = Math.PI / 2
// 45°  = Math.PI / 4

console.log("\n===== TRIGONOMETRY =====");

console.log(Math.sin(Math.PI / 2)); // 1

console.log(Math.cos(0));           // 1

console.log(Math.tan(Math.PI / 4)); // approximately 1


// Inverse trigonometric functions

console.log(Math.asin(1)); // π/2

console.log(Math.acos(1)); // 0

console.log(Math.atan(1)); // π/4


// ============================================================
// 11. DEGREES TO RADIANS
// ============================================================

console.log("\n===== DEGREES TO RADIANS =====");

let degrees = 90;

let radians = degrees * Math.PI / 180;

console.log(radians);


// ============================================================
// 12. RADIANS TO DEGREES
// ============================================================

console.log("\n===== RADIANS TO DEGREES =====");

let rad = Math.PI;

let deg = rad * 180 / Math.PI;

console.log(deg); // 180


// ============================================================
// 13. atan2()
// ============================================================
// atan2(y, x) finds the angle between the x-axis and
// a point (x, y).

console.log("\n===== ATAN2 =====");

let x = 10;
let y = 10;

let angle = Math.atan2(y, x);

console.log(angle);


// ============================================================
// 14. LOGARITHMS
// ============================================================

console.log("\n===== LOGARITHMS =====");


// Natural logarithm: ln(x)

console.log(Math.log(10));


// Base-10 logarithm

console.log(Math.log10(100)); // 2


// Base-2 logarithm

console.log(Math.log2(8)); // 3


// log1p(x) = ln(1 + x)

console.log(Math.log1p(1));


// ============================================================
// 15. EXPONENTIAL
// ============================================================
// Math.exp(x) = e^x

console.log("\n===== EXPONENTIAL =====");

console.log(Math.exp(1)); // e
console.log(Math.exp(2)); // e²


// ============================================================
// 16. HYPOTENUSE
// ============================================================
// Math.hypot(a, b)
//
// Calculates:
// √(a² + b²)
//
// Example:
// a = 3
// b = 4
//
// √(3² + 4²)
// = √25
// = 5

console.log("\n===== HYPOTENUSE =====");

let a = 3;
let b = 4;

let hypotenuse = Math.hypot(a, b);

console.log(hypotenuse); // 5


// ============================================================
// 17. FLOATING-POINT PRECISION
// ============================================================
// JavaScript sometimes has floating-point precision issues.

console.log("\n===== FLOATING POINT =====");

console.log(0.1 + 0.2);

// Output:
// 0.30000000000000004


// To display only 2 decimal places:

let result = 0.1 + 0.2;

console.log(result.toFixed(2));

// Output:
// "0.30"

// NOTE:
// toFixed() returns a STRING.


// Convert it back to number:

let numberResult = Number(result.toFixed(2));

console.log(numberResult); // 0.3


// ============================================================
// 18. PRACTICAL EXAMPLE - CIRCLE
// ============================================================

console.log("\n===== CIRCLE =====");

let radius = 5;

// Area = πr²

let area = Math.PI * Math.pow(radius, 2);

console.log("Area:", area);


// Circumference = 2πr

let circumference = 2 * Math.PI * radius;

console.log("Circumference:", circumference);


// ============================================================
// 19. PRACTICAL EXAMPLE - RANDOM DICE
// ============================================================

console.log("\n===== DICE =====");

// Dice has numbers from 1 to 6

let dice = Math.floor(Math.random() * 6) + 1;

console.log("Dice:", dice);


// ============================================================
// 20. PRACTICAL EXAMPLE - RANDOM OTP
// ============================================================

console.log("\n===== RANDOM OTP =====");

// Six digit OTP

let otp = Math.floor(100000 + Math.random() * 900000);

console.log("OTP:", otp);


// ============================================================
// 21. PRACTICAL EXAMPLE - DISTANCE
// ============================================================
// Distance between two points:
//
// √((x2-x1)² + (y2-y1)²)

console.log("\n===== DISTANCE =====");

let x1 = 2;
let y1 = 3;

let x2 = 8;
let y2 = 11;

let distance = Math.sqrt(
    Math.pow(x2 - x1, 2) +
    Math.pow(y2 - y1, 2)
);

console.log("Distance:", distance);


// Same thing using Math.hypot()

let distance2 = Math.hypot(x2 - x1, y2 - y1);

console.log("Distance:", distance2);


// ============================================================
// 22. PRACTICAL EXAMPLE - PERCENTAGE
// ============================================================

console.log("\n===== PERCENTAGE =====");

let obtained = 450;
let total = 500;

let percentage = (obtained / total) * 100;

console.log("Percentage:", percentage + "%");


// ============================================================
// 23. PRACTICAL EXAMPLE - SIMPLE INTEREST
// ============================================================
// SI = (P × R × T) / 100

console.log("\n===== SIMPLE INTEREST =====");

let principal = 10000;
let rate = 5;
let time = 2;

let simpleInterest =
    (principal * rate * time) / 100;

console.log("Simple Interest:", simpleInterest);


// ============================================================
// 24. PRACTICAL EXAMPLE - BMI
// ============================================================
// BMI = weight / height²

console.log("\n===== BMI =====");

let weight = 60;      // kg
let height = 1.75;    // meters

let bmi = weight / Math.pow(height, 2);

console.log("BMI:", bmi.toFixed(2));


// ============================================================
// 25. USEFUL COMPLETE CHEAT SHEET
// ============================================================

console.log("\n===== MATH CHEAT SHEET =====");

// Constants
Math.PI
Math.E
Math.SQRT2
Math.SQRT1_2
Math.LN2
Math.LN10
Math.LOG2E
Math.LOG10E

// Basic mathematics
Math.abs(x)
Math.pow(x, y)
Math.sqrt(x)
Math.cbrt(x)

// Rounding
Math.round(x)
Math.floor(x)
Math.ceil(x)
Math.trunc(x)

// Min / Max
Math.min(a, b)
Math.max(a, b)

// Random
Math.random()

// Sign
Math.sign(x)

// Trigonometry
Math.sin(x)
Math.cos(x)
Math.tan(x)

Math.asin(x)
Math.acos(x)
Math.atan(x)
Math.atan2(y, x)

// Logarithms
Math.log(x)
Math.log10(x)
Math.log2(x)
Math.log1p(x)

// Exponential
Math.exp(x)

// Geometry
Math.hypot(x, y)