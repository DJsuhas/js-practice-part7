// ===============================
// Q1. Arrow function arrayAverage
// ===============================
const arrayAverage = (arr) => {
  let sum = arr.reduce((acc, num) => acc + num, 0);
  return sum / arr.length;
};

// Example usage
console.log("Average:", arrayAverage([1, 2, 3, 4, 5]));


// ===============================
// Q2. Arrow function isEven
// ===============================
const isEven = (num) => num % 2 === 0;

// Example usage
console.log("Is 4 even?", isEven(4));
console.log("Is 7 even?", isEven(7));


// ===============================
// Q3. Output of code
// ===============================
const object = {
  message: 'Hello, World!',
  logMessage() {
    console.log(this.message);
  }
};

// This will print undefined because 'this' is lost
setTimeout(object.logMessage, 1000);

// Correct way (uncomment to test)
// setTimeout(object.logMessage.bind(object), 1000);


// ===============================
// Q4. Incomplete question
// ===============================
// The full code was not provided, so output cannot be determined.
// Please add the complete snippet if needed.