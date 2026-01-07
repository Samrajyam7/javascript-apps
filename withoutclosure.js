//without closure
let counter = 1; //global variable
const counterresult = () => {
  //arrow function
  let counter = 0; //local variable
  counter += 1; //incrementing local variable
  return counter; //returning local variable
};
console.log(counterresult());
console.log(counterresult());
console.log(counterresult()); // 1 1 1
//In the above example global variable is not affected by local variable because local variable has its own scope
