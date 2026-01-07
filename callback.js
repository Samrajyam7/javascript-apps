console.log("Hi");
let prices = [10000, 20000, 30000, 40000]; //creating simple array
const newprices = prices.filter((prices) => {
  //a function inside filter method(callback function)
  return prices > 20000;
}); //filter method
console.log(newprices);
console.log("Hello");
