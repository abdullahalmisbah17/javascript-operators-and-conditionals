// console.log("Abdullah Al Misbah");

// const student = {
//   name: "abdullah",
//   age: 12,
//   cgpa: 2.5,
//   isPass: true,
// };

// student["age"] = student["age"] + 12;
// console.log(student["age"]);

// let age;
// console.log(age);
// const a;

// console.log(a);

//1. Arithmetic Operators

// let a = 5;
// let b = 2;

// console.log("a = ", a, "& b = ", b);
// console.log("a + b =", a + b);
// console.log("a - b =", a - b);
// console.log("a * b =", a * b);
// console.log("a / b =", a / b);
// console.log("a % b =", a % b);
// console.log("a ** b =", a ** b);

// Unary Operator

// let a = 5;
// let b = 2;

// console.log("a = ", a, "& b = ", b);
// a = a + 1;
// a++;
// console.log("a++ = ", a++);
// a = a - 1;
// a--;
// console.log("a = ", a);
// console.log("++a = ", ++a);
// console.log("a++ = ", a++);
// console.log("a = ", a);

//2. Assignment Operators

// let a = 5;
// let b = 2;

// a += 4;
// a -= 4;
// a *= 4;
// console.log("a =", a);

// console.log("a = ", a, "& b = ", b);

// a += 2; // a = a + 2
// b -= 3; // b = b - 3
// console.log("After += and -= => a = ", a, "& b = ", b);

// a *= 2; // a = a * 2
// b /= 2; // b = b / 2
// console.log("After *= and /= => a = ", a, "& b = ", b);

// a %= 3; // a = a % 3
// b **= 2; // b = b ** 2
// console.log("After %= and **= => a = ", a, "& b = ", b);

//3. Comparison Operators

// let a = 5;
// let b = 2;

// console.log(a == b);
// console.log(a != b);
// console.log(a === b);
// console.log(a !== b);
// console.log(a <= b);
// console.log(a >= b);

//4. Logical Operators [&&, ||, !]

let a = 5;
let b = 2;

// let con1 = a > b;
// let con2 = a === 7;
// let con1 = a > b;
// let con2 = a === 5;
// console.log(con1 && con2);

// let con1 = a > b;
// let con2 = a === 4;
// let con1 = a < b;
// let con2 = a === 4;
// let con1 = a > b;
// let con2 = a === 5;
// let con1 = a < b;
// let con2 = a === 5;
// console.log(con1 || con2);

// !

// console.log(!(a < b));
// console.log(!(a > b));
// console.log(!(a === 5));
// console.log(!(a === 4));

// Conditional Statements

// let age = 15;

// if (age >= 18) {
//   console.log("You can vote");
// } else {
//   console.log("You can't vote");
// }

// let mode = "light";
// let color;

// if (mode === "dark") {
//   color = "black";
// } else {
//   color = "white";
// }

// console.log(color);

// let num = 18;

// if (num % 2 === 0) {
//   console.log(num, "is even");
// } else {
//   console.log(num, "is odd");
// }

// let number = 7;

// if (number % 2 === 0) {
//   console.log(number, "is even");
// } else {
//   console.log(number, "is odd");
// }

// let number = 17;

// if (number % 2 === 0) {
//   console.log(number, "is even");
// } else {
//   console.log(number, "is odd");
// }

// let mode = "Red";
// let color;
// if (mode === "dark") {
//   color = "black";
// } else if (mode === "blue") {
//   color = "blue";
// } else if (mode === "pink") {
//   color = "pink";
// } else {
//   color = "white";
// }

// console.log(color);

// let mode = "pink";

// let color;

// if (mode === "dark") {
//   color = "black";
// } else if (mode === "pink") {
//   color = "pink";
// } else if (mode === "blue") {
//   color = "blue";
// } else {
//   color = "white";
// }
// console.log(color);

//   Ternary Operators  (Special Operator)
let age = 17;

let result = age >= 18 ? "adult" : "not adult";

console.log(result);

function getFee(isMember) {
  return isMember ? "$3.00" : "$10.00";
}

console.log(getFee(true));
console.log(getFee(false));
console.log(getFee(null));

// let name = prompt("hello!");
// console.log(name);

// let num = prompt("enter a number");

// if (num % 5 === 0) {
//   console.log(num, "is multiple of 5");
// } else {
//   console.log(num, "is not a multiple of 5");
// }

let score = prompt("enter your score (0-100):");
let grade;

if (score >= 90 && score <= 100) {
  grade = "A";
} else if (score >= 70 && score <= 89) {
  grade = "B";
} else if (score >= 60 && score <= 69) {
  grade = "c";
} else if (score >= 50 && score <= 59) {
  grade = "D";
} else if (score >= 0 && score <= 49) {
  grade = "F";
}
console.log("according to your scores, your grade was : ", grade);

// let score = 75;
// let grade;

// if (score >= 90 && score <= 100) {
//   grade = "A";
// } else if (score >= 70 && score <= 89) {
//   grade = "B";
// } else if (score >= 60 && score <= 69) {
//   grade = "c";
// } else if (score >= 50 && score <= 59) {
//   grade = "D";
// } else if (score >= 0 && score <= 49) {
//   grade = "F";
// }
// console.log("according to your scores, your grade was : ", grade);
