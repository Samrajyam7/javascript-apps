//with closure
const counterresult = (() => {
  let counter = 0; //closure variable
  return function () {
    counter += 1;
    return counter;
  };
})(); //IIFE(immediate invoking function expression) or self invoking functions
console.log(counterresult());
console.log(counterresult());
console.log(counterresult()); // 1 2 3
//In the above example closure variable is preserved in the memory and incremented on each function call
