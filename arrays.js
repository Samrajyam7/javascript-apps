//arrays in java script
let pnames = ["Realme", "LG", "Samsung", "Vivo", "Sony"]; //literal syntax for creating array and pass values
let price = new Array(20000, 12000, 15000, 19000, 30000); //object syntax for creating array and pass values
console.log(pnames[0]);
//retreiving values from array by using for of
for (let names of pnames) {
  console.log(names);
}
//for  each method
let names = pnames.forEach((values) => {
  //call back functions=(we can able to writr function inside another function)
  console.log(values); //logic(print)
});
//to add new value into array
//push()
//unshift()         //methods
//splice()
pnames.push("Oneplus"); //by using push we can add element at the end of array
console.log(pnames);
pnames.unshift("Oppo"); //by using unshift we can add element at starting of an array
console.log(pnames);
pnames.splice(2, 0, "Nokia", "motto"); //by using slice we can add element at particular index of an arrray
console.log(pnames);
//replace
pnames[2] = "Iphone"; //by using replace we can replace one product with other product
console.log(pnames);
//delete
//pop()
//shift()
//delete operator
pnames.pop(); //pop remove element at end of  an array
console.log(pnames);
pnames.shift(); //remove element at start of an array
console.log(pnames);
//delete pnames[2]; //remove element at particular position by using index(it removes only value not address)
//console.log(pnames);
//to know length of array
console.log(pnames.length);
//to get portion of array values
console.log(pnames.slice(2, 4)); //here first value is include and last value is exclude(end-1);
console.log(pnames.slice(-4, -2)); //same result
//sort
console.log(pnames.sort());
console.log(price.sort()); //sort on price
//reverse
console.log(pnames.reverse());
console.log(price.reverse()); //reverse on price

//Array new methods(ES6 PLUS)
//reduce()
let sum = price.reduce((total, value) => {
  //add alla values in array
  return total + value;
});
console.log(sum);
//map
const offprice = price.map((value) => {
  return value - 5000;
});
console.log(offprice);
//to concate arrays
const pnames1 = ["Nokia", "vodaphone"];
console.log(pnames.concat(pnames1));
//spread operator
let pnames2 = [...pnames, ...pnames1];
console.log(pnames2);

//we need to explore remaining methods on string and array
//search
