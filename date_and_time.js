// ============================================================
// 1. CURRENT DATE AND TIME
// ============================================================

let now = new Date();

console.log("Current date and time:");
console.log(now);

console.log(now.toString()); //output in form of Wed Aug 12 2026 19:47:16 GMT+0530 (India Standard Time)

//In java script months start from 0 

let mycreatedDate = new Date(2005 , 4 , 25)
console.log(mycreatedDate.toDateString());

// Example output:
// Wed Aug 12 2026 19:30:00 GMT+0530 (India Standard Time)


// ============================================================
// 2. GET CURRENT DATE ONLY
// ============================================================

console.log("\n===== CURRENT DATE =====");

console.log(now.toDateString());
console.log(typeof(now))


// ============================================================
// 3. GET CURRENT TIME ONLY
// ============================================================

console.log("\n===== CURRENT TIME =====");

console.log(now.toTimeString());


// ============================================================
// 4. GET INDIVIDUAL DATE/TIME VALUES
// ============================================================

// getFullYear()
// Returns the year

console.log("\n===== DATE COMPONENTS =====");

console.log("Year:", now.getFullYear());


// getMonth()
// Returns month from 0 to 11
//
// 0  = January
// 1  = February
// 2  = March
// ...
// 11 = December

console.log("Month:", now.getMonth());


// To get normal month number 1-12:

console.log("Month:", now.getMonth() + 1);


// getDate()
// Returns day of the month from 1 to 31

console.log("Day:", now.getDate());


// getDay()
// Returns day of the week:
//
// 0 = Sunday
// 1 = Monday
// 2 = Tuesday
// 3 = Wednesday
// 4 = Thursday
// 5 = Friday
// 6 = Saturday

console.log("Day of week:", now.getDay());


// getHours()
// Returns hour from 0 to 23

console.log("Hours:", now.getHours());


// getMinutes()
// Returns minutes from 0 to 59

console.log("Minutes:", now.getMinutes());


// getSeconds()
// Returns seconds from 0 to 59

console.log("Seconds:", now.getSeconds());


// getMilliseconds()
// Returns milliseconds from 0 to 999

console.log("Milliseconds:", now.getMilliseconds());


// ============================================================
// 5. UTC METHODS
// ============================================================
// JavaScript also provides UTC versions.
//
// These return values according to UTC instead of
// your local timezone.

console.log("\n===== UTC =====");

console.log("UTC Year:", now.getUTCFullYear());
console.log("UTC Month:", now.getUTCMonth() + 1);
console.log("UTC Date:", now.getUTCDate());
console.log("UTC Day:", now.getUTCDay());
console.log("UTC Hours:", now.getUTCHours());
console.log("UTC Minutes:", now.getUTCMinutes());
console.log("UTC Seconds:", now.getUTCSeconds());


// ============================================================
// 6. CREATING A SPECIFIC DATE
// ============================================================

console.log("\n===== SPECIFIC DATE =====");

let date1 = new Date(2026, 7, 12);

console.log(date1);


// IMPORTANT:
// Month starts from 0.
//
// January  = 0
// February = 1
// March    = 2
// ...
// August   = 7
//
// Therefore:
// new Date(2026, 7, 12)
// means:
// 12 August 2026


// ============================================================
// 7. CREATING DATE WITH TIME
// ============================================================

let date2 = new Date(
    2026,  // year
    7,     // month (August)
    12,    // day
    19,    // hour
    30,    // minute
    45     // second
);

console.log(date2);


// ============================================================
// 8. USING DATE STRING
// ============================================================

console.log("\n===== DATE STRING =====");

let date3 = new Date("2026-08-12");

console.log(date3);


// Date + time

let date4 = new Date("2026-08-12T19:30:00");

console.log(date4);


// ============================================================
// 9. SETTING DATE VALUES
// ============================================================

console.log("\n===== SET METHODS =====");

let date5 = new Date();


// Change year

date5.setFullYear(2030);

console.log("Year:", date5.getFullYear());


// Change month

date5.setMonth(5);

console.log("Month:", date5.getMonth() + 1);


// Change day

date5.setDate(20);

console.log("Day:", date5.getDate());


// Change hours

date5.setHours(10);

console.log("Hours:", date5.getHours());


// Change minutes

date5.setMinutes(30);

console.log("Minutes:", date5.getMinutes());


// Change seconds

date5.setSeconds(45);

console.log("Seconds:", date5.getSeconds());


// ============================================================
// 10. FORMATTING DATE
// ============================================================

console.log("\n===== FORMATTING =====");

let date6 = new Date();


// Full date

console.log(date6.toString());


// Date only

console.log(date6.toDateString());


// Time only

console.log(date6.toTimeString());


// ISO format

console.log(date6.toISOString());


// UTC string

console.log(date6.toUTCString());


// ============================================================
// 11. LOCALE DATE
// ============================================================

console.log("\n===== LOCALE =====");

let date7 = new Date();

console.log(date7.toLocaleDateString());

console.log(date7.toLocaleTimeString());

console.log(date7.toLocaleString());


// ============================================================
// 12. CUSTOM DATE FORMAT
// ============================================================

console.log("\n===== CUSTOM FORMAT =====");

let date8 = new Date();

let day = String(date8.getDate()).padStart(2, "0");

let month = String(date8.getMonth() + 1).padStart(2, "0");

let year = date8.getFullYear();

let formattedDate = `${day}/${month}/${year}`;

console.log(formattedDate);


// Example:
// 12/08/2026


// ============================================================
// 13. CUSTOM TIME FORMAT
// ============================================================

let hours = String(date8.getHours()).padStart(2, "0");

let minutes = String(date8.getMinutes()).padStart(2, "0");

let seconds = String(date8.getSeconds()).padStart(2, "0");

let formattedTime = `${hours}:${minutes}:${seconds}`;

console.log(formattedTime);


// Example:
// 19:30:25


// ============================================================
// 14. 12-HOUR FORMAT
// ============================================================

console.log("\n===== 12 HOUR FORMAT =====");

let hour12 = date8.getHours();

let ampm = hour12 >= 12 ? "PM" : "AM";

hour12 = hour12 % 12;

hour12 = hour12 || 12;

console.log(
    `${hour12}:${minutes}:${seconds} ${ampm}`
);


// ============================================================
// 15. GET TIMESTAMP
// ============================================================
// Timestamp = number of milliseconds since
// January 1, 1970 UTC.
//
// This is extremely important in JavaScript.

console.log("\n===== TIMESTAMP =====");

console.log(date8.getTime());


// You can also use:

console.log(Date.now());


// Both represent milliseconds since Unix Epoch,
// although the exact value can differ because time passes.


// ============================================================
// 16. CREATE DATE FROM TIMESTAMP
// ============================================================

let timestamp = Date.now();

let dateFromTimestamp = new Date(timestamp);

console.log(dateFromTimestamp);


// ============================================================
// 17. COMPARING DATES
// ============================================================

console.log("\n===== COMPARING DATES =====");

let d1 = new Date("2026-08-10");

let d2 = new Date("2026-08-15");


// Dates can be compared

console.log(d1 < d2);  // true
console.log(d1 > d2);  // false
console.log(d1 === d2); // false


// Better for exact comparison:

console.log(d1.getTime() === d2.getTime());


// ============================================================
// 18. DATE DIFFERENCE
// ============================================================

console.log("\n===== DATE DIFFERENCE =====");

let startDate = new Date("2026-08-01");

let endDate = new Date("2026-08-12");


// Difference in milliseconds

let difference = endDate - startDate;

console.log("Milliseconds:", difference);


// Convert milliseconds to seconds

let secondsDifference = difference / 1000;

console.log("Seconds:", secondsDifference);


// Convert to minutes

let minutesDifference = difference / (1000 * 60);

console.log("Minutes:", minutesDifference);


// Convert to hours

let hoursDifference = difference / (1000 * 60 * 60);

console.log("Hours:", hoursDifference);


// Convert to days

let daysDifference =
    difference / (1000 * 60 * 60 * 24);

console.log("Days:", daysDifference);


// ============================================================
// 19. ADD DAYS TO A DATE
// ============================================================

console.log("\n===== ADD DAYS =====");

let futureDate = new Date();

futureDate.setDate(futureDate.getDate() + 7);

console.log(futureDate);


// Current date + 7 days


// ============================================================
// 20. SUBTRACT DAYS
// ============================================================

let previousDate = new Date();

previousDate.setDate(previousDate.getDate() - 7);

console.log(previousDate);


// Current date - 7 days


// ============================================================
// 21. ADD MONTHS
// ============================================================

let futureMonth = new Date();

futureMonth.setMonth(futureMonth.getMonth() + 2);

console.log(futureMonth);


// Current date + 2 months


// ============================================================
// 22. ADD YEARS
// ============================================================

let futureYear = new Date();

futureYear.setFullYear(
    futureYear.getFullYear() + 1
);

console.log(futureYear);


// Current date + 1 year


// ============================================================
// 23. DAYS OF THE WEEK
// ============================================================

console.log("\n===== DAY NAME =====");

let today = new Date();

let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

console.log(days[today.getDay()]);


// ============================================================
// 24. MONTH NAME
// ============================================================

console.log("\n===== MONTH NAME =====");

let months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

console.log(months[today.getMonth()]);


// ============================================================
// 25. COMPLETE CUSTOM DATE
// ============================================================

console.log("\n===== COMPLETE DATE =====");

let completeDate =
    `${days[today.getDay()]}, ` +
    `${today.getDate()} ` +
    `${months[today.getMonth()]} ` +
    `${today.getFullYear()}`;

console.log(completeDate);


// Example:
// Wednesday, 12 August 2026


// ============================================================
// 26. INTERNATIONAL DATE FORMATTING
// ============================================================

console.log("\n===== INTERNATIONAL FORMAT =====");

let formatted = new Date().toLocaleDateString(
    "en-IN",
    {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }
);

console.log(formatted);


// Example:
// 12 August 2026


// ============================================================
// 27. INTERNATIONAL TIME FORMATTING
// ============================================================

let formattedTimeIN = new Date().toLocaleTimeString(
    "en-IN",
    {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    }
);

console.log(formattedTimeIN);


// ============================================================
// 28. DATE + TIME TOGETHER
// ============================================================

let formattedDateTime =
    new Date().toLocaleString(
        "en-IN",
        {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        }
    );

console.log(formattedDateTime);


// ============================================================
// 29. CHECK LEAP YEAR
// ============================================================

console.log("\n===== LEAP YEAR =====");

let yearCheck = 2028;

let isLeapYear =
    (yearCheck % 4 === 0 &&
     yearCheck % 100 !== 0) ||
     yearCheck % 400 === 0;

console.log(isLeapYear);


// 2028 → true
// 2026 → false


// ============================================================
// 30. IMPORTANT DATE METHODS CHEAT SHEET
// ============================================================

/*

CREATE DATE:

new Date()
    → Current date and time

new Date("2026-08-12")
    → Create date from string

new Date(2026, 7, 12)
    → Create date using year, month, day


GET:

getFullYear()
    → Year

getMonth()
    → Month (0-11)

getDate()
    → Day of month (1-31)

getDay()
    → Day of week (0-6)

getHours()
    → Hours (0-23)

getMinutes()
    → Minutes (0-59)

getSeconds()
    → Seconds (0-59)

getMilliseconds()
    → Milliseconds (0-999)


UTC:

getUTCFullYear()
getUTCMonth()
getUTCDate()
getUTCDay()
getUTCHours()
getUTCMinutes()
getUTCSeconds()


SET:

setFullYear()
setMonth()
setDate()
setHours()
setMinutes()
setSeconds()
setMilliseconds()


FORMAT:

toString()
toDateString()
toTimeString()
toISOString()
toUTCString()
toLocaleDateString()
toLocaleTimeString()
toLocaleString()


TIMESTAMP:

Date.now()
    → Current timestamp

getTime()
    → Timestamp of Date object


OTHER:

Date.parse()
    → Convert date string to timestamp

*/


// ============================================================
// 31. SIMPLE DIGITAL CLOCK
// ============================================================
// This is a very common practical use of Date.

function showTime() {

    let current = new Date();

    let hours = current.getHours();

    let minutes = String(
        current.getMinutes()
    ).padStart(2, "0");

    let seconds = String(
        current.getSeconds()
    ).padStart(2, "0");

    console.log(
        `${hours}:${minutes}:${seconds}`
    );
}


// Run every 1 second:

setInterval(showTime, 1000);


// ============================================================
// 32. COUNTDOWN EXAMPLE
// ============================================================

let targetDate = new Date("2026-12-31T23:59:59");

function countdown() {

    let currentDate = new Date();

    let difference =
        targetDate - currentDate;

    if (difference <= 0) {

        console.log("Countdown finished!");

        return;
    }

    let days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    let hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    let minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    let seconds = Math.floor(
        (difference / 1000) % 60
    );

    console.log(
        `${days} days ` +
        `${hours} hours ` +
        `${minutes} minutes ` +
        `${seconds} seconds`
    );
}

setInterval(countdown, 1000);