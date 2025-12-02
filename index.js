//#region A. Part 1: Coding Questions
// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// • Output Example: 130

let num = "123";
let result1 = Number(num) + 7;
console.log(result1); // 130

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// •  Output Example: "Invalid"

let num1 = 0;
if (num1 == 0) {
  console.log("Invalid");
}

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < arr.length; i++) {
  if (i % 2 == 1) {
    console.log(i);
    continue;
  }
}

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]

arr1 = [1, 2, 3, 4, 5];
arr1.filter((val) => {
  if (val % 2 == 0) {
    console.log(val);
  }
});

// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

arrOne = [1, 2, 3];
arrTwo = [4, 5, 6];
arrResult = [...arrOne, ...arrTwo];
console.log(arrResult);

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”
let day = 2;
switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wendesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Sutrday");
    break;
  default:
    console.log("Invalid day");
    break;
}

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

let arrString = ["a", "ab", "abc"];
arrString.map((arr) => {
  console.log(arr.length);
});

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

function divisibleFn(num2) {
  if (num2 % 3 === 0 && num2 % 5 === 0) {
    console.log("“Divisible by both” ");
  } else {
    console.log("Not divisible by 3 or 5");
  }
}
divisibleFn(15);

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

const squareFn = (num3) => {
  return num3 ** 2;
};
console.log(squareFn(5));

// 10. Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

const person = {
  name: "john",
  age: 25,
};
const { name, age } = person;
// console.log(`${person.name} is ${person.age} years old`);
console.log(`${name} is ${age} years old`);

// 11. Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

function sum(...nums) {
  let sumNums = 0;
  for (let i = 0; i < nums.length; i++) {
    sumNums += nums[i];
  }
  return sumNums;
}
const sumResult = sum(1, 2, 3, 4, 5);
console.log(sumResult);

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”

function test() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
test()
  .then((val) => {
    console.log(val);
  })
  .catch((err) => {
    console.log(err);
  });

// 13. Write a function to find the largest number in an array. (0.5 Grade)
// •  Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7

function gearaterThanNum(arrList) {
  const maxValue = Math.max(...arrList);
  return arrList.find((num) => num === maxValue);
}
console.log("Result:", gearaterThanNum([1, 3, 7, 2, 4]));

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// •  Input Example: name: "John", age: 30}
// •  Output Example: ["name", "age"]

const user = { name: "John", age: 30 };
console.log(Object.keys(user));
// for (const element in user) {
//   console.log(element);
// }

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

function convertToArr() {
  const info = "The quick brown fox";
  const infoResult = info.split(" ");
  console.log(infoResult);
}
convertToArr();
//#endregion

/*-----------------------------------------------*/

//#region B. Part 2: Essay Questions (2.5 Grade):
// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
// #region forEach vs forOf vs for

const arr4 = [1, 2, 3];

// arr4.forEach(async(value) => {
//   console.log(Date.now());
//   console.log(value); // run parler
///   await productData(100);
// });

// for (let i = 0; i < arr4.length; i++) {
//   console.log(Date.now());
//   console.log(i); // run partial
// / await productData(100);
// }

// for (const [index , element] of arr4.entries()) {
//   console.log(index,element);
// }
// for (const element of arr4.entries()) {
//   console.log(element);
// }

// const obj = {
//   userName: "user",
//   age: 22,
// };
// for (const element in obj) {
//   console.log(element);
// }
// Object.keys(obj)

// #endregion

// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
/// Hoisting is JavaScript's default behavior of moving declarations to the top.
// console.log(x); // temporal dead zone
// let x = 10; // Cannot access 'x' before initialization
// const x =10; // Cannot access 'x' before initialization
// var x =10; // undefined

// 3. What are the main differences between == and ===? (0.5 Grade)
// == (compare with value)
// === (compare with value and datatype)
const variable1 = 20;
const variable2 = "20";
console.log(variable1 == variable2); // true
console.log(variable1 === variable2); // false

// 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
try {
  // Code that might throw an success
  let data = JSON.parse("invalid json");
  console.log(data);
} catch (error) {
  // Handle the error
  console.error("An error occurred:", error.message);
} finally {
  console.log("This will always execute.");
}

// 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)

// Converting a String to Number
let s = "123";
let n = Number(s); // Converts string to number
console.log(n);

// Coercing a Number to String
let n1 = 123;
let s1 = String(n1); //Converts number to string
console.log(s1);

// Coercing a  Boolean to Number
let bool = true;
let n2 = Number(bool); //Converts boolean to number
console.log(n2);

// Coercing a  Boolean to String
let boo2 = true;
let s2 = String(boo2); //Converts boolean to string
console.log(s2);

//  String + Number
let n3 = 5;
let s3 = "5";
let res = n3 + s3; // JavaScript converts num to string
console.log(res);
console.log(typeof res);

// Boolean + Number
let boo4 = true;
let n4 = 10;
let res4 = boo4 + n4; // JavaScript converts boolean to number
console.log(res4);
console.log(typeof res4);

// Comparison of Different Types
let s5 = "10";
let n5 = 10;
console.log(s5 == n5); // true, JavaScript converts str to number

// Boolean Context
let s6 = "";
if (s6) {
  console.log("This won't print"); // Empty string is falsy
} else {
  console.log("This will print"); // Empty string is coerced to false
}

//#endregion

