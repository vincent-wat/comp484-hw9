// COMP 484 - Vincent Watchinda

// Exercise 1
var finalResult = 3 + 5 * (10 / 2) - (8 - 4);
console.log("Exercise 1:", finalResult);

// Exercise 2
var projectIdentifier = "COMP484";
// ProjectIdentifier = "JS_Advanced"; // Different casing = different variable, case-sensitive.
projectIdentifier = "JS_Advanced";
console.log("Exercise 2:", projectIdentifier);

// Exercise 3
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
console.log("Exercise 3:", courseDescription);

// Exercise 4
var errorMessage = 'An internal server error occurred: \"Access Denied\"'; // Backslash allows for the quotes.
console.log("Exercise 4:", errorMessage);

// Exercise 5
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB; // "-" coerces "4" to 4.
var resultMultiplication = valueA * valueB; // "*" coerces too.
console.log("Exercise 5 (resultSubtraction):", resultSubtraction);
console.log("Exercise 5 (resultMultiplication):", resultMultiplication);
console.log("Exercise 5 typeof subtraction:", typeof resultSubtraction);
console.log("Exercise 5 typeof multiplication:", typeof resultMultiplication);

// Exercise 6
var unassignedVar; // No value yet -> undefined.
var explicitNull = null; // Intentional “no value”.
console.log("Exercise 6 typeof unassignedVar:", typeof unassignedVar);
console.log("Exercise 6 typeof explicitNull:", typeof explicitNull);
/*
"typeof null" returns "object" due to an old engine quirk kept for compatibility.
*/

// Exercise 7
var isBlocking = true; // Boolean.
console.log("Exercise 7 typeof (initial):", typeof isBlocking);
isBlocking = "true"; // Now it’s a string.
console.log("Exercise 7 typeof (after reassignment):", typeof isBlocking);

// Exercise 8
// var 1stVariable = 1; // Can't start with a number.
// var user name = "Alex"; // No spaces allowed.
// var user-name = "Alex"; // "-" is not valid in names.

// Exercise 9
var counterValue = 50;
counterValue /= 5; // Divide by 5.
counterValue -= 3; // Then minus 3.
console.log("Exercise 9:", counterValue);

// Exercise 10
var x = 10;
var yPost = x++; // Postfix: yPost gets 10, x becomes 11 after.
console.log("Exercise 10 yPost:", yPost);
console.log("Exercise 10 x after post++:", x);

x = 10;
var zPre = ++x; // Prefix: x becomes 11 first, zPre gets 11.
console.log("Exercise 10 zPre:", zPre);
console.log("Exercise 10 x after pre++:", x);

// Exercise 11
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean) {
  console.log("Exercise 11:", "0 == false is true due to coercion.");
}
// Loose equality converts false -> 0.

// Exercise 12
var versionA = 10.0;      // number
var versionB = "10.0";    // string
if (versionA !== versionB) {
  console.log("Exercise 12:", "Not strictly equal (different types).");
} else {
  console.log("Exercise 12:", "Strictly equal.");
}

// Exercise 13
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;
// Allow if logged in AND subscriber, or logged in AND trial not expired.
if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) {
  console.log("Exercise 13:", "Access granted");
} else {
  console.log("Exercise 13:", "Access denied");
}

// Exercise 14
var conditionA = true;
var conditionB = false;
var xorSuccess;
if (conditionA && !conditionB) {
  xorSuccess = true;
} else if (!conditionA && conditionB) {
  xorSuccess = true;
} else {
  xorSuccess = false;
}
console.log("Exercise 14:", xorSuccess ? "XOR Success" : "XOR Fail");

// Exercise 15
var scriptLoadType = "deferred";
var loadStatus;
if (scriptLoadType === "deferred") {
  loadStatus = "Non-blocking";
} else {
  loadStatus = "Potentially Blocking";
}
console.log("Exercise 15 (if/else):", loadStatus);

// Ternary
var loadStatusTernary = (scriptLoadType === "deferred") ? "Non-blocking" : "Potentially Blocking";
console.log("Exercise 15 (ternary):", loadStatusTernary);

// Exercise 16
/*
calculateRenderTime:
This estimates the time to parse HTML and run JS.
*/
function calculateRenderTime() {
  //
}

// Exercise 17
var now = new Date();
var month = now.getMonth() + 1;
var day = now.getDate();
var year = now.getFullYear();
var mm = (month < 10 ? "0" + month : "" + month); // Zero-pad.
var dd = (day < 10 ? "0" + day : "" + day); // Zero-pad.
var formattedDate = "Today is " + mm + "/" + dd + "/" + year;
console.log("Exercise 17:", formattedDate);

// Exercise 18
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2; // "+" concatenates if a string is present.
var diffResult = val1 - val2; // "-" coerces to numbers.
console.log("Exercise 18 (sumResult):", sumResult);
console.log("Exercise 18 (diffResult):", diffResult);
/*
"+" can join strings. other operators coerce to numbers.
*/

// Exercise 19
var dataInput = 484;
if (typeof dataInput === "number") {
  console.log("Exercise 19:", "Input is numeric.");
} else {
  dataInput = true; // Switch type if not number.
  console.log("Exercise 19:", typeof dataInput);
}

// Exercise 20
/*
If this runs in <head> without defer/async, it may run before the DOM exists,
causing null errors. Put it at the end of <body> or use defer.

I had to comment this solution out due to "document" not being defined. It'd have to be loaded as a script through an html file where doctype is defined.
Answer:
var heading = document.createElement("h1");
heading.textContent = "Interactive Layer Loaded";
document.body.appendChild(heading);

*/