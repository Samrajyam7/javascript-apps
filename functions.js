//functions in javascript
//function with parameters
function showMessage() {
  console.log("Hi");
}
showMessage(); //calling function(or)method
//function with parametersfunction
function SumOfNumbers(a, b) {
  //parameters
  console.log("sum:", a + b);
}
SumOfNumbers(10, 60); //calling function(or)method
//function with return value
function mulResult(a, b) {
  return a * b;
}
const result = mulResult(10, 6); //arguments
console.log("multiplication:", result);
//ES6 new function
//arrow function
const First = () => {
  console.log("arrow function");
};
First();
//arrow function with parameters for printing addition of two numbers
const addNumbers = (a, b) => {
  console.log("addition:", a + b);
};
addNumbers(20, 38);
//rrow function in a simple way(if it contains one statement)
const addNumbers1 = (a, b) => (a = b);
console.log("addition:", addNumbers1(34, 67));
//arrow function with return value
const mulNumber = (a, b) => {
  return a * b;
};
const res = mulNumber(19, 45);
console.log("result:", res);
//arrow function with return value in simple way
const mulNumber1 = (a, b) => a * b;
const res1 = mulNumber1(9, 45);
console.log("result:", result);
//function with rest parameters
const demo = (a, b, ...c) => {
  console.log("value:", a);
  console.log("value:", b);
  console.log("value:", c);
};
demo(10, 30, 45, 78, 38);
//default parameters
//(we can pass values by default in function)
//(incase we can pass parameters that values can be taken other wise default values can  be taken)
const addnum = (a = 10, b) => {
  console.log("addnum:", a + b);
};
addnum(30);
